if (localStorage.getItem("productos") == null) {
    let productosIniciales = [
        { id: 1, nombre: "Café gde", precio: 120 },
        { id: 2, nombre: "Café mediano", precio: 90 },
        { id: 3, nombre: "quason", precio: 80 },
        { id: 4, nombre: "Papas", precio: 50 },
        { id: 5, nombre: "Refresco", precio: 35 }
    ];
    localStorage.setItem("productos", JSON.stringify(productosIniciales));
}


if (localStorage.getItem("pedidosCompletados") == null) {
    localStorage.setItem("pedidosCompletados", JSON.stringify([]));
}


let productos = JSON.parse(localStorage.getItem("productos"));
let pedidosGlobales = JSON.parse(localStorage.getItem("pedidosCompletados"));


function guardarProductos() {
    localStorage.setItem("productos", JSON.stringify(productos));
}

function guardarPedidos() {
    localStorage.setItem("pedidosCompletados", JSON.stringify(pedidosGlobales));
}


//Cocina (Cintia)

function listarProductos() {
    let lista = document.getElementById("lista");
    if (lista == null) return; 

    lista.innerHTML = "";

    for (let i = 0; i < productos.length; i++) {
        lista.innerHTML += `
            <tr>
                <td class="px-4 fw-bold text-secondary">${productos[i].id}</td>
                <td>${productos[i].nombre}</td>
                <td class="text-end px-4">$${productos[i].precio}</td>
            </tr>
        `;
    }
}

function agregarProducto() {
    let nombre = prompt("Nombre del producto");
    let precio = prompt("Precio del producto");
    
    productos.push({
        id: productos.length + 1,
        nombre: nombre,
        precio: parseFloat(precio)
    });
    
    guardarProductos();
    listarProductos();
}

function editarProducto() {
    let id = prompt("ID del producto a editar");
    id = id - 1;
    let nuevoNombre = prompt("Nuevo nombre");
    let nuevoPrecio = prompt("Nuevo precio");
    
    productos[id].nombre = nuevoNombre;
    productos[id].precio = parseFloat(nuevoPrecio);

    guardarProductos();
    listarProductos();
}

function eliminarProducto() {
    let id = prompt("ID del producto a eliminar");
    id = id - 1;
    productos.splice(id, 1);
    
    // Reordenar IDs con un ciclo simple
    for (let i = 0; i < productos.length; i++) {
        productos[i].id = i + 1;
    }

    guardarProductos();
    listarProductos();
}


// Cliente (Cristian)

let carritoActual = [];

function pintarMenuCliente() {
    let tabla = document.getElementById("menu-cliente");
    if (tabla == null) return;

    tabla.innerHTML = "";
    for (let i = 0; i < productos.length; i++) {
        tabla.innerHTML += `
            <tr>
                <td class="px-3 fw-bold text-secondary">${productos[i].id}</td>
                <td>${productos[i].nombre}</td>
                <td class="text-end px-3">$${productos[i].precio}</td>
            </tr>
        `;
    }
}

function renderizarCarritoCliente() {
    let tabla = document.getElementById("carrito-cliente");
    if (tabla == null) return;

    tabla.innerHTML = "";
    let total = 0;

    if (carritoActual.length == 0) {
        tabla.innerHTML = `<tr><td colspan="4" class="text-center text-muted py-4">Tu carrito está vacío</td></tr>`;
        return;
    }

    for (let i = 0; i < carritoActual.length; i++) {
        total = total + carritoActual[i].subtotal;
        tabla.innerHTML += `
            <tr>
                <td class="px-3">${carritoActual[i].producto}</td>
                <td class="text-center">${carritoActual[i].cantidad}</td>
                <td class="text-end">$${carritoActual[i].precio}</td>
                <td class="text-end px-3 fw-bold text-secondary">$${carritoActual[i].subtotal}</td>
            </tr>
        `;
    }

    tabla.innerHTML += `
        <tr class="table-light border-top">
            <td colspan="3" class="text-end fw-bold text-secondary">TOTAL A PAGAR:</td>
            <td class="text-end px-3 fw-bold text-success fs-5">$${total}</td>
        </tr>
    `;
}

