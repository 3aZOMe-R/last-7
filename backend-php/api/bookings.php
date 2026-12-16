<?php
require_once __DIR__ . "/../config/database.php";

$pdo = getDB();

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    $emailFilter = strtolower(trim((string) ($_GET["email"] ?? "")));
    if ($emailFilter !== "") {
        $stmt = $pdo->prepare("SELECT * FROM bookings WHERE LOWER(email) = ? ORDER BY id DESC");
        $stmt->execute([$emailFilter]);
    } else {
        $stmt = $pdo->query("SELECT * FROM bookings ORDER BY id DESC");
    }
    echo json_encode(["bookings" => $stmt->fetchAll()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $input = getJsonInput();
    $name = trim((string) ($input["name"] ?? ""));
    $email = strtolower(trim((string) ($input["email"] ?? "")));
    $phone = trim((string) ($input["phone"] ?? ""));
    $courseInput = trim((string) ($input["course"] ?? ($input["courseName"] ?? "")));
    $teacher = trim((string) ($input["teacher"] ?? "Not assigned"));
    $paymentMethod = trim((string) ($input["paymentMethod"] ?? "Not specified"));
    $paymentDate = trim((string) ($input["paymentDate"] ?? date("Y-m-d")));

    if ($name === "" || !isValidEmail($email) || $courseInput === "") {
        http_response_code(400);
        echo json_encode(["error" => "Name, valid email, and course are required."]);
        exit;
    }

    $cStmt = $pdo->prepare("SELECT name, price FROM courses WHERE LOWER(name) = LOWER(?) OR ar = ? LIMIT 1");
    $cStmt->execute([$courseInput, $courseInput]);
    $courseRow = $cStmt->fetch();

    $courseName = $courseRow ? $courseRow["name"] : $courseInput;
    $price = $courseRow ? (int) $courseRow["price"] : max(0, (int) ($input["price"] ?? 0));

    $stmt = $pdo->prepare(
        "INSERT INTO bookings (name, email, phone, course, price, teacher, payment_method, payment_date, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')"
    );
    $stmt->execute([
        $name,
        $email,
        $phone,
        $courseName,
        $price,
        $teacher !== "" ? $teacher : "Not assigned",
        $paymentMethod !== "" ? $paymentMethod : "Not specified",
        $paymentDate !== "" ? $paymentDate : date("Y-m-d")
    ]);

    $id = (int) $pdo->lastInsertId();
    $fetch = $pdo->prepare("SELECT * FROM bookings WHERE id = ?");
    $fetch->execute([$id]);

    http_response_code(201);
    echo json_encode(["booking" => $fetch->fetch()]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] === "DELETE") {
    $input = getJsonInput();
    $id = (int) ($_GET["id"] ?? ($input["id"] ?? 0));

    if ($id <= 0) {
        http_response_code(400);
        echo json_encode(["error" => "Valid booking id is required."]);
        exit;
    }

    $stmt = $pdo->prepare("DELETE FROM bookings WHERE id = ?");
    $stmt->execute([$id]);

    if ($stmt->rowCount() === 0) {
        http_response_code(404);
        echo json_encode(["error" => "Booking not found."]);
        exit;
    }

    echo json_encode(["deleted" => true, "id" => $id]);
    exit;
}

http_response_code(405);
echo json_encode(["error" => "Method not allowed"]);