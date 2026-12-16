<?php
require_once __DIR__ . "/../config/database.php";

$pdo = getDB();

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    $stmt = $pdo->query("SELECT id, name, email, subject, message, msg_date AS date, created_at FROM messages ORDER BY id DESC");
    echo json_encode(["messages" => $stmt->fetchAll()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $input = getJsonInput();
    $name = trim((string) ($input["name"] ?? ""));
    $email = strtolower(trim((string) ($input["email"] ?? "")));
    $subject = trim((string) ($input["subject"] ?? "General"));
    $message = trim((string) ($input["message"] ?? ""));

    if ($name === "" || !isValidEmail($email) || $message === "") {
        http_response_code(400);
        echo json_encode(["error" => "Name, valid email, and message are required."]);
        exit;
    }

    $today = date("Y-m-d");
    $stmt = $pdo->prepare("INSERT INTO messages (name, email, subject, message, msg_date) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$name, $email, $subject !== "" ? $subject : "General", $message, $today]);

    $id = (int) $pdo->lastInsertId();
    http_response_code(201);
    echo json_encode([
        "message" => [
            "id" => $id,
            "name" => $name,
            "email" => $email,
            "subject" => $subject !== "" ? $subject : "General",
            "message" => $message,
            "date" => $today
        ]
    ]);
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed"]);