function agregarAlCarrito() {
    let inputNombre = document.getElementById("nombre-cliente");
    let nombre = inputNombre.value;

    if (nombre == "") {
        alert("Por favor, introduce tu nombre primero.");
        return;
    }

    inputNombre.disabled = true;

    let idProd = parseInt(prompt("ID del producto:"));
    let cant = parseInt(prompt("Cantidad:"));

    // Buscar el producto con un ciclo clásico
    let prodEncontrado = null;
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id == idProd) {
            prodEncontrado = productos[i];
        }
    }

    if (prodEncontrado != null && cant > 0) {
        carritoActual.push({
            cliente: nombre,
            producto: prodEncontrado.nombre,
            cantidad: cant,
            precio: prodEncontrado.precio,
            subtotal: prodEncontrado.precio * cant
        });
        renderizarCarritoCliente();
    } else {
        alert("Producto no válido o cantidad errónea.");
    }
}

function completarPedido() {
    if (carritoActual.length == 0) {
        alert("Agrega al menos un producto antes de completar.");
        return;
    }

    
    for (let i = 0; i < carritoActual.length; i++) {
        carritoActual[i].id = pedidosGlobales.length + 1; 
        pedidosGlobales.push(carritoActual[i]);
    }

    guardarPedidos();
    alert("El pedido ha sido enviado a caja");

    
    carritoActual = [];
    let inputNombre = document.getElementById("nombre-cliente");
    inputNombre.value = "";
    inputNombre.disabled = false;
    renderizarCarritoCliente();
}


// Caja (Daniela)

function actualizarClientesDropdown() {
    let select = document.getElementById("filtro-cliente");
    if (select == null) return;

    
    let clientesUnicos = [];
    
    for (let i = 0; i < pedidosGlobales.length; i++) {
        let nombreCliente = pedidosGlobales[i].cliente;
        let yaExiste = false;

        for (let j = 0; j < clientesUnicos.length; j++) {
            if (clientesUnicos[j] == nombreCliente) {
                yaExiste = true;
            }
        }

        if (yaExiste == false) {
            clientesUnicos.push(nombreCliente);
        }
    }

    
    let valorGuardado = select.value;
    select.innerHTML = '<option value="">-- Selecciona un Cliente --</option>';
    
    for (let i = 0; i < clientesUnicos.length; i++) {
        select.innerHTML += `<option value="${clientesUnicos[i]}">${clientesUnicos[i]}</option>`;
    }

    select.value = valorGuardado;
}

function listarPedidosPorCliente() {
    let select = document.getElementById("filtro-cliente");
    let tabla = document.getElementById("lista-pedidos-caja");
    if (select == null || tabla == null) return;

    let clienteSel = select.value;
    tabla.innerHTML = "";

    if (clienteSel == "") {
        tabla.innerHTML = `<tr><td colspan="5" class="text-center text-muted py-4">Selecciona un cliente arriba</td></tr>`;
        return;
    }

    let totalCajaCliente = 0;

    
    for (let i = 0; i < pedidosGlobales.length; i++) {
        if (pedidosGlobales[i].cliente == clienteSel) {
            totalCajaCliente = totalCajaCliente + pedidosGlobales[i].subtotal;
            
            tabla.innerHTML += `
                <tr>
                    <td class="px-3 fw-bold text-secondary">${pedidosGlobales[i].id}</td>
                    <td>${pedidosGlobales[i].producto}</td>
                    <td class="text-center">${pedidosGlobales[i].cantidad}</td>
                    <td class="text-end">$${pedidosGlobales[i].precio}</td>
                    <td class="text-end px-3 fw-bold text-dark">$${pedidosGlobales[i].subtotal}</td>
                </tr>`;
        }
    }

    tabla.innerHTML += `
        <tr class="table-light">
            <td colspan="4" class="text-end fw-bold text-secondary">TOTAL EN CAJA:</td>
            <td class="text-end px-3 fw-bold text-success fs-5">$${totalCajaCliente}</td>
        </tr>`;
}


listarProductos();         
pintarMenuCliente();       
renderizarCarritoCliente();
actualizarClientesDropdown();