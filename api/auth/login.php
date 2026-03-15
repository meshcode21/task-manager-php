<?php

require_once '../../config/db.php';

session_start();

$email = $_POST['email'];
$password = $_POST['password'];

$isValid = false;

$query = "SELECT * FROM `users` WHERE `email` = '$email'";

try {
    $result = mysqli_query($conn, $query);
    if (mysqli_num_rows($result) > 0) {
        $row = mysqli_fetch_assoc($result);
        $isValid = password_verify($password, $row['password']);

        if ($isValid) {
            $_SESSION['user_id'] = $row['id'];
            $_SESSION['logged_in'] = true;
            echo json_encode([
                'success' => true,
                'message' => "Login successfully"
            ]);
        } else {
            $_SESSION['logged_in'] = false;
            echo json_encode([
                'success' => false,
                'message' => "Invalid Credentials"
            ]);
        }
    } else {
        echo json_encode([
            'success' => false,
            'message' => "User not found"
        ]);
    }
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ]);
} finally {
    mysqli_close($conn);
}
