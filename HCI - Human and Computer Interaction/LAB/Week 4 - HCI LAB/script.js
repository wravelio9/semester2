const textClick = document.getElementById("txt-clk")
const buttonClick = document.getElementById("btn-clk")

// Click Event
let clickCount = 0
buttonClick.onclick = function(){
    // alert("Button Clicked!")
    clickCount++;
    textClick.innerHTML = "Counter : " + clickCount
}

// Double CLick
const textDbl = document.getElementById("txt-dbl")
const buttonDbl = document.getElementById("btn-dbl")

let dblClick = 0;
buttonDbl.onclick = () => {
    dblClick++;
    textDbl.innerHTML = `Counter : ${dblClick}`
}

// Mouse Event
const textMouse = document.getElementById("txt-mouse")
textMouse.onmouseenter = () => {
    textMouse.style.fontWeight = "bold"
}

textMouse.onmouseleave = () => {
    textMouse.style.fontWeight = "normal"
}

//Keyboard Event
const inputkb = document.getElementById("ipt-key")
const textkb = document.getElementById("txt-key")

inputkb.onkeydown = (value) => {
    textkb.innerHTML = "Typing"
    if(value.key == "Enter"){
        alert("Success")
    }
}

inputkb.onkeyup = () => {
    textkb.innerHTML = ""
}

inputkb.onfocus = () => {
    inputkb.style.backgroundColor = "lightblue"
}

inputkb.onblur = () => {
    inputkb.style.backgroundColor = "white"
}

buttonClick.onclick = () => {
    document.location.href = "/todo/page.html"
}