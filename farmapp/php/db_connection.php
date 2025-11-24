<?php
// Database connection settings
$servername = "localhost";
$username = "root";  // Default username for MySQL
$password = "";      // Default password for MySQL (no password by default in XAMPP)
$dbname = "farmconnect";  // Replace this with your actual database name

// Create a new connection to the database
$conn = new mysqli($servername, $username, $password, $dbname);

// Check if the connection is successful
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
