

//============================================
// GUARDAR TAREAS
//============================================

function guardarTareas() {

    let lista = document.getElementById("listaTareas");

    localStorage.setItem(
        "tareas",
        lista.innerHTML
    );
}

//============================================
//AGREGAR TAREA
//============================================

function AgregarTarea() {

    let input = document.getElementById("tareaInput");

    let lista = document.getElementById("listaTareas");

    let fecha = document.getElementById("fechaInput").value;

    let prioridad = document.getElementById("prioridadInput").value;

    let texto = input.value;

    //VALIDACIÓN

    if (texto === "") {

        alert("Escribe una tarea");

        return;
    }

    //CREAR LI

    let li = document.createElement("li");

    //PRIORIDAD

    if (prioridad === "Alta") {
        li.classList.add("alta");
    }  else if (prioridad === "Media") {
        li.classList.add("media");
    } else {
        li.classList.add("baja");
    }

    //CONTENIDO

    let contenido = document.createElement("span");

    contenido.innerHTML =
    "<strong>" + texto + "</strong><br>" +
    "🗓️" + (fecha || "Sin fecha") + "<br>" +
    "🔥" + prioridad;

    //COMPLETAR TAREA

    contenido.onclick = function() {

        li.classList.toggle("completada");

        guardarTareas();
    }

    //BOTÓN EDITAR

    let botonEditar = document.createElement("button");

    botonEditar.textContent = "✏️Editar";

    botonEditar.onclick = function (event) {

        event.stopPropagation();

        let nuevoTexto = prompt(
            "Editar tarea:",
            texto
        );

        if (nuevoTexto !== null && nuevoTexto !== "") {

            texto = nuevoTexto;

            contenido.innerHTML =
            "<strong>" + texto + "</strong><br>" +
            "🗓️ " + (fecha || "Sin fecha") + "<br>" +
            "🔥 " + prioridad;

            guardarTareas();
        }
    };


    //BOTÓN ELIMINAR

    let botonEliminar = document.createElement("button");

    botonEliminar.textContent = "✖️Eliminar";

    botonEliminar.onclick = function (event) {

        event.stopPropagation();

        li.remove();

        guardarTareas();
    };

    //AGREGAR ELEMENTOS

    li.appendChild(contenido);

    li.appendChild(botonEditar);

    li.appendChild(botonEliminar);

    lista.appendChild(li);

    guardarTareas();

    //LIMPIAR INPUTS

    input.value = "";

    document.getElementById("fechaInput").value = "";
}

//============================================
//FILTROS
//============================================

function filtrarTareas(tipo) {

    let tareas = document.querySelectorAll("li");

    tareas.forEach(tarea => {

        if (tipo === "todas") {

            tarea.style.display = "flex";
        }

        else if (tipo === "completadas") {

            if (tarea.classList.contains("completada")) {

                tarea.style.display = "flex";

            } else {

                tarea.style.display = "none";
            }
        }

        else if (tipo === "pendientes") {

            if (!tarea.classList.contains("completada")) {

                tarea.style.display = "flex";

            } else {

                tarea.style.display = "none";
            }
        }
    });
}

//============================================
//MODO OSCURO
//============================================

const modoOscuroBtn = document.getElementById("modoOscuroBtn");

modoOscuroBtn.onclick = function() {

    document.body.classList.toggle("modo-oscuro");
};