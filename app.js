
const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");

function registrarPedido(event) {
    event.preventDefault();

    try {
        let cliente = document.getElementById("cliente").value.trim();
        let producto = document.getElementById("producto").value.trim();
        let cantidadTexto = document.getElementById("cantidad").value;
        let precioTexto = document.getElementById("precio").value;

        let cantidad = Number(cantidadTexto);
        let precio = Number(precioTexto);

        if (cliente === "" || producto === "" || cantidadTexto === "" || precioTexto === "") {
            throw new Error("Todos los campos son obligatorios");
        } else if (cantidad <= 0 || precio <= 0) {
            throw new Error("La cantidad y el precio deben ser mayores que cero");
        } else {
            let subtotal = cantidad * precio;
            let igv = subtotal * 0.18;
            let total = subtotal + igv;
            let descuento = 0;

            if (total >= 200) {
                descuento = total * 0.10;
            } else {
                descuento = 0;
            }

            let totalFinal = total - descuento;

            const pedido = {
                cliente: cliente,
                producto: producto,
                cantidad: cantidad,
                precioUnitario: precio,
                subtotal: subtotal,
                igv: igv,
                descuento: descuento,
                total: totalFinal
            };

            resultado.innerHTML = `
                <p>Cliente: ${cliente}</p>
                <p>Producto: ${producto}</p>
                <p>Cantidad: ${cantidad}</p>
                <p>Precio unitario: S/ ${precio.toFixed(2)}</p>
                <p>Subtotal: S/ ${subtotal.toFixed(2)}</p>
                <p>IGV (18%): S/ ${igv.toFixed(2)}</p>
                <p>Descuento (10%): S/ ${descuento.toFixed(2)}</p>
                <h3>Total: S/ ${totalFinal.toFixed(2)}</h3>
            `;

            console.log(JSON.stringify(pedido, null, 2));
        }

    } catch (error) {
        resultado.innerHTML = `<p style="color:red">${error.message}</p>`;
        console.error("Error:", error.message);
    }
}

formulario.addEventListener("submit", registrarPedido);
