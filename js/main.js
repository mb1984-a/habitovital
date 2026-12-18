const CLAVE_HABITOS = "habitovital-habitos";
const CLAVE_TEMA = "habitovital-tema";
const URL_FRASE = "https://dummyjson.com/quotes/random";

let habitos = cargarHabitos();

const form = document.getElementById("form-habito");
const inputNombre = document.getElementById("nombre");
const selectCategoria = document.getElementById("categoria");
const errorNombre = document.getElementById("error-nombre");
const errorCategoria = document.getElementById("error-categoria");
const lista = document.getElementById("lista-habitos");
const buscador = document.getElementById("buscador");
const sinResultados = document.getElementById("sin-resultados");
const textoProgreso = document.getElementById("texto-progreso");
const relleno = document.getElementById("relleno");
const btnColapsar = document.getElementById("btn-colapsar");
const cuerpoProgreso = document.getElementById("cuerpo-progreso");
const btnTema = document.getElementById("btn-tema");
const inputObjetivo = document.getElementById("objetivo");
const errorObjetivo = document.getElementById("error-objetivo");
const selectRecurrencia = document.getElementById("recurrencia");
const errorRecurrencia = document.getElementById("error-recurrencia");
const frase = document.getElementById("frase");

function cargarHabitos() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_HABITOS)) || [];
  } catch {
    return [];
  }
}

function guardarHabitos() {
  localStorage.setItem(CLAVE_HABITOS, JSON.stringify(habitos));
}

/* Validación en tiempo real */
function mostrarError(campo, span, mensaje) {
  span.textContent = mensaje;
  campo.setAttribute("aria-invalid", String(mensaje !== ""));
}

function validarCampos() {
  const errNombre = inputNombre.value.trim().length < 3 ? "Escribe al menos 3 caracteres." : "";
  const errCategoria = selectCategoria.value === "" ? "Selecciona una categoría." : "";
  mostrarError(inputNombre, errorNombre, errNombre);
  mostrarError(selectCategoria, errorCategoria, errCategoria);

  const objetivo = Number(inputObjetivo.value);
  const errObjetivo = (!Number.isInteger(objetivo) || objetivo < 1 || objetivo > 7)
    ? "Introduce un número de días entre 1 y 7."
    : "";
  mostrarError(inputObjetivo, errorObjetivo, errObjetivo);
  const errRecurrencia = selectRecurrencia.value === "" ? "Selecciona una recurrencia." : "";
mostrarError(selectRecurrencia, errorRecurrencia, errRecurrencia);


 return errNombre === "" && errCategoria === "" && errObjetivo === "" && errRecurrencia === "";
}

/* Renderizado de la lista, filtrada por el buscador */
function pintarLista() {
  const texto = buscador.value.trim().toLowerCase();
  const visibles = habitos.filter(h => h.nombre.toLowerCase().includes(texto));

  lista.innerHTML = "";
  visibles.forEach(h => {
    const li = document.createElement("li");
    li.className = "elemento" + (h.completado ? " completado" : "");

    const btnCheck = document.createElement("button");
    btnCheck.type = "button";
    btnCheck.className = "btn-check";
    btnCheck.dataset.id = h.id;
    btnCheck.dataset.accion = "completar";
    btnCheck.setAttribute("aria-label", (h.completado ? "Desmarcar " : "Marcar ") + h.nombre);
    btnCheck.textContent = h.completado ? "✓" : "";

    const info = document.createElement("span");
    info.className = "nombre-habito";
    info.textContent = `${h.nombre} (${h.categoria})`;

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.className = "btn-eliminar";
    btnEliminar.dataset.id = h.id;
    btnEliminar.dataset.accion = "eliminar";
    btnEliminar.setAttribute("aria-label", "Eliminar " + h.nombre);
    btnEliminar.textContent = "Eliminar";

    li.append(btnCheck, info, btnEliminar);
    lista.appendChild(li);
  });

  sinResultados.hidden = visibles.length > 0;
}

function pintarProgreso() {
  const total = habitos.length;
  const hechos = habitos.filter(h => h.completado).length;
  const porcentaje = total === 0 ? 0 : Math.round((hechos / total) * 100);
  textoProgreso.textContent = `${hechos} / ${total} completados`;
  relleno.style.width = porcentaje + "%";
}

function actualizar() {
  pintarLista();
  pintarProgreso();
}

/* Eventos */
form.addEventListener("submit", e => {
  e.preventDefault();
  if (!validarCampos()) return;

habitos.push({
  id: Date.now(),
  nombre: inputNombre.value.trim(),
  categoria: selectCategoria.value,
  recurrencia: selectRecurrencia.value,
  completado: false
});
  guardarHabitos();
  form.reset();
  validarCampos();
  actualizar();
});

inputNombre.addEventListener("input", validarCampos);
selectCategoria.addEventListener("change", validarCampos);
buscador.addEventListener("input", pintarLista);

lista.addEventListener("click", e => {
  const boton = e.target.closest("button");
  if (!boton) return;

  const id = Number(boton.dataset.id);
  if (boton.dataset.accion === "completar") {
    const habito = habitos.find(h => h.id === id);
    if (habito) habito.completado = !habito.completado;
  } else if (boton.dataset.accion === "eliminar") {
    habitos = habitos.filter(h => h.id !== id);
  }
  guardarHabitos();
  actualizar();
});

btnColapsar.addEventListener("click", () => {
  const estabaAbierto = !cuerpoProgreso.hidden;
  cuerpoProgreso.hidden = estabaAbierto;
  btnColapsar.setAttribute("aria-expanded", String(!estabaAbierto));
  btnColapsar.textContent = estabaAbierto ? "Mostrar" : "Ocultar";
});

function aplicarTema(oscuro) {
  document.documentElement.dataset.theme = oscuro ? "dark" : "light";
  btnTema.setAttribute("aria-pressed", String(oscuro));
  btnTema.textContent = oscuro ? "Modo claro" : "Modo oscuro";
  localStorage.setItem(CLAVE_TEMA, oscuro ? "dark" : "light");
}

btnTema.addEventListener("click", () => {
  aplicarTema(document.documentElement.dataset.theme !== "dark");
});

/* Indicador de sección activa en la navegación */
const enlacesNav = document.querySelectorAll(".enlace-nav");
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(entrada => {
    if (!entrada.isIntersecting) return;
    enlacesNav.forEach(a => {
      a.classList.toggle("activo", a.getAttribute("href") === "#" + entrada.target.id);
    });
  });
}, { rootMargin: "-50% 0px -50% 0px" });
["inicio", "habitos", "progreso"].forEach(id => observador.observe(document.getElementById(id)));

/* Consumo de API con async/await y try...catch */
async function cargarFrase() {
  frase.textContent = "Cargando frase...";
  try {
    const respuesta = await fetch(URL_FRASE);
    if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
    const datos = await respuesta.json();
    frase.textContent = `"${datos.quote}" — ${datos.author}`;
  } catch (error) {
    console.error(error);
    frase.textContent = "No se pudo cargar la frase. Comprueba tu conexión e inténtalo de nuevo.";
  }
}

/* Inicio */
aplicarTema(localStorage.getItem(CLAVE_TEMA) === "dark");
actualizar();
cargarFrase();
