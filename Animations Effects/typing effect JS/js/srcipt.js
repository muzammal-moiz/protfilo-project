const text = document.querySelector(".text_dynamic");
console.log(text);

const textload = () =>{
    setTimeout(() =>{
        text.textContent ="Freelancer";
    },0);
    setTimeout(() =>{
        text.textContent ="Desinger";
    },4000);
    setTimeout(() =>{
        text.textContent ="Developer";
    },8000);
}
textload();
setInterval(textload,1000);