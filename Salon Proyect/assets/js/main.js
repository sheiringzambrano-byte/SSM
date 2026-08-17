document.addEventListener("DOMContentLoaded", () => {
console.log("pagina cargada");
const links = document.querySelectorAll("nav a");
links.forEach(link => {
link.addEventListener("click", function (e) {
const targetId = this.getAttribute("href");
if (targetId && targetId.startsWith("#")) {
const target = document.querySelector(targetId);
if (target) {
e.preventDefault();
target.scrollIntoView({
behavior: "smooth"
});
}
}
});
});
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
if (window.scrollY > 50) {
header.style.backgroundColor = "rgba(0, 0, 0, 0.98)";
} else {
header.style.backgroundColor = "rgba(0, 0, 0, 0.94)";
}
});
const cards = document.querySelectorAll(".service-card");
cards.forEach((card, index) => {
card.style.opacity = "0";
card.style.transform = "translateY(30px)";
setTimeout(() => {
card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
card.style.opacity = "1";
card.style.transform = "translateY(0)";
}, 150 * index);
});
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
actualizarCarrito();
window.agregarAlCarrito = function(id, nombre, precio) {
let productoExistente = carrito.find(item => item.id === id);
if (productoExistente) {
productoExistente.cantidad += 1;
} else {
carrito.push({
id: id,
nombre: nombre,
precio: precio,
cantidad: 1
});
}
guardarYActualizar();
document.getElementById("modal-carrito").classList.remove("oculto");
};
function guardarYActualizar() {
localStorage.setItem("carrito", JSON.stringify(carrito));
actualizarCarrito();
}
function actualizarCarrito() {
const listaCarrito = document.getElementById("lista-carrito");
const contadorCarrito = document.getElementById("contador-carrito");
const totalCarrito = document.getElementById("total-carrito");
if (!listaCarrito) return;
listaCarrito.innerHTML = "";
let total = 0;
let totalItems = 0;
carrito.forEach((item, index) => {
total += item.precio * item.cantidad;
totalItems += item.cantidad;
listaCarrito.innerHTML += `
<div class="item-reservar">
<div class="reserva-info">
<strong>${item.nombre}</strong>
<small>cantidad: ${item.cantidad}</small>
</div>
<div class="reserva-precio">
l. ${(item.precio * item.cantidad).toFixed(2)}
</div>
<button class="btn-eliminar" onclick="eliminarItem(${index})" title="eliminar">
<i class="fa-solid fa-trash"></i>
</button>
</div>
`;
});
contadorCarrito.innerText = totalItems;
totalCarrito.innerText = total.toFixed(2);
}
window.eliminarItem = function(index) {
carrito.splice(index, 1);
guardarYActualizar();
};
const btnReservaNav = document.getElementById("btn-reserva-nav");
if (btnReservaNav) {
btnReservaNav.addEventListener("click", (e) => {
e.preventDefault();
document.getElementById("modal-carrito").classList.remove("oculto");
});
}
window.cerrarCarrito = function() {
document.getElementById("modal-carrito").classList.add("oculto");
};
const formReserva = document.getElementById("form-reserva");
if (formReserva) {
formReserva.addEventListener("submit", function(event) {
event.preventDefault();
const nombre = document.getElementById("nombre-reserva").value;
const telefono = document.getElementById("telefono-reserva").value;
const hora = document.getElementById("hora-reserva").value;
const cuenta = document.getElementById("cuenta-reserva").value;
if (!nombre || !telefono || !hora || !cuenta) {
alert("completa los datos");
return;
}
if (carrito.length === 0) {
alert("selecciona un servicio");
return;
}
cerrarCarrito();
document.getElementById("modal-alerta").classList.remove("oculto");
carrito = [];
guardarYActualizar();
formReserva.reset();
});
}
window.cerrarAlerta = function() {
document.getElementById("modal-alerta").classList.add("oculto");
};
});