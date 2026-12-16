<?php
require_once __DIR__ . "/../config/database.php";

if ($_SERVER["REQUEST_METHOD"] !== "PATCH" && $_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode(["error" => "Method not allowed"]);
    exit;
}

$input = getJsonInput();
$id = (int) ($input["id"] ?? ($_GET["id"] ?? 0));
$status = strtolower(trim((string) ($input["status"] ?? "")));
$allowed = ["pending", "confirmed", "cancelled"];

if ($id <= 0 || !in_array($status, $allowed, true)) {
    http_response_code(400);
    echo json_encode(["error" => "Valid booking id and status (pending, confirmed, cancelled) are required."]);
    exit;
}

$pdo = getDB();
$check = $pdo->prepare("SELECT id FROM bookings WHERE id = ?");
$check->execute([$id]);

if (!$check->fetch()) {
    http_response_code(404);
    echo json_encode(["error" => "Booking not found."]);
    exit;
}

$stmt = $pdo->prepare("UPDATE bookings SET status = ? WHERE id = ?");
$stmt->execute([$status, $id]);

$fetch = $pdo->prepare("SELECT * FROM bookings WHERE id = ?");
$fetch->execute([$id]);
echo json_encode(["booking" => $fetch->fetch()]);