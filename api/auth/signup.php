<?php
require_once '../../config/db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $fullname = $_POST['fullname'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);

    header('Content-Type: application/json');
    try {
        $query = "INSERT INTO `users` (`fullname`, `email`, `password`) VALUES ( '$fullname' , '$email' , '$password');";

        if (mysqli_query($conn, $query)) {
            echo json_encode([
                'success' => true,
                'message' => "Account Created successfully"
            ]);
        }
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage(),
        ]);
    } finally {
        mysqli_close($conn);
    }
}
