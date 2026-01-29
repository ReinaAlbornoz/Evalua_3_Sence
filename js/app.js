// OBJETO GLOBAL
const paciente = {
    nombre: "",
    apellido: "",
    peso: 0,
    estatura: 0,
    calcularImc: function () {
        if (this.estatura <= 0) return 0;
        return (this.peso / Math.pow(this.estatura, 2)).toFixed(1);
    },
    estadoPaciente: function () {
        const imc = parseFloat(this.calcularImc());
        if (imc === 0) return "---";
        if (imc < 18.5) return "Bajo peso";
        if (imc < 25) return "Peso normal";
        if (imc < 30) return "Sobrepeso";
        return "Obesidad";
    }
};

// Funciones de gestión de LocalStorage
const obtener = () => JSON.parse(localStorage.getItem("pacientes")) || [];
const guardar = (data) => localStorage.setItem("pacientes", JSON.stringify(data));

// Función para renderizar la tabla
const datosTabla = () => {
    const tabla = document.getElementById('tabla-pacientes');
    tabla.innerHTML = "";
    const pacientesRegistrados = obtener();
    console.log("Tabla actualizada. Total de pacientes en LocalStorage:", pacientesRegistrados.length); 

    pacientesRegistrados.forEach((p, index) => {
        // Reestablecer el prototipo para que los objetos recuperados tengan los métodos
        Object.setPrototypeOf(p, paciente);
        tabla.innerHTML += `
            <tr>
                <td>${p.nombre} ${p.apellido}</td>
                <td>${p.peso}</td>
                <td>${p.estatura}</td>
                <td>${p.calcularImc()}</td>
                <td>${p.estadoPaciente()}</td>
                <td><button class="btn btn-sm btn-danger" onclick="eliminarPaciente(${index})">Eliminar</button></td>
            </tr>`;
    });
};

// Event Listener para el botón principal
document.getElementById('btn-paciente').addEventListener('click', () => {
    const nuevo = Object.create(paciente);
    nuevo.nombre = document.getElementById('nombre').value.trim();
    nuevo.apellido = document.getElementById('apellido').value.trim();
    nuevo.peso = parseFloat(document.getElementById('peso').value);
    nuevo.estatura = parseFloat(document.getElementById('estatura').value);

    if (nuevo.nombre && nuevo.apellido && nuevo.peso > 0 && nuevo.estatura > 0) {
        const imc = nuevo.calcularImc();
        
        console.log("Intentando guardar nuevo paciente:", nuevo); 
        console.log(`IMC calculado para ${nuevo.nombre}: ${imc}`);

        document.getElementById('resultado').textContent = `${nuevo.nombre} | IMC: ${imc} - ${nuevo.estadoPaciente()}`;
        document.getElementById('alert').className = 'alert alert-success mt-4'; 

        const lista = obtener();
        lista.push(nuevo);
        guardar(lista);
        datosTabla();
        document.getElementById('btn-limpiar').click(); // Limpiar formulario
    } else {
        console.error("Error: Faltan datos válidos para registrar al paciente.");
        document.getElementById('resultado').textContent = "Error: Por favor, complete todos los campos con valores válidos (mayores a 0).";
        document.getElementById('alert').className = 'alert alert-danger mt-4';
    }
});

// Función para eliminar un paciente específico
const eliminarPaciente = (index) => {
    if (confirm("¿Deseas eliminar este paciente?")) {
        const lista = obtener();
        lista.splice(index, 1);
        guardar(lista);
        datosTabla();
        console.log(`Paciente en índice ${index} eliminado.`);
    }
};

// Función global para borrar todo el historial
const limpiarStorage = () => {
    if(confirm("¿Borrar todo el historial de pacientes guardado localmente?")) {
        localStorage.removeItem('pacientes');
        datosTabla();
        document.getElementById('resultado').textContent = "Esperando datos...";
        document.getElementById('alert').className = 'alert alert-info mt-4';
        console.warn("Todo el historial de pacientes ha sido borrado del LocalStorage.");
    }
};

// Event Listener para el botón Limpiar Formulario
document.getElementById('btn-limpiar').addEventListener('click', () => {
    document.querySelectorAll('.form-control').forEach(i => i.value = (i.type === 'number' ? 0 : ''));
    document.getElementById('resultado').textContent = "Formulario limpiado. Esperando datos...";
    document.getElementById('alert').className = 'alert alert-info mt-4';
});

// Carga inicial al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    datosTabla();
    console.log("Aplicación cargada correctamente.");
});
