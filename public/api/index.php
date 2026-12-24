<?php

declare(strict_types=1);

/*
 * Backend for the contact and quote forms. Works with PHP 7.4 and later.
 *
 *   GET  /api/csrf     returns a security token
 *   POST /api/contact  checks the form and emails it to the address in config.php
 */

ini_set('display_errors', '0');

const MAX_BODY_BYTES = 65536;

/** @param array<string, mixed> $data */
function respond(int $status, array $data): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function startFormSession(): void
{
    $isHttps = ($_SERVER['HTTPS'] ?? 'off') !== 'off' && ($_SERVER['HTTPS'] ?? '') !== '';
    session_name('appwedo_form');
    session_set_cookie_params([
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

function csrfToken(): string
{
    if (!isset($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['csrf_token'];
}

/** Counts characters, not bytes, without needing the mbstring extension. */
function textLength(string $value): int
{
    return (int) preg_match_all('/./su', $value);
}

/** Reads a one-line field. Line breaks are removed so nobody can add email headers. */
function lineField(array $input, string $key): string
{
    $value = $input[$key] ?? '';
    if (!is_string($value)) {
        return '';
    }

    return trim((string) preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value));
}

function messageField(array $input): string
{
    $value = $input['message'] ?? '';
    if (!is_string($value)) {
        return '';
    }

    $value = str_replace(["\r\n", "\r"], "\n", $value);

    return trim((string) preg_replace('/[\x00-\x08\x0B-\x1F\x7F]+/', '', $value));
}

/**
 * The same rules as validateContactForm() in src/services/contactApi.ts.
 *
 * @param array<string, string> $values
 * @return array<string, string[]>
 */
function validateForm(array $values): array
{
    $errors = [];

    if ($values['name'] === '') {
        $errors['name'] = ['Name is required.'];
    } elseif (textLength($values['name']) > 150) {
        $errors['name'] = ['Name must not exceed 150 characters.'];
    }

    if ($values['email'] === '') {
        $errors['email'] = ['Email is required.'];
    } elseif (filter_var($values['email'], FILTER_VALIDATE_EMAIL) === false) {
        $errors['email'] = ['Please enter a valid email address.'];
    } elseif (textLength($values['email']) > 190) {
        $errors['email'] = ['Email must not exceed 190 characters.'];
    }

    if (textLength($values['phone']) > 40) {
        $errors['phone'] = ['Phone number must not exceed 40 characters.'];
    }

    if ($values['subject'] === '') {
        $errors['subject'] = ['Subject is required.'];
    } elseif (textLength($values['subject']) > 190) {
        $errors['subject'] = ['Subject must not exceed 190 characters.'];
    }

    if ($values['message'] === '') {
        $errors['message'] = ['Message is required.'];
    } elseif (textLength($values['message']) < 10) {
        $errors['message'] = ['Message must be at least 10 characters.'];
    } elseif (textLength($values['message']) > 5000) {
        $errors['message'] = ['Message must not exceed 5000 characters.'];
    }

    return $errors;
}

/**
 * Records one attempt and says whether the visitor is still under the limit.
 * Only a hash of the IP address is kept, in the server's temporary folder.
 */
function withinRateLimit(int $maxMessages, int $windowSeconds): bool
{
    $key = hash('sha256', __DIR__ . '|' . ($_SERVER['REMOTE_ADDR'] ?? ''));
    $handle = @fopen(sys_get_temp_dir() . '/appwedo-form-' . $key, 'c+');
    if ($handle === false) {
        error_log('Appwedo form: cannot write to the temporary folder, so the rate limit is off.');
        return true;
    }

    flock($handle, LOCK_EX);
    $now = time();
    $times = json_decode((string) stream_get_contents($handle), true);
    $recent = [];
    foreach (is_array($times) ? $times : [] as $time) {
        if (is_int($time) && $time > $now - $windowSeconds) {
            $recent[] = $time;
        }
    }

    $allowed = count($recent) < $maxMessages;
    if ($allowed) {
        $recent[] = $now;
    }

    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, (string) json_encode($recent));
    flock($handle, LOCK_UN);
    fclose($handle);

    return $allowed;
}

/** Encodes text for an email header, folded so that no line is too long. */
function encodeHeader(string $value): string
{
    if (preg_match('/^[\x20-\x7E]*$/', $value) === 1 && strlen($value) <= 60) {
        return $value;
    }

    $parts = [];
    $chunk = '';
    foreach (preg_split('//u', $value, -1, PREG_SPLIT_NO_EMPTY) ?: [] as $character) {
        if (strlen($chunk . $character) > 42) {
            $parts[] = '=?UTF-8?B?' . base64_encode($chunk) . '?=';
            $chunk = '';
        }
        $chunk .= $character;
    }
    $parts[] = '=?UTF-8?B?' . base64_encode($chunk) . '?=';

    return implode("\r\n ", $parts);
}

/**
 * @param array<string, string> $values
 * @param array<string, mixed> $config
 */
function sendFormEmail(array $values, array $config): bool
{
    if (!function_exists('mail')) {
        error_log('Appwedo form: PHP mail() is turned off on this server.');
        return false;
    }

    $body = implode("\n", [
        'Name: ' . $values['name'],
        'Email: ' . $values['email'],
        'Phone: ' . ($values['phone'] === '' ? 'Not given' : $values['phone']),
        'Subject: ' . $values['subject'],
        '',
        $values['message'],
        '',
        '--',
        'Sent from the form on the Appwedo website. Reply to this email to answer the sender.',
    ]);

    $headers = [
        'From' => encodeHeader($config['from_name']) . ' <' . $config['from'] . '>',
        'Reply-To' => $values['email'],
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ];

    $sent = mail(
        $config['to'],
        encodeHeader('Website: ' . $values['subject'] . ' (' . $values['name'] . ')'),
        rtrim(chunk_split(base64_encode($body), 76, "\r\n")),
        $headers,
        '-f' . $config['from']
    );

    if (!$sent) {
        error_log('Appwedo form: the server did not accept the email.');
    }

    return $sent;
}

function handleContact(): void
{
    /** @var array<string, mixed> $config */
    $config = require __DIR__ . '/config.php';

    $body = (string) file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
    if (strlen($body) > MAX_BODY_BYTES) {
        respond(413, ['ok' => false, 'message' => 'Your message is too long. Please shorten it and try again.']);
    }

    $input = json_decode($body, true);
    if (!is_array($input)) {
        respond(400, ['ok' => false, 'message' => 'The form could not be read. Please reload the page and try again.']);
    }

    startFormSession();

    $sentToken = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? $input['_csrf_token'] ?? '';
    if (!is_string($sentToken) || !hash_equals(csrfToken(), $sentToken)) {
        // Not 419: Apache does not know that status and turns it into a 500 error.
        respond(403, [
            'ok' => false,
            'message' => 'Your session expired. Please send the form again.',
            'csrf_token' => csrfToken(),
        ]);
    }

    $success = ['ok' => true, 'message' => 'Thank you. Your message has been sent, and we will get back to you soon.'];

    // Real visitors never see this field. Spam programs fill it in, so pretend it worked.
    if (lineField($input, 'company_website') !== '') {
        respond(200, $success);
    }

    $values = [
        'name' => lineField($input, 'name'),
        'phone' => lineField($input, 'phone'),
        'email' => lineField($input, 'email'),
        'subject' => lineField($input, 'subject'),
        'message' => messageField($input),
    ];

    $errors = validateForm($values);
    if ($errors !== []) {
        respond(422, ['ok' => false, 'message' => 'Please check the highlighted fields.', 'errors' => $errors]);
    }

    if (!withinRateLimit($config['max_messages'], $config['window_seconds'])) {
        respond(429, [
            'ok' => false,
            'message' => 'You have sent several messages already. Please wait a few minutes or email ' . $config['to'] . '.',
        ]);
    }

    if (!sendFormEmail($values, $config)) {
        respond(502, [
            'ok' => false,
            'message' => 'Your message could not be sent. Please email ' . $config['to'] . ' instead.',
        ]);
    }

    respond(200, $success);
}

$path = (string) parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH);
$route = basename($path);
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

if ($route === 'csrf') {
    if ($method !== 'GET') {
        header('Allow: GET');
        respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
    }
    startFormSession();
    respond(200, ['csrf_token' => csrfToken()]);
}

if ($route === 'contact') {
    if ($method !== 'POST') {
        header('Allow: POST');
        respond(405, ['ok' => false, 'message' => 'Method not allowed.']);
    }
    handleContact();
}

respond(404, ['ok' => false, 'message' => 'Not found.']);
