<?php
$host = 'MYSQL1001.site4now.net';
$dbname = 'db_ab9ca4_pfo';
$username = 'ab9ca4_pfo';
$password = 'alimallohi0947';

try {
    $conn = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    die("فشل الاتصال بقاعدة البيانات: " . $e->getMessage());
}
?>