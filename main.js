const formulario = document.getElementById("miFormulario");
const lista = document.getElementById("lista");
const btnAgregar = document.getElementById("agregar");
const errores = document.getElementById("errores");
const resumen = document.getElementById("resumen");

btnAgregar.addEventListener("click", () => {
    const nuevo = document.createElement("li");
    nuevo.textContent = "Elemento " + (lista.children.length + 1) + " ";

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "X";

    btnEliminar.addEventListener("click", () => {
        nuevo.style.opacity = "0";
        setTimeout(() => {
            nuevo.remove();
        }, 500);
    });

    nuevo.appendChild(btnEliminar);

    nuevo.addEventListener("mouseover", () => {
        nuevo.style.background = "lightgray";
    });

    nuevo.addEventListener("mouseout", () => {
        nuevo.style.background = "white";
    });

    lista.appendChild(nuevo);

    setTimeout(() => {
        nuevo.classList.add("mostrar");
    }, 10);
});

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    errores.innerHTML = "";

    const nombre = document.getElementById("nombre").value;
    const correo = document.getElementById("correo").value;
    const mensaje = document.getElementById("mensaje").value;

    let hayError = false;

    if (nombre === "") {
        errores.innerHTML += "<p class='error'>Nombre obligatorio</p>";
        hayError = true;
    }

    if (!correo.includes("@")) {
        errores.innerHTML += "<p class='error'>Correo invalido</p>";
        hayError = true;
    }

    if (mensaje.length < 5) {
        errores.innerHTML += "<p class='error'>Mensaje muy corto</p>";
        hayError = true;
    }

    if (!hayError) {
        resumen.innerHTML = `
            <h3>Datos enviados:</h3>
            <p>${nombre}</p>
            <p>${correo}</p>
            <p>${mensaje}</p>
        `;
    }
});

document.getElementById("nombre").addEventListener("focus", () => {
    document.getElementById("nombre").style.background = "#e0f7fa";
});

document.getElementById("nombre").addEventListener("blur", () => {
    document.getElementById("nombre").style.background = "white";
});