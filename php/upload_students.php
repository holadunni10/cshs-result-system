<?php
include "db.php";
if(isset($_POST['upload'])){
    $file=$_FILES['file']['tmp_name'];
    $handle=fopen($file,"r");
    fgetcsv($handle);
    while(($data=fgetcsv($handle,1000,","))!==FALSE){
        $conn->query("INSERT INTO students 
        (surname,first_name,other_names,class,gender,admission_no)
        VALUES ('$data[0]','$data[1]','$data[2]','$data[3]','$data[4]','$data[5]')");
    }
    echo "Upload successful";
}
?>
