<?php
session_start();
require_once __DIR__ . '/../includes/db.php';

header('Content-Type: application/json');

// Check if admin is logged in
if (!isset($_SESSION['admin_logged_in'])) {
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

try {
    // Check if action is provided
    if (!isset($_POST['action'])) {
        echo json_encode(['error' => 'No action specified']);
        exit;
    }

    $action = $_POST['action'];

    // Add Project
    if ($action === 'add_project') {
        $title = $_POST['title'];
        $desc = $_POST['description'];
        $link = $_POST['link'];

        $stmt = $conn->prepare("INSERT INTO projects (title, description, link) VALUES (?, ?, ?)");
        $stmt->execute([$title, $desc, $link]);

        echo json_encode(['success' => true]);
        exit;
    }

    // Add Skill
    if ($action === 'add_skill') {
        $name = $_POST['name'];
        $level = $_POST['level'];

        $stmt = $conn->prepare("INSERT INTO skills (name, level) VALUES (?, ?)");
        $stmt->execute([$name, $level]);

        echo json_encode(['success' => true]);
        exit;
    }

    // Add Contact
    if ($action === 'add_contact') {
        $key = $_POST['key'];
        $value = $_POST['value'];
        $icon = $_POST['icon'];

        $stmt = $conn->prepare("INSERT INTO contact_info (contact_key, contact_value, icon)
                                VALUES (?, ?, ?)
                                ON DUPLICATE KEY UPDATE contact_value = VALUES(contact_value), icon = VALUES(icon)");
        $stmt->execute([$key, $value, $icon]);

        echo json_encode(['success' => true]);
        exit;
    }

    // Edit Project
    if ($action === 'edit_project') {
        $id = $_POST['id'];
        $title = $_POST['title'];
        $desc = $_POST['description'];
        $link = $_POST['link'];

        $stmt = $conn->prepare("UPDATE projects SET title = ?, description = ?, link = ? WHERE id = ?");
        $stmt->execute([$title, $desc, $link, $id]);

        echo json_encode(['success' => true]);
        exit;
    }

    // Edit Skill
    if ($action === 'edit_skill') {
        $id = $_POST['id'];
        $name = $_POST['name'];
        $level = $_POST['level'];

        $stmt = $conn->prepare("UPDATE skills SET name = ?, level = ? WHERE id = ?");
        $stmt->execute([$name, $level, $id]);

        echo json_encode(['success' => true]);
        exit;
    }

    // Edit Contact
    if ($action === 'edit_contact') {
        $key = $_POST['key'];
        $value = $_POST['value'];

        $stmt = $conn->prepare("UPDATE contact_info SET contact_value = ? WHERE contact_key = ?");
        $stmt->execute([$value, $key]);

        echo json_encode(['success' => true]);
        exit;
    }

    // Delete Project
    if ($action === 'delete_project') {
        $id = $_POST['id'] ?? null;
        if (!$id) {
            echo json_encode(['success' => false, 'error' => 'Project ID is missing']);
            exit;
        }
        $stmt = $conn->prepare("DELETE FROM projects WHERE id = ?");
        $success = $stmt->execute([$id]);
        echo json_encode(['success' => $success, 'error' => $success ? null : 'Failed to delete project']);
        exit;
    }

    // Delete Skill
    if ($action === 'delete_skill') {
        $id = $_POST['id'] ?? null;
        if (!$id) {
            echo json_encode(['success' => false, 'error' => 'Skill ID is missing']);
            exit;
        }
        $stmt = $conn->prepare("DELETE FROM skills WHERE id = ?");
        $success = $stmt->execute([$id]);
        echo json_encode(['success' => $success, 'error' => $success ? null : 'Failed to delete skill']);
        exit;
    }

    // Delete Contact
    if ($action === 'delete_contact') {
        $key = $_POST['key'] ?? null;
        if (!$key) {
            echo json_encode(['success' => false, 'error' => 'Contact key is missing']);
            exit;
        }
        $stmt = $conn->prepare("DELETE FROM contact_info WHERE contact_key = ?");
        $success = $stmt->execute([$key]);
        echo json_encode(['success' => $success, 'error' => $success ? null : 'Failed to delete contact']);
        exit;
    }

    // Unknown action
    echo json_encode(['error' => 'Unknown request']);
    exit;

} catch (Exception $e) {
    // Catch and return exceptions as JSON error
    echo json_encode(['error' => $e->getMessage()]);
    exit;
}
