/*Intentamos leer "movimientos" desde localStorage.Si existe, lo convertimos de texto a arreglo con JSON.parse.
Si no existe (null), usamos un arreglo vacío con || [].*/
let movimientos = JSON.parse(localStorage.getItem("movimientos")) || [];

// Mostrar los datos apenas carga la página
actualizarUI();

//Evento para AGREGAR dinero (ahorro)
document.getElementById("btnAhorrar").addEventListener("click", function () {

    // Recuperar el monto seleccionado en el <select>
    const monto = parseInt(document.getElementById("montoAhorrar").value);

    // Agregar el movimiento al arreglo
    // tipo = "Ahorro" (positivo)
    movimientos.push({ tipo: "Ahorro", cantidad: monto });

    // Guardar el arreglo actualizado en localStorage
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    // Actualizar la pantalla para mostrar el nuevo total y movimiento
    actualizarUI();
});

//Evento para RETIRAR dinero
document.getElementById("btnRetirar").addEventListener("click", function () {

    // Tomar el valor del input
    const monto = parseInt(document.getElementById("montoRetiro").value);

    // Calcular el total actual sumando todas las cantidades
    // reduce() recorre el arreglo y va sumando movimientos
    const total = movimientos.reduce((sum, m) => sum + m.cantidad, 0);

    // Validar que la cantidad sea positiva
    if (monto <= 0) {
        alert("Ingresa una cantidad válida");
        return; // Detiene la función
    }

    // Validar que no retire más de lo que hay
    if (monto > total) {
        alert("No puedes retirar más de lo que tienes");
        return; // Detiene la función
    }

    // Agregamos un movimiento negativo (retiro)
    movimientos.push({ tipo: "Retiro", cantidad: -monto });

    // Guardamos el nuevo arreglo en localStorage
    localStorage.setItem("movimientos", JSON.stringify(movimientos));

    // Volvemos a dibujar la interfaz
    actualizarUI();
});

// Función para actualizar lo que se ve en pantalla
function actualizarUI() {

    // Sumar todos los movimientos para saber el total
    let total = 0;
    for (let i = 0; i < movimientos.length; i++) {
        total += movimientos[i].cantidad;
    }

    // Poner el total en el span con id "total"
    document.getElementById("total").textContent = total;

    // Contenedor donde se muestran los movimientos
    const lista = document.getElementById("movimientos");

    // Borrar lo que tenía la lista antes
    lista.innerHTML = "";

    // Mostrar cada movimiento uno por uno
    for (let i = 0; i < movimientos.length; i++) {

        // Crear un div para ese movimiento
        const div = document.createElement("div");
        div.className = "mov";
        div.textContent = movimientos[i].tipo + ": $" + movimientos[i].cantidad;

        // Agregar el div al contenedor
        lista.appendChild(div);
    }
}