<?php
include('db_connection.php'); // Include database connection

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Collect user inputs from the form
    $email = $_POST['email'];
    $password = $_POST['password'];

    // Prepare the SQL query to fetch user data based on email
    $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    $user = $result->fetch_assoc();

    // Check if the user exists
    if ($user) {
        // Verify the password using the password_hash comparison
        if (password_verify($password, $user['password'])) {
            echo "Login successful!";
            // You can start a session and redirect to the user's dashboard here
        } else {
            echo "Invalid password!";
        }
    } else {
        echo "User not found!";
    }

    $stmt->close();
    $conn->close();
}
?>
