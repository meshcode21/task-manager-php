<?php
require_once '../../config/authMiddleware.php';
require_once '../../config/db.php';

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    try {
        $query = "SELECT * FROM `tasks` ORDER BY `updated_at` DESC;";
        $result = mysqli_query($conn, $query);
        $rows = mysqli_fetch_all($result, MYSQLI_ASSOC);
        echo json_encode([
            'success' => true,
            'message' => "this is the list of tasks",
            'tasks' => $rows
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
        $title = $_POST['title'];
        $description = $_POST['description'];
        $category = $_POST['category'];

        $query = "INSERT INTO `tasks`(`title`, `description`, `category`) VALUES ('$title','$description','$category')";

        if (mysqli_query($conn, $query))
            echo json_encode([
                'success' => true,
                'message' => "scuuessfully added new task",
            ]);
        else
            throw new Exception("Execute failed to insert new task");
    } catch (Exception $e) {
        http_response_code(500);
        die(json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]));
    }
}