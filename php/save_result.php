<?php
include "db.php";
$data=json_decode(file_get_contents("php://input"),true);

$student_id=$data['student_id'];
$session=$data['session'];
$term=$data['term'];
$status=$data['status'];
$average=$data['average'];

$cert_id="CSHS-".rand(10000,99999);

$conn->query("INSERT INTO results 
(student_id,session,term,status,average,certificate_id)
VALUES ($student_id,'$session','$term','$status','$average','$cert_id')");

$result_id=$conn->insert_id;

foreach($data['subjects'] as $sub){
    $total=$sub['ca']+$sub['exam'];
    if ($total>=75)$g="A1"; elseif($total>=70)$g="B2"; elseif($total>=65)$g="B3";
    elseif($total>=60)$g="C4"; elseif($total>=55)$g="C5"; elseif($total>=50)$g="C6";
    elseif($total>=45)$g="D7"; elseif($total>=40)$g="E8"; else $g="F9";

    $conn->query("INSERT INTO subject_scores
    (result_id,subject_name,ca_score,exam_score,total,grade)
    VALUES ($result_id,'{$sub['name']}',{$sub['ca']},{$sub['exam']},$total,'$g')");
}

echo $cert_id;
?>
