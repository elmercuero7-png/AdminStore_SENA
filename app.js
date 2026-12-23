const nombreProducto = document.getElementById("nombreProducto");
const precioProducto = document.getElementById("precioProducto");
const cantidadProducto = document.getElementById("cantidadProducto");
const btnRegistrar = document.getElementById("btnRegistrar");
const tablaProductos = document.getElementById("tablaProductos");
const totalProductos = document.getElementById("totalProductos");

// Recuperar productos guardados
let productos = JSON.parse(localStorage.getItem("productos")) || [];

// Mostrar productos en la tabla
function mostrarProductos() {

    tablaProductos.innerHTML = "";

    productos.forEach(function(producto) {

        const fila = document.createElement("tr");

        const celdaNombre = document.createElement("td");
        const celdaPrecio = document.createElement("td");
        const celdaCantidad = document.createElement("td");

        celdaNombre.textContent = producto.nombre;
        celdaPrecio.textContent = "$" + producto.precio;
        celdaCantidad.textContent = producto.cantidad;

        fila.appendChild(celdaNombre);
        fila.appendChild(celdaPrecio);
        fila.appendChild(celdaCantidad);

        tablaProductos.appendChild(fila);
    });

    totalProductos.textContent = productos.length;
}

// Registrar producto
btnRegistrar.addEventListener("click", function() {

    const nombre = nombreProducto.value.trim();
    const precio = Number(precioProducto.value);
    const cantidad = Number(cantidadProducto.value);

    if (nombre === "" || precioProducto.value === "" || cantidadProducto.value === "") {
        alert("Completa todos los campos.");
        return;
    }

    if (!Number.isFinite(precio) || !Number.isFinite(cantidad) || precio <= 0 || cantidad <= 0) {
        alert("El precio y la cantidad deben ser mayores que cero.");
        return;
    }

    const producto = {
        nombre: nombre,
        precio: precio,
        cantidad: cantidad
    };

    productos.push(producto);

    localStorage.setItem("productos", JSON.stringify(productos));

    mostrarProductos();

    nombreProducto.value = "";
    precioProducto.value = "";
    cantidadProducto.value = "";

    alert("Producto registrado correctamente.");
});

// Mostrar los productos al abrir la página
mostrarProductos();