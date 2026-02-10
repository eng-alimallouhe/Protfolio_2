<?php
require_once __DIR__ . '/../includes/db.php';

header('Content-Type: application/json');

$response = [];

try {
    $stmt = $conn->query("SELECT title, description, link FROM projects ORDER BY created_at DESC");
    $response['projects'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $stmt = $conn->query("SELECT name, level FROM skills ORDER BY created_at DESC");
    $response['skills'] = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $stmt = $conn->query("SELECT contact_key, contact_value, icon FROM contact_info");
    $response['contacts'] = $stmt->fetchAll(PDO::FETCH_ASSOC);


    echo json_encode($response);
} catch (Exception $e) {
    echo json_encode(["error" => $e->getMessage()]);
}
