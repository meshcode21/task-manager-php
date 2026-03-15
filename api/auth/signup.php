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
                'statusCode' => 200,
                'message' => "Account Created successfully"
            ]);
        }
    } catch (Exception $e) {
        echo json_encode([
            'success' => false,
            'statusCode'=>500,
            'message' => $e->getMessage(),
        ]);
    } finally {
        mysqli_close($conn);
    }
}
