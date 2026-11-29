<?php
/**
 * Kiwify — API Sosial & Pemutar Musik (PHP + JSON, tanpa database).
 *
 * Endpoint (api/api.php?action=...):
 *   GET  ping           -> cek server hidup & status sesi pengguna
 *   POST register       -> daftar akun baru (username, password)
 *   POST login          -> masuk akun (username, password)
 *   POST logout         -> keluar akun
 *   GET  users          -> daftar pengguna terdaftar + bio & foto profil (terlihat semua pengguna)
 *   POST update_profile -> ubah bio & foto profil sendiri (wajib login)
 *   GET  state          -> ambil state (likes, playlists, recent, settings) milik pengguna aktif
 *   POST save           -> simpan state milik pengguna aktif
 *   GET  meta           -> edit nama/foto lagu, artis, album (terlihat semua pengguna)
 *   POST meta_set       -> ubah/hapus satu edit (kind: song|artist|album, key, n, i) — wajib login
 *   GET  songs          -> daftar lagu unggahan (publik & dibagikan)
 *   POST upload         -> unggah lagu (multipart: file, title, artist, duration, visibility)
 *   POST delete         -> hapus lagu unggahan milik sendiri
 *   GET  messages       -> ambil kotak masuk / percakapan pengguna aktif
 *   GET/POST stickers, POST sticker_add / sticker_delete -> stiker kustom buatan pengguna
 *   POST delete_msg     -> hapus pesan milik sendiri untuk semua pihak
 *   POST send_msg       -> kirim pesan teks dan/atau bagikan lagu ke pengguna lain
 *   POST call_signal    -> kirim sinyal WebRTC panggilan suara (offer/answer/candidate/hangup)
 *   GET  call_poll      -> ambil sinyal panggilan suara masuk untuk pengguna aktif
 */

session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const MAX_UPLOAD_BYTES = 50 * 1024 * 1024;
const MAX_STATE_BYTES  = 512 * 1024;
const ALLOWED_EXT      = ['mp3', 'wav', 'ogg', 'm4a', 'aac', 'flac', 'opus', 'webm'];

$ROOT          = dirname(__DIR__);
$DATA_DIR      = $ROOT . '/data';
$USERS_DIR     = $DATA_DIR . '/users';
$MUSIC_DIR     = $ROOT . '/music';
$USERS_FILE    = $DATA_DIR . '/users.json';
$SONGS_FILE    = $DATA_DIR . '/songs.json';
$MSGS_FILE     = $DATA_DIR . '/messages.json';
$CALLS_FILE    = $DATA_DIR . '/calls.json';
$GUEST_STATE   = $DATA_DIR . '/state.json';
$STICKERS_FILE = $DATA_DIR . '/stickers.json';
$META_FILE     = $DATA_DIR . '/meta.json'; // edit nama/foto lagu, artis, album (dibagi ke semua pengguna)

foreach ([$DATA_DIR, $USERS_DIR, $MUSIC_DIR] as $dir) {
    if (!is_dir($dir) && !mkdir($dir, 0775, true)) {
        fail(500, "Folder $dir tidak bisa dibuat. Periksa izin folder.");
    }
}

