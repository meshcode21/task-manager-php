<?php
require_once '../../config/authMiddleware.php';
require_once '../../config/db.php';

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $query = "SELECT `fullname`, `email` FROM `users` WHERE `id` =" . $_SESSION['user_id'] . ";";
    $result = mysqli_query($conn,$query);
    $user = mysqli_fetch_assoc($result);
    echo json_encode([
        'success'=>true,
        'statusCode'=>200,
        'message' =>'User accessed successfully',
        'user'=> $user
    ]);
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
}
