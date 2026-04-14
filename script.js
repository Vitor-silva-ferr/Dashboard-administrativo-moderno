var navbar = document.getElementById("left")
var buttonFechar = document.getElementById("recolher");
var buttonOpen = document.getElementById("buttonrigth")

buttonFechar.onclick = () => {
    navbar.style.display = 'none'
    buttonOpen.style.display = 'block'
}

buttonOpen.onclick = () => {
    navbar.style.display = 'block'
}
