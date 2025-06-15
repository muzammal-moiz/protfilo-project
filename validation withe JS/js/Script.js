function myfun() {
     var correct_way = /^[A-Za-z]+$/;
    
    const a = document.getElementById("User_Name").value;

    if (a == "") {
        document.getElementById("message").innerText = "** Please fill the user Name";
        return false;
    }
    if (a.length<4 ) {
        document.getElementById("message").innerText = "** username must be 4 character";
        return false;
    }
    if (a.length>20) {
        document.getElementById("message").innerText = "** username must be less then 20 character ";
        return false;
    }
    if (a.match(correct_way))
    true;
    else{
        document.getElementById("message").innerText = "** only alphabets allows";
        return false;
    }
}