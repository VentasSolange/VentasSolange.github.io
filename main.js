const botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector(".numero");

let productosEnCarrito;


let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}


botonesAgregar.forEach(boton => {
    boton.addEventListener("click", agregarAlCarrito);
});

function agregarAlCarrito(e) {
    const boton = e.currentTarget;
    const productoContenedor = boton.closest(".producto");
    
   
    const titulo = productoContenedor.querySelector(".producto-titulo").innerText;
    const precio = parseFloat(productoContenedor.querySelector(".producto-precio").innerText.replace("$", ""));
    const imagen = productoContenedor.querySelector(".producto-imagen").src;


    const infoProducto = {
        titulo,
        precio,
        imagen,
        cantidad: 1
    };
    
    const existe = productosEnCarrito.some(p => p.titulo === infoProducto.titulo);
    if (existe) {
        const productos = productosEnCarrito.map(p => {
            if (p.titulo === infoProducto.titulo) {
                p.cantidad++;
                return p;
            } else {
                return p;
            }
        });
        productosEnCarrito = [...productos];
    } else {
        productosEnCarrito.push(infoProducto);
    }

    actualizarNumerito();


    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, prod) => acc + prod.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}