<?php
session_start();
require_once __DIR__ . '/../includes/db.php';

if (!isset($_SESSION['admin_logged_in'])) {
    http_response_code(403);
    echo json_encode(["error" => "Unauthorized"]);
    exit;
}

header('Content-Type: application/json');

$response = [];

try {
    $stmt = $conn->query("SELECT * FROM projects ORDER BY created_at DESC");
    $response['projects'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $stmt = $conn->query("SELECT * FROM skills ORDER BY created_at DESC");
    $response['skills'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $stmt = $conn->query("SELECT contact_key, contact_value FROM contact_info");
    $response['contacts'] = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);

    echo json_encode($response);
} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
