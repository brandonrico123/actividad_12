let movimientos = [];
const LS_KEY = "movimientosAlcancia";

document.addEventListener("DOMContentLoaded", function () {
    cargarMovimientosDesdeLS();
    mostrarMovimientos();
    mostrarSaldo();

    document.getElementById("btnDepositar").addEventListener("click", ahorrarDinero);
    document.getElementById("btnRetirar").addEventListener("click", retirarDinero);
});

function cargarMovimientosDesdeLS() {
    const datos = localStorage.getItem(LS_KEY);
    if (datos) {
        movimientos = JSON.parse(datos);
    } else {
        movimientos = [];
    }
}

function guardarMovimientosEnLS() {
    localStorage.setItem(LS_KEY, JSON.stringify(movimientos));
}

function agregarMovimiento(tipo, cantidad) {
    const fechaActual = new Date().toLocaleString();
    const mov = { tipo: tipo, cantidad: cantidad, fecha: fechaActual };
    movimientos.push(mov);
    guardarMovimientosEnLS();
}

function calcularSaldo() {
    let saldo = 0;
    movimientos.forEach(function (mov) {
        if (mov.tipo === "ahorro") {
            saldo = saldo + mov.cantidad;
        } else if (mov.tipo === "retiro") {
            saldo = saldo - mov.cantidad;
        }
    });
    return saldo;
}

function mostrarSaldo() {
    const saldo = calcularSaldo();
    document.getElementById("saldoActual").innerText = "$" + saldo;
}

function mostrarMovimientos() {
    const cuerpoTabla = document.getElementById("tablaMovimientos");
    cuerpoTabla.innerHTML = "";

    movimientos.forEach(function (mov) {
        const fila = document.createElement("tr");

        const celdaTipo = document.createElement("td");
        celdaTipo.textContent = mov.tipo === "ahorro" ? "Ahorro" : "Retiro";

        const celdaCantidad = document.createElement("td");
        celdaCantidad.textContent = "$" + mov.cantidad;

        const celdaFecha = document.createElement("td");
        celdaFecha.textContent = mov.fecha;

        fila.appendChild(celdaTipo);
        fila.appendChild(celdaCantidad);
        fila.appendChild(celdaFecha);

        cuerpoTabla.appendChild(fila);
    });
}

function ahorrarDinero() {
    const selectMonto = document.getElementById("montoDeposito");
    const valorSeleccionado = Number(selectMonto.value);

    if (isNaN(valorSeleccionado) || valorSeleccionado <= 0) {
        alert("Selecciona una cantidad válida para ahorrar.");
        return;
    }

    agregarMovimiento("ahorro", valorSeleccionado);
    mostrarMovimientos();
    mostrarSaldo();
}

function retirarDinero() {
    const inputRetiro = document.getElementById("montoRetiro");
    const cantidadRetiro = Number(inputRetiro.value);

    if (isNaN(cantidadRetiro) || cantidadRetiro <= 0) {
        alert("Ingresa una cantidad válida para retirar.");
        return;
    }

    const saldoActual = calcularSaldo();

    if (cantidadRetiro > saldoActual) {
        alert("No puedes retirar más de lo que tienes. Saldo actual: $" + saldoActual);
        return;
    }

    agregarMovimiento("retiro", cantidadRetiro);
    inputRetiro.value = "";
    mostrarMovimientos();
    mostrarSaldo();
}
