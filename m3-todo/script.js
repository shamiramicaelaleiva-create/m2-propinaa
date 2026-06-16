let tareas = [];

const input = document.getElementById("tareaInput");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");
const btnAgregar = document.getElementById("agregarBtn");

// Render principal
function render() {
  lista.innerHTML = "";

  for (let i = 0; i < tareas.length; i++) {
    const t = tareas[i];

    const li = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = t.texto;

    if (t.completada) {
      texto.style.textDecoration = "line-through";
    }

    // Toggle completar
    texto.addEventListener("click", () => {
      t.completada = !t.completada;
      render();
    });

    // Botón borrar
    const btnBorrar = document.createElement("button");
    btnBorrar.textContent = "Borrar";

    btnBorrar.addEventListener("click", () => {
      tareas = tareas.filter((_, index) => index !== i);
      render();
    });

    const actions = document.createElement("div");
    actions.classList.add("actions");
    actions.appendChild(btnBorrar);

    li.appendChild(texto);
    li.appendChild(actions);

    lista.appendChild(li);
  }

  actualizarContador();
}

// Agregar tarea
btnAgregar.addEventListener("click", () => {
  const texto = input.value.trim();

  if (texto === "") return;

  tareas.push({
    texto,
    completada: false
  });

  input.value = "";
  render();
});

// Contador
function actualizarContador() {
  const completadas = tareas.filter(t => t.completada).length;
  contador.textContent = `Completadas: ${completadas} / ${tareas.length}`;
}

render();