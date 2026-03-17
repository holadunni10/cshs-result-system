<?php
header("Access-Control-Allow-Origin: *");
$conn = new mysqli("localhost","root","","cshs_results");
if($conn->connect_error){die("Connection failed: ".$conn->connect_error);}
?>
