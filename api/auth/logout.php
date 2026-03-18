<?php
require_once '../../config/authMiddleware.php';

if (session_destroy())
    die(json_encode([
        'success' => true,
        'message' => "logout successful"
    ]));
else {
    http_response_code(500);
    die(json_encode([
        'success' => false,
        'message' => "unable to logout, server error"
    ]));
}
