<?php
include "db.php";
$id=$_GET['id'];
$res=$conn->query("
SELECT r.*, s.surname, s.first_name, s.other_names, s.class
FROM results r
JOIN students s ON r.student_id=s.id
WHERE r.certificate_id='$id'
");
$data=$res->fetch_assoc();

if(!$data){ echo "Invalid Result"; exit; }

echo "<h2>COMMUNITY SENIOR HIGH SCHOOL</h2>";
echo "Name: ".$data['surname']." ".$data['first_name']." ".$data['other_names']."<br>";
echo "Class: ".$data['class']."<br>";
echo "Status: ".$data['status']."<br>";
echo "Average: ".$data['average']."<br><h3>Subjects</h3>";

$subs=$conn->query("SELECT * FROM subject_scores WHERE result_id=".$data['id']);
while($row=$subs->fetch_assoc()){
    echo $row['subject_name']." - ".$row['grade']."<br>";
}
?>
