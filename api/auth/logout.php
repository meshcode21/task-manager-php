<?php
require_once '../../config/authMiddleware.php';

if (session_destroy())
    die(json_encode([
        'success' => true,
        'statusCode' => 200,
        'message' => "logout successful"
    ]));
else
    die(json_encode([
        'success' => false,
        'statusCode' => 500,
        'message' => "unable to logout, server error"
    ]));
