<?php
/**
* Simple PHP CRUD Script
* Developed by TutorialsClass.com
* URL:  http://tutorialsclass.com/code/php-simple-crud-application
**/

// Create database connection using config file
include_once("config.php");

// Fetch all users data from database
// $result = myi_query($mysqli, "SELECT * FROM users ORDER BY id DESC");

    $result = mysqli_query($mysqli, "SELECT * FROM users");

?>

<html>
<head>    
    <title>Homepage</title>
</head>

<body>
 <a href="add.php">Add New User</a> 
 <br/><br/>

    <table width='80%' border=1>

      <tr>
        <th>Name</th> <th>Mobile</th> <th>Email</th> <th>Update</th>
      </tr>
      <?php  
      // $user_data is variable difine
        while($user_data = mysqli_fetch_array($result)) {         
        echo "<tr>";
        // name , mobile , email ya vo hy jo input may name attribut, 
        //  kay ander jo data put kia tha vo databass may store hoa tha vaha say data a raha hy
        echo "<td>".$user_data['name']."</td>";
        echo "<td>".$user_data['mobile']."</td>";
        echo "<td>".$user_data['email']."</td>";    
        echo "<td><a href='edit.php? id = $user_data[id]'>Edit</a> | <a href='delete.php? id=$user_data[id]'>Delete</a></td></tr>";        
           }
     ?>
    </table>
</body>
</html>
