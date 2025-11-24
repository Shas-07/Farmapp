<?php
session_start();
include 'db_connection.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['login'])) {
        $username = $_POST['username'];
        $password = $_POST['password'];
        $role = $_POST['role'];

        // Query using username and role for login
        $query = "SELECT * FROM users WHERE username = ? AND password = ? AND role = ?";
        $stmt = $conn->prepare($query);
        $stmt->bind_param('sss', $username, $password, $role);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($result->num_rows === 1) {
            // User is found, login successful
            $user = $result->fetch_assoc();
            $_SESSION['logged_in'] = true;
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['role'] = $user['role'];
            header('Location: home.html'); // Redirect to the home page
        } else {
            echo "Invalid credentials or role.";
        }
    }
    
    if (isset($_POST['signup'])) {
        $username = $_POST['username'];
        $email = $_POST['email'];
        $password = $_POST['password'];
        $phone = $_POST['phone'];
        $role = $_POST['role'];

        // Insert user data with username
        $query = "INSERT INTO users (username, email, password, phone, role) VALUES (?, ?, ?, ?, ?)";
        $stmt = $conn->prepare($query);
        $stmt->bind_param('sssss', $username, $email, $password, $phone, $role);
        if ($stmt->execute()) {
            echo "Signup successful!";
        } else {
            echo "Error signing up.";
        }
    }
}
?>
