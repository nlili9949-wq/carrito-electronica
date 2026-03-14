function register(){

let user=document.getElementById("newUser").value
let pass=document.getElementById("newPass").value

localStorage.setItem("usuario",user)
localStorage.setItem("password",pass)

alert("Cuenta creada")
}

function login(){

let user=document.getElementById("user").value
let pass=document.getElementById("pass").value

let u=localStorage.getItem("usuario")
let p=localStorage.getItem("password")

if(user===u && pass===p){

localStorage.setItem("sesion",user)
window.location="index.html"

}else{

alert("Datos incorrectos")

}

}

if(window.location.pathname.includes("index.html")){

let sesion=localStorage.getItem("sesion")

if(!sesion){
window.location="login.html"
}

}

function logout(){

localStorage.removeItem("sesion")
window.location="login.html"

}

let carrito=[]

function agregarCarrito(nombre,precio){

carrito.push({nombre,precio})

let lista=document.getElementById("carrito")

let li=document.createElement("li")

li.textContent=nombre+" - $"+precio

lista.appendChild(li)

}