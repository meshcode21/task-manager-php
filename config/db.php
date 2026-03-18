<?php
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "task_manager";

try {
    // Create connection
    $conn = mysqli_connect($servername, $username, $password, $dbname);

    // Check connection
    if (!$conn) {
        throw new Exception(mysqli_connect_errno());
    }
} catch (Exception $e) {
    header('Content-Type: application/json');
    http_response_code(500);
    die(json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]));
}
