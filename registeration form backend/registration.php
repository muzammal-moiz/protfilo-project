<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration From</title>
    <link rel="stylesheet" href="css/style.css">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-MrcW6ZMFYlzcLA8Nl+NtUVF0sA7MsXsP1UyJoMp4YLEuNSfAP+JcXn/tWtIaxVXM"
        crossorigin="anonymous"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/css/bootstrap.min.css"
        integrity="sha384-Gn5384xqQ1aoWXA+058RXPxPg6fy4IWvTNh0E263XmFcJlSAwiGgFAW/dAiS6JXm" crossorigin="anonymous">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans&family=Poppins&display=swap" rel="stylesheet">


</head>

<body>
    <div class="main_div_registration">
        <div class="container align-middle">
            <div class="row center_div">
                <div class="col-lg-3 col-md-3 registr_left text-center">
                    <img src="image/images-removebg-preview.png" alt="">
                    <h2>Welcome</h2>
                    <p class="font-weight-light text-capitalize">Please fill all the detailes carefully.This form change
                        your life.</p>
                    <a href="">Check form</a>
                </div>
                <div class="col-lg-9  col-md-9 registr_right">
                    <h4 class="text-center mt-2 mb-4">Apply for Web Developer post</h4>
                    <form action="" method="POST">
                        <div class="row input_filed">
                            <div class="col-lg-6 input_filed_left">
                                <div class="form-group">
                                    <input type="text" name="name" class="form-control" value="" required
                                        id="formGroupExampleInput2" placeholder="Enter your name *">
                                </div>
                                <div class="form-group">
                                    <input type="text" name="mobile" class="form-control" value="" required
                                        id="formGroupExampleInput2" placeholder="Enter mobile *">
                                </div>
                                <div class="form-group">

                                    <input type="text" name="refer" class="form-control" value="" required
                                        id="formGroupExampleInput2" placeholder="Any references *">
                                </div>
                            </div>
                            <div class="col-lg-6 input_filed_right">
                                <div class="form-group">
                                    <input type="text" name="qulification" class="form-control" value="" required
                                        id="formGroupExampleInput2" placeholder="Enter your qulification *">
                                </div>
                                <div class="form-group">
                                    <input type="email" name="email" class="form-control" value=""
                                        required id="formGroupExampleInput2" placeholder="Enter email id *">
                                </div>
                                <div class="form-group">

                                    <input type="text" name="post" class="form-control" value="" required
                                        id="formGroupExampleInput2" placeholder="WebDeveloper post">
                                </div>
                                <input type="submit" class="btnRegister" name="submit" value="Register">
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</body>
</html>

<?php
   if(isset($_POST['submit'])){
      $name = $_POST['name'];
      $mobile = $_POST['mobile'];
      $refer = $_POST['refer'];
      $qulification = $_POST['qulification'];
      $email = $_POST['email']; 
      $WebDeveloper_post = $_POST['post'];
      

   }


?>