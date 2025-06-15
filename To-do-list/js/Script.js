const itme = document.querySelector('#itme');
const todobox = document.querySelector('#to-do-list');

itme.addEventListener("keyup", function (event) {
    if (event.key == "Enter") {
        addtoDo(this.value);
        this.value = "";
    }
})

const addtoDo = (itme) => {
    const addlist =document.createElement("li");
    addlist.innerHTML = `
         ${itme}
    <i class="fas fa-times"></i> 
    ` 
    addlist.addEventListener('click',function(){
        this.classList.toggle('done');
    })
    addlist.querySelector("i").addEventListener('click',function(){
        addlist.remove();
    })
    todobox.appendChild(addlist);
}