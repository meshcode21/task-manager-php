<?php
require_once '../../config/authMiddleware.php';
// die("hello");
require_once '../../config/db.php';

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    try {
        $query = "SELECT `id`,`category` FROM `task_categories`;";
        $result = mysqli_query($conn, $query);
        $rows = mysqli_fetch_all($result, MYSQLI_ASSOC);
        echo json_encode([
            'success' => true,
            'message' => "this is the list of categories",
            'categories' => $rows
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        die(json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]));
    }
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    try {
        $category_title = $_POST['category_title'];
        $query = "INSERT INTO `task_categories`(`category`) VALUES ('$category_title')";

        if (mysqli_query($conn, $query))
            echo json_encode([
                'success' => true,
                'message' => "scuuessfully added new task category",
            ]);
        else
            throw new Exception("Unable to execute to insert new category");
    } catch (Exception $e) {
        http_response_code(500);
        die(json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]));
    }
}
