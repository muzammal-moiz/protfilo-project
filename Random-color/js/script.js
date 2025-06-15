const getcolor = () => {
    const RandomNumber = Math.floor(Math.random() * 16777215);
    const RandomColor = "#" + RandomNumber.toString(16);
    document.body.style.background = RandomColor;
    document.getElementById("Color-code").innerHTML = RandomColor;
    navigator.clipboard.writeText(RandomColor);
}
//  click function call
document.getElementById("btn").addEventListener('click', getcolor);


// When page reload to create new color 
getcolor();