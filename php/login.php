<?php
include "db.php";
$username=$_POST['username'];
$password=md5($_POST['password']);
$res=$conn->query("SELECT * FROM users WHERE username='$username' AND password='$password'");
if($res->num_rows>0){ header("Location: ../dashboard.html"); }
else{ echo "Invalid login"; }
?>
