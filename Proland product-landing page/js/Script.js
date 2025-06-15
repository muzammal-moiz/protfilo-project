
var button_contact = document.getElementById('contact-btn');

button_contact.addEventListener('click', function () {
    var contact_form = document.getElementById('contact-forms');
    contact_form.style.zIndex = '2' ;
});




mybutton = document.getElementById("myBtn");

// When the user scroll down the 20px from the top of the document,show the button.
window.onscroll = function () { scrollfunction() };
function scrollfunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
    }
    else {
        mybutton.style.display = "none";
    }
}
// when the user clicks on the button,scroll to the top on the document. 
function topfunction() {
    document.body.scrollTop = 0; // for safari
    document.documentElement.scrollTop = 0; // for chrome
}
