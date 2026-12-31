<?php
$root = dirname(__DIR__);
$priv = __DIR__ . '/private';
$cfgf = $priv . '/config.php';
$dd   = $root . '/data';
$cf   = $dd . '/content.json';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
$https = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_name('kadm');
session_set_cookie_params(array('httponly' => true, 'secure' => $https, 'samesite' => 'Strict', 'path' => '/'));
session_start();
if (empty($_SESSION['t'])) $_SESSION['t'] = bin2hex(random_bytes(16));

function out($a, $c = 200) { http_response_code($c); echo json_encode($a, JSON_UNESCAPED_UNICODE); exit; }
function s($v, $n = 300) { return mb_substr(trim((string)$v), 0, $n); }
function u($v) { $v = trim((string)$v); return preg_match('~^(https?://|mailto:|tel:|/|#)~i', $v) ? mb_substr($v, 0, 500) : ''; }
function im($v) { $v = trim((string)$v); return preg_match('~^(uploads|images)/[A-Za-z0-9._-]+\.(jpe?g|png|webp)$~i', $v) ? $v : ''; }
function bl($o) { $o = is_array($o) ? $o : array(); return array('fa' => s($o['fa'] ?? '', 600), 'en' => s($o['en'] ?? '', 600)); }
function put($f, $c) { $t = $f . '.tmp'; if (file_put_contents($t, $c, LOCK_EX) === false) return false; return rename($t, $f); }

$act = $_GET['action'] ?? '';
$has = is_file($cfgf);
if ($act === 'status') out(array('setup' => !$has, 'auth' => !empty($_SESSION['ok']), 'csrf' => $_SESSION['t']));

$post = $_SERVER['REQUEST_METHOD'] === 'POST';
if ($post) {
  if (!hash_equals($_SESSION['t'], $_SERVER['HTTP_X_CSRF'] ?? '')) out(array('error' => 'نشست منقضی شده؛ صفحه را دوباره باز کنید.'), 403);
} elseif ($act !== 'get') {
  out(array('error' => 'درخواست نامعتبر'), 405);
}
$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in)) $in = array();

if ($act === 'setup') {
  if ($has) out(array('error' => 'رمز قبلاً ساخته شده است.'), 400);
  $p = (string)($in['password'] ?? '');
  if (mb_strlen($p) < 8) out(array('error' => 'رمز باید حداقل ۸ کاراکتر باشد.'), 400);
  if (!is_dir($priv)) mkdir($priv, 0755, true);
  file_put_contents($priv . '/.htaccess', "<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n");
  file_put_contents($cfgf, "<?php\nreturn array('hash' => " . var_export(password_hash($p, PASSWORD_DEFAULT), true) . ");\n");
  session_regenerate_id(true);
  $_SESSION['ok'] = 1;
  out(array('ok' => true));
}

if ($act === 'login') {
  if (!$has) out(array('error' => 'ابتدا رمز را بسازید.'), 400);
  $ip = hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
  $tf = $priv . '/tries.json';
  $t = is_file($tf) ? json_decode(file_get_contents($tf), true) : array();
  if (!is_array($t)) $t = array();
  $now = time();
  $mine = array();
  foreach (($t[$ip] ?? array()) as $x) if ($x > $now - 900) $mine[] = $x;
  if (count($mine) >= 5) out(array('error' => 'تلاش‌های ناموفق زیاد بود. ۱۵ دقیقه بعد دوباره امتحان کنید.'), 429);
  $cfg = include $cfgf;
  if (!password_verify((string)($in['password'] ?? ''), $cfg['hash'])) {
    $mine[] = $now; $t[$ip] = $mine;
    file_put_contents($tf, json_encode($t), LOCK_EX);
    sleep(1);
    out(array('error' => 'رمز اشتباه است.'), 401);
  }
  unset($t[$ip]);
  file_put_contents($tf, json_encode($t), LOCK_EX);
  session_regenerate_id(true);
  $_SESSION['ok'] = 1;
  out(array('ok' => true));
}

if (empty($_SESSION['ok'])) out(array('error' => 'وارد نشده‌اید.'), 401);

if ($act === 'logout') { $_SESSION = array(); session_destroy(); out(array('ok' => true)); }

if ($act === 'get') {
  $d = is_file($cf) ? json_decode(file_get_contents($cf), true) : null;
  out(array('content' => is_array($d) ? $d : array('settings' => array(), 'projects' => array(), 'contacts' => array())));
}

