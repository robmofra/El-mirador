document.getElementById("res-form").addEventListener("submit", function(e) {
    e.preventDefault();

    // Obtener datos
    const nombre = document.getElementById("nombre").value;
    const tipo = document.getElementById("tipo").value;
    const entrada = document.getElementById("entrada").value;
    const salida = document.getElementById("salida").value;

    // Validación
    if (nombre.trim() === "" || !entrada || !salida) {
        alert("Por favor completa todos los campos");
        return;
    }

    // Validar fechas (salida no puede ser antes que entrada)
    if (salida <= entrada) {
        alert("La fecha de salida debe ser posterior a la de entrada");
        return;
    }

    // Mensaje de confirmación
    alert(`✅ Reserva confirmada

Nombre: ${nombre}
Habitación: ${tipo}
Entrada: ${entrada}
Salida: ${salida}`);

    // Limpiar formulario
    this.reset();
});