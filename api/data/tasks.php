<?php
require_once '../../config/authMiddleware.php';
require_once '../../config/db.php';

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    try {
        $query = "SELECT * FROM `tasks` WHERE `user_id` = " . $_SESSION['user_id'] . " ORDER BY `updated_at` DESC";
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

        $query = "INSERT INTO `tasks`(`user_id`,`title`, `description`, `category`) VALUES ('" . $_SESSION['user_id'] . "','$title','$description','$category')";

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

if ($_SERVER['REQUEST_METHOD'] == 'PATCH') {
    header('Content-Type: application/json');

    try {
        // 1. Get JSON data from the request body
        $json = file_get_contents("php://input");
        $data = json_decode($json, true);

        if (!$data) {
            throw new Exception("Invalid JSON input");
        }

        $taskId      = $data['taskId'];
        $title       = $data['editTitle'];
        $description = $data['editDesc'];
        $status      = $data['editStatus'];

        $query = "UPDATE `tasks` SET `title` = '$title', `description` = '$description', `status` = '$status' WHERE `tasks`.`id` = $taskId;";

        if (mysqli_query($conn, $query))
            echo json_encode([
                'success' => true,
                'message' => "scuuessfully update task",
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
if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    header('Content-Type: application/json');

    // Access the 'id' from the URL query string
    $taskId = isset($_GET['id']) ? $_GET['id'] : null;

    if (!$taskId) {
        echo json_encode([
            'success' => false,
            'message' => 'No task ID provided'
        ]);
        exit;
    }

    try {
        $query = "DELETE FROM `tasks` WHERE `id` = $taskId";
        if (mysqli_query($conn, $query))
            echo json_encode([
                'success' => true,
                'message' => "scuuessfully deleted task",
            ]);
        else
            throw new Exception("Execute failed to delete task");
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }
}
