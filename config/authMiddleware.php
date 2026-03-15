<?php
// die("inside middleware");
session_start();

if (!isset($_SESSION['logged_in'])) {
    http_response_code(401);
    die(json_encode([
        'success' => false,
        'message' => 'Unauthorized Access'
    ]));
}
