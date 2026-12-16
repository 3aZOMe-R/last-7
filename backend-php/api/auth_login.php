<?php
require_once __DIR__ . "/../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

$input = getJsonInput();
$email = strtolower(trim((string) ($input["email"] ?? "")));
$password = (string) ($input["password"] ?? "");

if (!isValidEmail($email) || $password === "") {
    http_response_code(400);
    echo json_encode(["error" => "Email and password are required."]);
    exit;
}

$pdo = getDB();
$stmt = $pdo->prepare("SELECT id, name, email, password_hash, role FROM users WHERE email = ? LIMIT 1");
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, (string) $user["password_hash"])) {
    http_response_code(401);
    echo json_encode(["error" => "Invalid email or password."]);
    exit;
}

echo json_encode([
    "user" => [
        "id" => (int) $user["id"],
        "name" => $user["name"],
        "email" => $user["email"],
        "role" => $user["role"]
    ]
]);