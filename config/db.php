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
        die(json_encode([
            'success' => false,
            'statusCode' => 500,
            'message' => mysqli_connect_errno()
        ]));
    }
} catch (Exception $e) {
    header('Content-Type: application/json');
    die(json_encode([
        'success' => false,
        'statusCode' => 500,
        'message' => $e->getMessage()
    ]));
}