/* ---------- helper ---------- */
function respond($data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function fail(int $code, string $msg): void {
    respond(['ok' => false, 'error' => $msg], $code);
}
function requireMethod(string $method): void {
    if ($_SERVER['REQUEST_METHOD'] !== $method) fail(405, "Gunakan metode $method.");
}
function readJson(string $file, $default) {
    if (!is_file($file)) return $default;
    $raw = file_get_contents($file);
    $data = json_decode($raw, true);
    return $data === null ? $default : $data;
}
function writeJson(string $file, $data): void {
    $json = json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
    if (file_put_contents($file, $json, LOCK_EX) === false) {
        fail(500, 'Gagal menulis data. Periksa izin folder data/.');
    }
}
function cleanText($s, int $max = 120): string {
    $s = trim(strip_tags((string)$s));
    $s = preg_replace('/\s+/u', ' ', $s);
    return mb_substr($s, 0, $max);
}
function bodyJson(): array {
    $raw = file_get_contents('php://input');
    if (strlen($raw) > MAX_STATE_BYTES) fail(413, 'Data terlalu besar.');
    $data = json_decode($raw, true);
    if (!is_array($data)) fail(400, 'Body harus berupa JSON yang valid.');
    return $data;
}
function iniBytes(string $v): int {
    $v = trim($v); $n = (int)$v; $u = strtolower(substr($v, -1));
    return $u === 'g' ? $n << 30 : ($u === 'm' ? $n << 20 : ($u === 'k' ? $n << 10 : $n));
}
function currentUser(): ?array {
    return $_SESSION['user'] ?? null;
}
function profileFor(array $u): array {
    global $USERS_FILE;
    $out = ['id' => $u['id'], 'username' => $u['username'], 'bio' => '', 'avatar' => ''];
    foreach (readJson($USERS_FILE, []) as $row) {
        if (($row['id'] ?? '') === $u['id']) {
            $out['bio'] = (string)($row['bio'] ?? '');
            $out['avatar'] = (string)($row['avatar'] ?? '');
            break;
        }
    }
    return $out;
}
function requireAuth(): array {
    $u = currentUser();
    if (!$u) fail(401, 'Silakan login terlebih dahulu.');
    return $u;
}
function userStateFile(array $user): string {
    global $USERS_DIR;
    return $USERS_DIR . '/' . preg_replace('/[^a-z0-9_]/i', '', $user['id']) . '.json';
}

/* ---------- router ---------- */
$action = $_GET['action'] ?? '';

switch ($action) {

    case 'ping':
        respond([
            'ok' => true,
            'php' => PHP_VERSION,
            'user' => currentUser() ? profileFor(currentUser()) : null,
            'maxUpload' => min(MAX_UPLOAD_BYTES, iniBytes(ini_get('upload_max_filesize')), iniBytes(ini_get('post_max_size'))),
        ]);

    case 'register': {
        requireMethod('POST');
        $in = bodyJson();
        $username = trim((string)($in['username'] ?? ''));
        $password = (string)($in['password'] ?? '');
        if (!preg_match('/^[a-zA-Z0-9_]{3,24}$/', $username)) {
            fail(400, 'Username harus 3–24 karakter (huruf, angka, atau garis bawah).');
        }
        if (strlen($password) < 4) {
            fail(400, 'Password minimal 4 karakter.');
        }
        $users = readJson($USERS_FILE, []);
        foreach ($users as $u) {
            if (strcasecmp($u['username'], $username) === 0) {
                fail(409, 'Username sudah digunakan.');
            }
        }
        $newUser = [
            'id'        => 'usr_' . bin2hex(random_bytes(5)),
            'username'  => $username,
            'passHash'  => password_hash($password, PASSWORD_DEFAULT),
            'createdAt' => date('c'),
        ];
        $users[] = $newUser;
        writeJson($USERS_FILE, $users);

        $sessionUser = ['id' => $newUser['id'], 'username' => $newUser['username']];
        $_SESSION['user'] = $sessionUser;
        respond(['ok' => true, 'user' => $sessionUser], 201);
    }

    case 'login': {
        requireMethod('POST');
        $in = bodyJson();
        $username = trim((string)($in['username'] ?? ''));
        $password = (string)($in['password'] ?? '');
        $users = readJson($USERS_FILE, []);
        foreach ($users as $u) {
            if (strcasecmp($u['username'], $username) === 0 && password_verify($password, $u['passHash'] ?? '')) {
                $sessionUser = ['id' => $u['id'], 'username' => $u['username']];
                $_SESSION['user'] = $sessionUser;
                respond(['ok' => true, 'user' => profileFor($sessionUser)]);
            }
        }
        fail(401, 'Username atau password salah.');
    }

    case 'logout': {
        requireMethod('POST');
        unset($_SESSION['user']);
        respond(['ok' => true]);
    }

    case 'users': {
        $users = readJson($USERS_FILE, []);
        $list = array_map(fn($u) => [
            'id'         => $u['id'],
            'username'   => $u['username'],
            'bio'        => (string)($u['bio'] ?? ''),
            'avatar'     => (string)($u['avatar'] ?? ''),
            'last_seen'  => $u['lastSeen'] ?? null,
            'updated_at' => $u['updatedAt'] ?? ($u['createdAt'] ?? null),
        ], $users);
        respond(['ok' => true, 'users' => $list]);
    }

    case 'update_profile': {
        requireMethod('POST');
        $u = requireAuth();
        $in = bodyJson();
        $bio = cleanText($in['bio'] ?? '', 160);
        $avatar = is_string($in['avatar'] ?? null) ? $in['avatar'] : '';
        if ($avatar !== '' && (strlen($avatar) > 350000 || !preg_match('#^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$#', $avatar))) {
            fail(400, 'Foto profil tidak valid atau terlalu besar.');
        }
        $users = readJson($USERS_FILE, []);
        $found = false;
        foreach ($users as &$row) {
            if (($row['id'] ?? '') === $u['id']) {
                $row['bio'] = $bio;
                $row['avatar'] = $avatar;
                $row['updatedAt'] = date('c');
                $found = true;
                break;
            }
        }
        unset($row);
        if (!$found) fail(404, 'Pengguna tidak ditemukan.');
        writeJson($USERS_FILE, $users);
        respond(['ok' => true, 'user' => profileFor($u)]);
    }

    case 'heartbeat': {
        $u = currentUser();
        if ($u) {
            $users = readJson($USERS_FILE, []);
            foreach ($users as &$row) {
                if (($row['id'] ?? '') === $u['id']) { $row['lastSeen'] = date('c'); break; }
            }
            unset($row);
            writeJson($USERS_FILE, $users);
        }
        respond(['ok' => true]);
    }

    case 'state': {
        $u = currentUser();
        $file = $u ? userStateFile($u) : $GUEST_STATE;
        respond(['ok' => true, 'state' => readJson($file, null)]);
    }

    case 'save': {
        requireMethod('POST');
        $in = bodyJson();
        $ids = fn($a) => array_values(array_filter((array)$a, fn($x) => is_string($x) && preg_match('/^[a-z0-9_]{1,40}$/i', $x)));
        $playlists = [];
        foreach ((array)($in['playlists'] ?? []) as $p) {
            if (!is_array($p) || empty($p['id'])) continue;
            $playlists[] = [
                'id'     => cleanText($p['id'], 40),
                'name'   => cleanText($p['name'] ?? 'Playlist', 60) ?: 'Playlist',
                'desc'   => cleanText($p['desc'] ?? '', 200),
                'tracks' => $ids($p['tracks'] ?? []),
            ];
        }
        // Edit nama & foto (lagu/artis/album): {songs|artists|albums: {kunci: {n: nama, i: data-URL gambar}}}
        $edits = ['songs' => [], 'artists' => [], 'albums' => []];
        $editCount = 0;
        foreach (array_keys($edits) as $grp) {
            $src = (array)(($in['edits'] ?? [])[$grp] ?? []);
            foreach ($src as $k => $e) {
                if ($editCount >= 300) break;
                if (!is_array($e) || !is_string($k) || $k === '' || strlen($k) > 160) continue;
                $row = [];
                if (isset($e['n']) && is_string($e['n'])) {
                    $n = cleanText($e['n'], 80);
                    if ($n !== '') $row['n'] = $n;
                }
                if (isset($e['i']) && is_string($e['i']) && strlen($e['i']) <= 200000
                    && preg_match('#^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$#', $e['i'])) {
                    $row['i'] = $e['i'];
                }
                if ($row) { $edits[$grp][$k] = $row; $editCount++; }
            }
        }
        $state = [
            'likes'     => $ids($in['likes'] ?? []),
            'playlists' => $playlists,
            'recent'    => array_slice($ids($in['recent'] ?? []), 0, 12),
            'volume'    => max(0, min(1, (float)($in['volume'] ?? 0.75))),
            'muted'     => (bool)($in['muted'] ?? false),
            'shuffle'   => (bool)($in['shuffle'] ?? false),
            'repeat'    => in_array($in['repeat'] ?? 'off', ['off', 'all', 'one'], true) ? $in['repeat'] : 'off',
            'panel'     => (bool)($in['panel'] ?? true),
            'vizMode'   => in_array($in['vizMode'] ?? 'bars', ['bars', 'wave', 'pulse'], true) ? $in['vizMode'] : 'bars',
            'eq'        => array_slice(array_map('floatval', (array)($in['eq'] ?? [0,0,0,0,0])), 0, 5),
            'theme'     => in_array($in['theme'] ?? 'auto', ['auto', 'light', 'dark'], true) ? $in['theme'] : 'auto',
            'edits'     => $edits,
            'savedAt'   => date('c'),
        ];
        $u = currentUser();
        $file = $u ? userStateFile($u) : $GUEST_STATE;
        writeJson($file, $state);
        respond(['ok' => true, 'savedAt' => $state['savedAt']]);
    }

    case 'meta': {
        $m = readJson($META_FILE, []);
        respond(['ok' => true, 'meta' => [
            'songs'   => (object)($m['songs'] ?? []),
            'artists' => (object)($m['artists'] ?? []),
            'albums'  => (object)($m['albums'] ?? []),
        ]]);
    }

    case 'meta_set': {
        requireMethod('POST');
        $u = requireAuth();
        $in = bodyJson();
        $grp = ['song' => 'songs', 'artist' => 'artists', 'album' => 'albums'][$in['kind'] ?? ''] ?? null;
        $key = is_string($in['key'] ?? null) ? trim($in['key']) : '';
        if (!$grp || $key === '' || mb_strlen($key) > 160) fail(400, 'Data tidak valid.');
        $n = cleanText($in['n'] ?? '', 80);
        $img = is_string($in['i'] ?? null) ? $in['i'] : '';
        if ($img !== '' && (strlen($img) > 200000 || !preg_match('#^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$#', $img))) {
            fail(400, 'Foto tidak valid atau terlalu besar.');
        }
        $m = readJson($META_FILE, []);
        foreach (['songs', 'artists', 'albums'] as $g) if (!isset($m[$g]) || !is_array($m[$g])) $m[$g] = [];
        if ($n === '' && $img === '') {
            unset($m[$grp][$key]);
        } else {
            $row = ['by' => $u['username'] ?? ''];
            if ($n !== '') $row['n'] = $n;
            if ($img !== '') $row['i'] = $img;
            $m[$grp][$key] = $row;
        }
        writeJson($META_FILE, $m);
        respond(['ok' => true]);
    }

    case 'songs': {
        $songs = readJson($SONGS_FILE, []);
        $songs = array_values(array_filter($songs, fn($s) => is_file($MUSIC_DIR . '/' . basename($s['file'] ?? ''))));
        respond($songs);
    }

    case 'upload': {
        requireMethod('POST');
        $u = requireAuth();
        if (empty($_FILES['file'])) {
            fail(413, 'File tidak diterima. Kemungkinan ukurannya melebihi post_max_size di php.ini.');
        }
        $f = $_FILES['file'];
        $errors = [
            UPLOAD_ERR_INI_SIZE   => 'File melebihi upload_max_filesize di php.ini.',
            UPLOAD_ERR_FORM_SIZE  => 'File terlalu besar.',
            UPLOAD_ERR_PARTIAL    => 'File hanya terunggah sebagian. Coba lagi.',
            UPLOAD_ERR_NO_FILE    => 'Tidak ada file yang dipilih.',
            UPLOAD_ERR_NO_TMP_DIR => 'Folder sementara PHP tidak ada.',
            UPLOAD_ERR_CANT_WRITE => 'Gagal menulis file ke disk.',
        ];
        if ($f['error'] !== UPLOAD_ERR_OK) fail(400, $errors[$f['error']] ?? 'Unggahan gagal.');
        if ($f['size'] > MAX_UPLOAD_BYTES) fail(413, 'Ukuran file maksimal 50 MB.');

        $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
        if (!in_array($ext, ALLOWED_EXT, true)) {
            fail(415, 'Format tidak didukung. Gunakan: ' . implode(', ', ALLOWED_EXT) . '.');
        }

        $id   = 's' . bin2hex(random_bytes(6));
        $file = $id . '.' . $ext;
        if (!move_uploaded_file($f['tmp_name'], $MUSIC_DIR . '/' . $file)) {
            fail(500, 'Gagal menyimpan file ke folder music/.');
        }

        $base = pathinfo($f['name'], PATHINFO_FILENAME);
        $song = [
            'id'         => $id,
            'file'       => $file,
            'title'      => cleanText($_POST['title'] ?? $base) ?: $base,
            'artist'     => cleanText($_POST['artist'] ?? $u['username']) ?: $u['username'],
            'uploaderId' => $u['id'],
            'uploader'   => $u['username'],
            'duration'   => round(max(0, (float)($_POST['duration'] ?? 0)), 2),
            'size'       => (int)$f['size'],
            'uploaded'   => date('c'),
        ];
        $songs = readJson($SONGS_FILE, []);
        $songs[] = $song;
        writeJson($SONGS_FILE, $songs);

        // Opsional: langsung bagikan lagu ke pengguna tujuan jika dipilih saat unggah
        $shareTo = cleanText($_POST['shareTo'] ?? '', 40);
        if ($shareTo !== '') {
            $msgs = readJson($MSGS_FILE, []);
            $msgs[] = [
                'id'        => 'm' . bin2hex(random_bytes(6)),
                'fromId'    => $u['id'],
                'fromName'  => $u['username'],
                'toId'      => $shareTo,
                'text'      => cleanText($_POST['note'] ?? ('Mengunggah lagu baru: ' . $song['title']), 500),
                'songId'    => $song['id'],
                'songTitle' => $song['title'],
                'createdAt' => date('c'),
            ];
            writeJson($MSGS_FILE, $msgs);
        }

        respond($song, 201);
    }

    case 'delete': {
        requireMethod('POST');
        $u = requireAuth();
        $id = (string)(bodyJson()['id'] ?? '');
        if (!preg_match('/^s[a-f0-9]{12}$/', $id)) fail(400, 'ID lagu tidak valid.');
        $songs = readJson($SONGS_FILE, []);
        $keep = [];
        $found = false;
        foreach ($songs as $s) {
            if (($s['id'] ?? '') === $id) {
                if (!empty($s['uploaderId']) && $s['uploaderId'] !== $u['id']) {
                    fail(403, 'Kamu hanya bisa menghapus lagu yang kamu unggah sendiri.');
                }
                $found = true;
                $path = $MUSIC_DIR . '/' . basename($s['file']);
                if (is_file($path)) unlink($path);
            } else {
                $keep[] = $s;
            }
        }
        if (!$found) fail(404, 'Lagu tidak ditemukan.');
        writeJson($SONGS_FILE, $keep);
        respond(['ok' => true]);
    }

    case 'messages': {
        $u = requireAuth();
        $msgs = readJson($MSGS_FILE, []);
        $mine = array_values(array_filter($msgs, fn($m) => ($m['fromId'] ?? '') === $u['id'] || ($m['toId'] ?? '') === $u['id']));
        respond(['ok' => true, 'messages' => $mine]);
    }

    case 'stickers': {
        $u = currentUser();
        $in = json_decode(file_get_contents('php://input'), true);
        $in = is_array($in) ? $in : [];
        $all = array_reverse(readJson($STICKERS_FILE, [])); // terbaru dulu
        $out = [];
        if (!empty($in['ids']) && is_array($in['ids'])) {
            $ids = array_slice(array_filter($in['ids'], fn($x) => is_string($x) && preg_match('/^[A-Za-z0-9_]{1,40}$/', $x)), 0, 40);
            $out = array_values(array_filter($all, fn($s) => in_array($s['id'], $ids, true)));
        } elseif (($in['scope'] ?? '') === 'mine') {
            $out = $u ? array_values(array_filter($all, fn($s) => ($s['ownerId'] ?? '') === $u['id'])) : [];
        } else {
            $out = array_slice($all, 0, 40);
        }
        respond(['ok' => true, 'stickers' => $out]);
    }

    case 'sticker_add': {
        requireMethod('POST');
        $u = requireAuth();
        $in = bodyJson();
        $image = is_string($in['image'] ?? null) ? $in['image'] : '';
        if (strlen($image) > 200000 || !preg_match('#^data:image/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$#', $image)) {
            fail(400, 'Gambar stiker tidak valid atau terlalu besar.');
        }
        $all = readJson($STICKERS_FILE, []);
        $mine = array_filter($all, fn($s) => ($s['ownerId'] ?? '') === $u['id']);
        if (count($mine) >= 60) fail(400, 'Batas 60 stiker per pengguna. Hapus sebagian dulu.');
        $st = [
            'id'      => 'st' . bin2hex(random_bytes(6)),
            'ownerId' => $u['id'],
            'owner'   => $u['username'],
            'name'    => cleanText($in['name'] ?? '', 30),
            'image'   => $image,
        ];
        $all[] = $st;
        writeJson($STICKERS_FILE, $all);
        respond(['ok' => true, 'sticker' => $st], 201);
    }

    case 'sticker_delete': {
        requireMethod('POST');
        $u = requireAuth();
        $id = (string)(bodyJson()['id'] ?? '');
        $all = readJson($STICKERS_FILE, []);
        $keep = array_values(array_filter($all, fn($s) => !(($s['id'] ?? '') === $id && ($s['ownerId'] ?? '') === $u['id'])));
        if (count($keep) === count($all)) fail(404, 'Stiker tidak ditemukan.');
        writeJson($STICKERS_FILE, $keep);
        respond(['ok' => true]);
    }

    case 'delete_msg': {
        requireMethod('POST');
        $u = requireAuth();
        $id = (string)(bodyJson()['id'] ?? '');
        $msgs = readJson($MSGS_FILE, []);
        $keep = array_values(array_filter($msgs, fn($m) => !(($m['id'] ?? '') === $id && ($m['fromId'] ?? '') === $u['id'])));
        if (count($keep) === count($msgs)) fail(404, 'Pesan tidak ditemukan atau bukan milikmu.');
        writeJson($MSGS_FILE, $keep);
        respond(['ok' => true]);
    }

    case 'send_msg': {
        requireMethod('POST');
        $u = requireAuth();
        $in = bodyJson();
        $toId = cleanText($in['toId'] ?? '', 40);
        $text = cleanText($in['text'] ?? '', 500);
        $songId = cleanText($in['songId'] ?? '', 40);
        if ($toId === '') fail(400, 'Pilih pengguna penerima.');
        if ($text === '' && $songId === '') fail(400, 'Isi pesan atau pilih lagu untuk dikirim.');

        $users = readJson($USERS_FILE, []);
        $target = null;
        foreach ($users as $usr) {
            if ($usr['id'] === $toId) { $target = $usr; break; }
        }
        if (!$target) fail(404, 'Pengguna penerima tidak ditemukan.');

        $songTitle = '';
        if ($songId !== '') {
            $songs = readJson($SONGS_FILE, []);
            foreach ($songs as $s) {
                if ($s['id'] === $songId) { $songTitle = $s['title']; break; }
            }
            if ($songTitle === '') $songTitle = cleanText($in['songTitle'] ?? 'Lagu', 120);
        }

        $msg = [
            'id'        => 'm' . bin2hex(random_bytes(6)),
            'fromId'    => $u['id'],
            'fromName'  => $u['username'],
            'toId'      => $target['id'],
            'toName'    => $target['username'],
            'text'      => $text,
            'songId'    => $songId,
            'songTitle' => $songTitle,
            'createdAt' => date('c'),
        ];
        $msgs = readJson($MSGS_FILE, []);
        $msgs[] = $msg;
        writeJson($MSGS_FILE, $msgs);
        respond(['ok' => true, 'message' => $msg], 201);
    }

    case 'call_signal': {
        requireMethod('POST');
        $u = requireAuth();
        $in = bodyJson();
        $toId = cleanText($in['toId'] ?? '', 40);
        $signal = $in['signal'] ?? null;
        if ($toId === '' || !is_array($signal)) fail(400, 'Sinyal panggilan tidak valid.');

        $now = time();
        $calls = array_values(array_filter(readJson($CALLS_FILE, []), fn($c) => ($now - (int)($c['ts'] ?? 0)) < 120));
        $calls[] = [
            'id'     => 'sig_' . bin2hex(random_bytes(5)),
            'fromId' => $u['id'],
            'toId'   => $toId,
            'signal' => $signal,
            'ts'     => $now,
        ];
        writeJson($CALLS_FILE, $calls);
        respond(['ok' => true]);
    }

    case 'call_poll': {
        $u = requireAuth();
        $now = time();
        $all = array_filter(readJson($CALLS_FILE, []), fn($c) => ($now - (int)($c['ts'] ?? 0)) < 120);
        $incoming = [];
        $keep = [];
        foreach ($all as $c) {
            if (($c['toId'] ?? '') === $u['id']) {
                $incoming[] = [
                    'id'     => $c['id'],
                    'fromId' => $c['fromId'],
                    'ts'     => $c['ts'],
                    ...((array)($c['signal'] ?? [])),
                ];
            } else {
                $keep[] = $c;
            }
        }
        writeJson($CALLS_FILE, array_values($keep));
        respond(['ok' => true, 'signals' => $incoming]);
    }

    default:
        fail(404, 'Aksi tidak dikenal.');
}