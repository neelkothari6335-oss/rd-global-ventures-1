<?php
// Hostinger PHP endpoint for career applications. Requires PHP mail() to be enabled.
header('Content-Type: text/html; charset=UTF-8');
function fail_request($message, $code = 400) { http_response_code($code); echo '<!doctype html><meta charset="utf-8"><title>Application status</title><p>'.htmlspecialchars($message, ENT_QUOTES, 'UTF-8').'</p><p><a href="/careers">Return to Careers</a></p>'; exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail_request('Please submit the application using the Careers form.', 405);
if (!empty($_POST['website'])) fail_request('Unable to process this application.');
$allowedPositions = ['AEO/GEO/SEO Intern','Digital Marketing Intern','Tele-Sales Intern','Graphic Designer Intern','Video Editor Intern'];
$position = trim((string)($_POST['position'] ?? ''));
$name = trim((string)($_POST['name'] ?? ''));
$mobile = trim((string)($_POST['mobile'] ?? ''));
$email = trim((string)($_POST['email'] ?? ''));
if (!in_array($position, $allowedPositions, true)) fail_request('Please select one of the listed openings.');
if ($name === '' || strlen($name) > 120) fail_request('Please enter your name.');
if (!preg_match('/^[+0-9 ()-]{8,20}$/', $mobile)) fail_request('Please enter a valid mobile number.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail_request('Please enter a valid email address.');
if (!isset($_FILES['resume']) || $_FILES['resume']['error'] !== UPLOAD_ERR_OK) fail_request('Please attach your resume.');
$file = $_FILES['resume'];
if ($file['size'] <= 0 || $file['size'] >= 5 * 1024 * 1024) fail_request('Resume must be less than 5 MB.');
$original = basename((string)$file['name']);
$ext = strtolower(pathinfo($original, PATHINFO_EXTENSION));
if (!in_array($ext, ['pdf','jpg','jpeg','docx'], true)) fail_request('Only PDF, JPG, JPEG and DOCX resumes are accepted.');
$finfo = new finfo(FILEINFO_MIME_TYPE); $mime = $finfo->file($file['tmp_name']);
$validMimes = ['pdf'=>['application/pdf'], 'jpg'=>['image/jpeg'], 'jpeg'=>['image/jpeg'], 'docx'=>['application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/zip','application/octet-stream']];
if (!in_array($mime, $validMimes[$ext], true)) fail_request('The uploaded file type could not be verified.');
$to = 'contact@rdglobalventures.com'; $cc = 'neelkothari6335@gmail.com';
$subject = 'Career application: '.$position;
$boundary = '=_RDGV_'.bin2hex(random_bytes(16));
$from = 'contact@rdglobalventures.com';
$headers = "From: RD Global Ventures Careers <{$from}>\r\n";
$headers .= "Reply-To: {$email}\r\nCc: {$cc}\r\nMIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"{$boundary}\"";
$body = "--{$boundary}\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: 8bit\r\n\r\n";
$body .= "New career application\n\nPosition: {$position}\nName: {$name}\nMobile: {$mobile}\nEmail: {$email}\n\nResume attached.\n";
$body .= "\r\n--{$boundary}\r\nContent-Type: {$mime}; name=\"".str_replace('"','', $original)."\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"".str_replace('"','', $original)."\"\r\n\r\n";
$body .= chunk_split(base64_encode(file_get_contents($file['tmp_name'])))."\r\n--{$boundary}--";
if (!mail($to, '=?UTF-8?B?'.base64_encode($subject).'?=', $body, $headers)) fail_request('The application could not be sent right now. Please email contact@rdglobalventures.com.', 500);
echo '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Application received</title><body style="font:16px Arial;max-width:650px;margin:12vh auto;padding:24px;color:#142536"><h1>Thank you for applying.</h1><p>Your application has been submitted. Our team will review it and contact you if your profile is shortlisted.</p><p><a href="/">Return to RD Global Ventures</a></p></body></html>';
