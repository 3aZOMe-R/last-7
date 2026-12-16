<?php
require_once __DIR__ . "/../config/database.php";

$pdo = getDB();

$studentsStmt = $pdo->query("SELECT id, name, email, role, created_at FROM users WHERE role = 'student' ORDER BY id DESC");
$teachersStmt = $pdo->query("SELECT id, name, email, role, created_at FROM users WHERE role = 'teacher' ORDER BY id DESC");
$coursesCount = (int) $pdo->query("SELECT COUNT(*) FROM courses")->fetchColumn();
$bookingsCount = (int) $pdo->query("SELECT COUNT(*) FROM bookings")->fetchColumn();
$messagesCount = (int) $pdo->query("SELECT COUNT(*) FROM messages")->fetchColumn();

$students = $studentsStmt->fetchAll();
$teachers = $teachersStmt->fetchAll();

echo json_encode([
    "totals" => [
        "students" => count($students),
        "teachers" => count($teachers),
        "courses"  => $coursesCount,
        "bookings" => $bookingsCount,
        "messages" => $messagesCount
    ],
    "students" => $students,
    "teachers" => $teachers
]);