<?php
require_once __DIR__ . "/../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

$input = getJsonInput();
$name = trim((string) ($input["name"] ?? ""));
$email = strtolower(trim((string) ($input["email"] ?? "")));
$password = (string) ($input["password"] ?? "");
$requestedRole = strtolower(trim((string) ($input["role"] ?? "student")));

if ($name === "" || !isValidEmail($email) || strlen($password) < 8) {
    http_response_code(400);
    echo json_encode(["error" => "Please provide a valid name, email, and password (at least 8 characters)."]);
    exit;
}

$role = $requestedRole === "teacher" ? "teacher" : "student";
$pdo = getDB();

$check = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$check->execute([$email]);
if ($check->fetch()) {
    http_response_code(409);
    echo json_encode(["error" => "Email is already registered."]);
    exit;
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$stmt = $pdo->prepare("INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)");
$stmt->execute([$name, $email, $hash, $role]);

http_response_code(201);
echo json_encode([
    "user" => [
        "id" => (int) $pdo->lastInsertId(),
        "name" => $name,
        "email" => $email,
        "role" => $role
    ]
]);