
/* ==========================================
   LA TIENDITA DE LOLITA
   Carrito y pedidos por WhatsApp
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const productos = document.querySelectorAll(".producto");

    const subtotalGeneral = document.getElementById("subtotal-general");
    const botonPedido = document.getElementById("btn-hacer-pedido");
    const ticket = document.getElementById("ticket");

    const mensajeWhatsApp = document.getElementById("mensaje-whatsapp");
    const botonEnviar = document.getElementById("btn-enviar-whatsapp");

    // Elementos de la nota de venta
    const ticketNumero = document.getElementById("ticket-numero");
    const ticketFecha = document.getElementById("ticket-fecha");
    const detalleFactura = document.getElementById("detalle-factura");
    const totalFactura = document.getElementById("total-factura");

    // =====================================
    // CONFIGURACIÓN DE WHATSAPP
    // =====================================

    const numeroWhatsApp = "56994124894";

    // =====================================
    // FORMATO DE MONEDA
    // =====================================

    function formatoMoneda(valor) {
        return "$" + valor.toLocaleString("es-CL");
    }

    // =====================================
    // OBTENER PRECIO DEL PRODUCTO
    // =====================================

    function obtenerPrecio(producto) {

        const texto = producto.querySelector(".precio").textContent;

        return Number(texto.replace(/[^\d]/g, ""));
    }

    // =====================================
    // ACTUALIZAR SUBTOTAL
    // =====================================

    function actualizarSubtotal() {

        let total = 0;

        productos.forEach(function (producto) {

            const cantidad = Number(producto.dataset.cantidad || 0);

            total += cantidad * obtenerPrecio(producto);

        });

        subtotalGeneral.textContent = formatoMoneda(total);

        return total;
    }

    // =====================================
    // CONFIGURAR CONTADORES
    // =====================================

    productos.forEach(function (producto) {

        const botones = producto.querySelectorAll(
            ".selector-cantidad button"
        );

        const contador = producto.querySelector(
            ".selector-cantidad output"
        );

        let cantidad = 0;

        producto.dataset.cantidad = "0";

        if (botones.length !== 2 || !contador) {
            return;
        }

        // DISMINUIR
        botones[0].addEventListener("click", function () {

            if (cantidad > 0) {
                cantidad--;
            }

            contador.textContent = cantidad;
            producto.dataset.cantidad = cantidad;

            actualizarSubtotal();

        });

        // AUMENTAR
        botones[1].addEventListener("click", function () {

            cantidad++;

            contador.textContent = cantidad;
            producto.dataset.cantidad = cantidad;

            actualizarSubtotal();

        });

    });

    // =====================================
    // GENERAR NOTA DE VENTA
    // =====================================

    botonPedido.addEventListener("click", function () {

        let total = 0;
        let hayProductos = false;

        let detalleMensaje = "";

        // Limpiar tabla anterior
        detalleFactura.innerHTML = "";

        productos.forEach(function (producto) {

            const cantidad = Number(producto.dataset.cantidad || 0);

            if (cantidad <= 0) {
                return;
            }

            hayProductos = true;

            const nombre = producto.querySelector("h3")
                .textContent.trim();

            const precio = obtenerPrecio(producto);

            const subtotal = cantidad * precio;

            total += subtotal;

            // Crear fila de la tabla HTML
            const fila = document.createElement("tr");

            const celdaNombre = document.createElement("td");
            const celdaCantidad = document.createElement("td");
            const celdaPrecio = document.createElement("td");
            const celdaSubtotal = document.createElement("td");

            celdaNombre.textContent = nombre;
            celdaCantidad.textContent = cantidad;
            celdaPrecio.textContent = formatoMoneda(precio);
            celdaSubtotal.textContent = formatoMoneda(subtotal);

            fila.appendChild(celdaNombre);
            fila.appendChild(celdaCantidad);
            fila.appendChild(celdaPrecio);
            fila.appendChild(celdaSubtotal);

            detalleFactura.appendChild(fila);

            // =================================
            // DETALLE EXCLUSIVO PARA WHATSAPP
            // =================================

            detalleMensaje +=
                "*" + nombre.toUpperCase() + "*\n\n" +
                "Cantidad solicitada: " + cantidad + " lote(s)\n" +
                "Precio por lote: " + formatoMoneda(precio) + "\n" +
                "TOTAL DEL PRODUCTO: " + formatoMoneda(subtotal) + "\n\n" +
                "------------------------------\n\n";

        });

        // =================================
        // VALIDAR CARRITO VACÍO
        // =================================

        if (!hayProductos) {

            alert("Tu carrito está vacío. Selecciona algún producto.");

            return;
        }

        // =================================
        // NÚMERO Y FECHA DEL PEDIDO
        // =================================

        const numeroPedido = Date.now().toString().slice(-8);

        const fecha = new Date().toLocaleString("es-CL");

        ticketNumero.textContent = "Pedido N°: " + numeroPedido;

        ticketFecha.textContent = "Fecha: " + fecha;

        // =================================
        // ACTUALIZAR TOTAL DE LA FACTURA
        // =================================

        totalFactura.textContent = formatoMoneda(total);

        // =================================
        // PREPARAR MENSAJE DE WHATSAPP
        // =================================

        const mensaje =
            "*LA TIENDITA DE LOLITA*\n" +
            "*NUEVO PEDIDO*\n\n" +

            "NÚMERO DE PEDIDO: " + numeroPedido + "\n" +
            "FECHA: " + fecha.split(", ")[0] + "\n" +
            "HORA: " + fecha.split(", ")[1] + "\n\n" +

            "=======================\n" +
            "*PRODUCTOS SOLICITADOS*\n" +
            "=======================\n\n" +

            detalleMensaje +

            "*TOTAL GENERAL A COBRAR:*\n" +
            "*" + formatoMoneda(total) + "*\n\n" +

            "--------------------------------\n" +
            "Pedido enviado para su revisión.\n" +
            "¡Muchas gracias! 💗";

        mensajeWhatsApp.value = mensaje;

        // =================================
        // MOSTRAR NOTA DE VENTA
        // =================================

        ticket.hidden = false;

        ticket.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

    // =====================================
    // ENVIAR PEDIDO A WHATSAPP
    // =====================================

    botonEnviar.addEventListener("click", function () {

        if (!numeroWhatsApp || numeroWhatsApp === "569XXXXXXXX") {

            alert("Debes configurar el número de WhatsApp de Lolita.");

            return;
        }

        const mensaje = mensajeWhatsApp.value;

        const url =
            "https://wa.me/" +
            numeroWhatsApp +
            "?text=" +
            encodeURIComponent(mensaje);

        window.open(url, "_blank");

    });

    // =====================================
    // INICIALIZAR SUBTOTAL
    // =====================================

    actualizarSubtotal();

});

