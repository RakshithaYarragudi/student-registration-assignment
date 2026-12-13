<?php
declare(strict_types=1);

function post_value(string $key): string {
    return trim((string)($_POST[$key] ?? ""));
}
function e(string $value): string {
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8");
}
function show_page(string $title, string $content): void {
    echo '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>' . e($title) . '</title><link rel="stylesheet" href="style.css"></head><body><header class="header"><div class="brand">CAMPUS<span>FORM</span></div><div class="header-note">STUDENT APPLICATION PORTAL</div></header><main class="result-wrap">' . $content . '</main><footer>STUDENT REGISTRATION APPLICATION <span>·</span> WEB PROGRAMMING ASSIGNMENT 2</footer></body></html>';
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: index.html");
    exit;
}

$name = post_value("fullName");
$email = post_value("email");
$phone = post_value("phone");
$dob = post_value("dob");
$gender = post_value("gender");
$course = post_value("course");
$address = post_value("address");
$qualification = post_value("qualification");
$score = post_value("score");
$declaration = post_value("declaration");

$errors = [];

if (!preg_match("/^[\p{L}][\p{L}\s.'-]{1,59}$/u", $name)) {
    $errors[] = "Enter a valid full name containing at least two characters.";
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) {
    $errors[] = "Enter a valid email address.";
}
if (!preg_match("/^[6-9][0-9]{9}$/", $phone)) {
    $errors[] = "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8 or 9.";
}
$date = DateTime::createFromFormat("!Y-m-d", $dob);
$today = new DateTime("today");
if (!$date || $date->format("Y-m-d") !== $dob || $date > $today) {
    $errors[] = "Select a valid date of birth that is not in the future.";
}
$allowedGender = ["Female", "Male", "Other", "Prefer not to say"];
if (!in_array($gender, $allowedGender, true)) {
    $errors[] = "Select a valid gender option.";
}
$allowedCourses = ["Computer Science and Engineering", "Information Science and Engineering", "Electronics and Communication Engineering", "Mechanical Engineering", "Civil Engineering", "Other"];
if (!in_array($course, $allowedCourses, true)) {
    $errors[] = "Select a valid course.";
}
if ($address === "" || strlen($address) > 300) {
    $errors[] = "Enter your residential address (maximum 300 characters).";
}
$allowedQualifications = ["SSLC", "PUC / 12th", "Diploma", "Undergraduate", "Postgraduate", "Other"];
if (!in_array($qualification, $allowedQualifications, true)) {
    $errors[] = "Select a valid highest qualification.";
}
if ($score !== "" && (!is_numeric($score) || (float)$score < 0 || (float)$score > 100)) {
    $errors[] = "Percentage / CGPA must be between 0 and 100, or left blank.";
}
if ($declaration !== "yes") {
    $errors[] = "Accept the declaration before submitting the application.";
}

if ($errors) {
    http_response_code(422);
    $items = "";
    foreach ($errors as $error) {
        $items .= "<li>" . e($error) . "</li>";
    }
    show_page("Please correct your details", '<section class="result-card"><div class="result-symbol warning">!</div><p class="eyebrow">SUBMISSION NOT COMPLETED</p><h1>Please review your information</h1><p>The form could not be submitted because of the following issue(s):</p><ul class="server-errors">' . $items . '</ul><a class="btn primary" href="index.html">Return to form</a></section>');
    exit;
}

$rows = [
    "Full name" => $name,
    "Email address" => $email,
    "Mobile number" => $phone,
    "Date of birth" => $dob,
    "Gender" => $gender,
    "Course applied for" => $course,
    "Residential address" => $address,
    "Highest qualification" => $qualification,
    "Percentage / CGPA" => ($score === "" ? "Not provided" : $score)
];
$table = "";
foreach ($rows as $label => $value) {
    $table .= '<div class="detail-row"><span>' . e($label) . '</span><strong>' . nl2br(e($value)) . '</strong></div>';
}
show_page("Registration successful", '<section class="result-card"><div class="result-symbol success">✓</div><p class="eyebrow">APPLICATION RECEIVED</p><h1>Registration successful</h1><p class="result-lead">Thank you, <strong>' . e($name) . '</strong>. Your form has been validated and submitted successfully.</p><h2>Submitted information</h2><div class="detail-table">' . $table . '</div><div class="result-actions"><button class="btn secondary" onclick="window.print()">Print details</button><a class="btn primary" href="index.html">Back to form</a></div><p class="privacy">This academic demo displays the submitted information for this response only. It does not store it in a database.</p></section>');
