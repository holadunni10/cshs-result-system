<?php
include "db.php";
$class=$_GET['class'];
$res=$conn->query("SELECT * FROM students WHERE class='$class'");
$data=[];
while($row=$res->fetch_assoc()){ $data[]=$row; }
echo json_encode($data);
?>
