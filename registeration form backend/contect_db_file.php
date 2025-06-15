<?php
  $servername = 'localhost';
  $username = 'root';
  $password = '';
  $dbname ='';
  
  $con = mysqli_connect( $servername,$username,$password,$dbname);
    if($con){
        echo "Conection successful";
    }else{
        echo "Conection not successful";
    }




?>