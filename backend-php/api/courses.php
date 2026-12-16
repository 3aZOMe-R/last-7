<?php
require_once __DIR__ . "/../config/database.php";

$pdo = getDB();
$stmt = $pdo->query("SELECT id, slug, name, ar, price, icon FROM courses ORDER BY id ASC");
echo json_encode(["courses" => $stmt->fetchAll()]);