if ($act === 'save') {
  $c = is_array($in['content'] ?? null) ? $in['content'] : array();
  $st = is_array($c['settings'] ?? null) ? $c['settings'] : array();
  $em = s($st['email'] ?? '', 120);
  if ($em !== '' && !filter_var($em, FILTER_VALIDATE_EMAIL)) out(array('error' => 'ایمیل واردشده در تنظیمات معتبر نیست.'), 400);
  $rs = is_array($st['resume'] ?? null) ? $st['resume'] : array();
  $rf = function ($v, $l) { $v = trim((string)$v); return preg_match('~^files/resume-' . $l . '\.pdf(\?v=\d+)?$~', $v) ? $v : 'files/resume-' . $l . '.pdf'; };
  $o = array(
    'settings' => array(
      'email' => $em,
      'formKey' => preg_replace('~[^A-Za-z0-9_-]~', '', s($st['formKey'] ?? '', 80)),
      'resume' => array('fa' => $rf($rs['fa'] ?? '', 'fa'), 'en' => $rf($rs['en'] ?? '', 'en'))
    ),
    'projects' => array(), 'contacts' => array()
  );
  foreach (array_slice(is_array($c['projects'] ?? null) ? $c['projects'] : array(), 0, 30) as $p) {
    if (!is_array($p)) continue;
    $tg = array();
    foreach (array_slice(is_array($p['tags'] ?? null) ? $p['tags'] : array(), 0, 8) as $x) { $x = s($x, 24); if ($x !== '') $tg[] = $x; }
    $o['projects'][] = array('title' => bl($p['title'] ?? null), 'desc' => bl($p['desc'] ?? null), 'tags' => $tg,
      'demo' => u($p['demo'] ?? ''), 'code' => u($p['code'] ?? ''), 'image' => im($p['image'] ?? ''), 'big' => !empty($p['big']));
  }
  foreach (array_slice(is_array($c['contacts'] ?? null) ? $c['contacts'] : array(), 0, 12) as $k) {
    if (!is_array($k)) continue;
    $o['contacts'][] = array('label' => bl($k['label'] ?? null), 'text' => s($k['text'] ?? '', 120), 'url' => u($k['url'] ?? ''));
  }
  if (!is_dir($dd)) mkdir($dd, 0755, true);
  if (is_file($cf)) copy($cf, $dd . '/content.bak.json');
  $j = json_encode($o, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT);
  if (!put($cf, $j) || !put($dd . '/content.js', 'window.SITE=' . $j . ';'))
    out(array('error' => 'نوشتن فایل ممکن نشد؛ دسترسی (permission) پوشه‌ی data را بررسی کنید.'), 500);
  $ref = array();
  foreach ($o['projects'] as $p) $ref[] = $p['image'];
  foreach ((array)glob($root . '/uploads/p_*') as $f) if (!in_array('uploads/' . basename($f), $ref, true)) @unlink($f);
  out(array('ok' => true, 'content' => $o));
}

if ($act === 'upload') {
  $f = $_FILES['file'] ?? null;
  if (!$f || $f['error'] !== UPLOAD_ERR_OK) out(array('error' => 'آپلود ناموفق بود. شاید حجم فایل از حد مجاز هاست بیشتر است.'), 400);
  if (($_POST['kind'] ?? 'image') === 'resume') {
    $l = ($_POST['lang'] ?? '') === 'en' ? 'en' : 'fa';
    if ($f['size'] > 10 * 1048576) out(array('error' => 'حجم رزومه حداکثر ۱۰ مگابایت.'), 400);
    if (file_get_contents($f['tmp_name'], false, null, 0, 5) !== '%PDF-') out(array('error' => 'فقط فایل PDF مجاز است.'), 400);
    if (!is_dir($root . '/files')) mkdir($root . '/files', 0755, true);
    if (!move_uploaded_file($f['tmp_name'], $root . '/files/resume-' . $l . '.pdf')) out(array('error' => 'ذخیره‌ی فایل ممکن نشد.'), 500);
    out(array('path' => 'files/resume-' . $l . '.pdf?v=' . time()));
  }
  if ($f['size'] > 8 * 1048576) out(array('error' => 'حجم عکس حداکثر ۸ مگابایت.'), 400);
  $info = @getimagesize($f['tmp_name']);
  $map = array('image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp');
  $ext = $map[$info['mime'] ?? ''] ?? null;
  if (!$ext) out(array('error' => 'فقط JPG، PNG یا WebP مجاز است.'), 400);
  $ud = $root . '/uploads';
  if (!is_dir($ud)) mkdir($ud, 0755, true);
  if (!is_file($ud . '/.htaccess')) file_put_contents($ud . '/.htaccess', "<FilesMatch \"\\.(php|phtml|phar|php[0-9])$\">\n<IfModule mod_authz_core.c>\nRequire all denied\n</IfModule>\n</FilesMatch>\n");
  $name = 'p_' . bin2hex(random_bytes(8)) . '.' . $ext;
  if (!move_uploaded_file($f['tmp_name'], $ud . '/' . $name)) out(array('error' => 'ذخیره‌ی عکس ممکن نشد.'), 500);
  out(array('path' => 'uploads/' . $name));
}

out(array('error' => 'درخواست نامعتبر'), 400);
