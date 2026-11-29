const peliculas = [
  {
    titulo: "Inception",
    anio: 2010,
    genero: "Ciencia Ficción",
    calificacion: 8.8,
    sinopsis: "Un ladrón que roba secretos mediante sueños recibe el encargo de implantar una idea."
  },
  {
    titulo: "Interstellar",
    anio: 2014,
    genero: "Ciencia Ficción",
    calificacion: 8.7,
    sinopsis: "Un grupo de exploradores viaja a través de un agujero de gusano en busca de un nuevo hogar."
  },
  {
    titulo: "El Padrino",
    anio: 1972,
    genero: "Drama",
    calificacion: 9.2,
    sinopsis: "El patriarca de una familia de la mafia cede el control de su imperio clandestino a su hijo menor."
  },
  {
    titulo: "Parasite",
    anio: 2019,
    genero: "Suspenso",
    calificacion: 8.5,
    sinopsis: "Una familia de bajos recursos se infiltra poco a poco en el hogar de una familia adinerada."
  },
  {
    titulo: "Toy Story",
    anio: 1995,
    genero: "Animación",
    calificacion: 8.3,
    sinopsis: "Los juguetes de un niño cobran vida cuando nadie los ve y enfrentan la llegada de un nuevo rival."
  },
  {
    titulo: "Gladiador",
    anio: 2000,
    genero: "Acción",
    calificacion: 8.5,
    sinopsis: "Un general romano traicionado es reducido a la esclavitud y lucha como gladiador para vengarse."
  }
];

const contenedor = document.getElementById("contenedor-peliculas");
const inputBuscador = document.getElementById("buscador");
const btnLimpiar = document.getElementById("btn-limpiar");
const selectGenero = document.getElementById("filtro-genero");
const contador = document.getElementById("contador-resultados");
const checkSoloFavoritos = document.getElementById("solo-favoritos");
const inputCalificacion = document.getElementById("calificacion-minima");
const valorCalificacion = document.getElementById("valor-calificacion");

// HU-04: favoritos guardados en localStorage (por título)
const CLAVE_FAVORITOS = "peliculasFavoritas";

function cargarFavoritos() {
  try {
    return new Set(JSON.parse(localStorage.getItem(CLAVE_FAVORITOS)) || []);
  } catch (e) {
    return new Set();
  }
}

function guardarFavoritos() {
  try {
    localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify([...favoritos]));
  } catch (e) {
    // Si el almacenamiento no está disponible, se mantiene solo en memoria
  }
}

const favoritos = cargarFavoritos();

function mostrarPeliculas(lista) {
  contenedor.innerHTML = "";
  contador.textContent = `${lista.length} película(s) encontrada(s)`;

  if (lista.length === 0) {
    contenedor.innerHTML = `
      <div class="sin-resultados">
        No se encontraron películas con ese criterio.
      </div>
    `;
    return;
  }

  lista.forEach(peli => {
    const div = document.createElement("div");
    const esFavorita = favoritos.has(peli.titulo);
    div.className = "tarjeta" + (esFavorita ? " favorita" : "");
    div.dataset.titulo = peli.titulo;
    div.innerHTML = `
      <button type="button" class="btn-favorito" data-titulo="${peli.titulo}"
        aria-pressed="${esFavorita}"
        aria-label="${esFavorita ? "Quitar de favoritos" : "Marcar como favorita"}">
        ${esFavorita ? "★" : "☆"}
      </button>
      <h3>${peli.titulo}</h3>
      <p><strong>Año:</strong> ${peli.anio}</p>
      <p><strong>Género:</strong> ${peli.genero}</p>
      <p><strong>Calificación:</strong> ${peli.calificacion}/10</p>
      <p>${peli.sinopsis}</p>
    `;
    contenedor.appendChild(div);
  });
}

function aplicarFiltros() {
  const texto = inputBuscador.value.trim().toLowerCase();
  const generoSeleccionado = selectGenero.value;

  const filtradas = peliculas.filter(peli => {
    const coincideTitulo = peli.titulo.toLowerCase().includes(texto);
    const coincideGenero =
      generoSeleccionado === "Todos" || peli.genero === generoSeleccionado;
    const coincideFavorito =
      !checkSoloFavoritos.checked || favoritos.has(peli.titulo);
    const coincideCalificacion =
      peli.calificacion >= Number(inputCalificacion.value);
    return coincideTitulo && coincideGenero && coincideFavorito && coincideCalificacion;
  });

    const ordenadas = ordenarLista(filtradas);
    mostrarPeliculas(ordenadas);
}

inputBuscador.addEventListener("input", aplicarFiltros);
selectGenero.addEventListener("change", aplicarFiltros);
checkSoloFavoritos.addEventListener("change", aplicarFiltros);
inputCalificacion.addEventListener("input", () => {
  valorCalificacion.textContent = inputCalificacion.value;
  aplicarFiltros();
});

contenedor.addEventListener("click", (e) => {
  const boton = e.target.closest(".btn-favorito");
  if (!boton) {
    // HU-05: clic en la tarjeta abre el detalle
    const tarjeta = e.target.closest(".tarjeta");
    if (tarjeta) abrirDetalle(tarjeta.dataset.titulo);
    return;
  }
  const titulo = boton.dataset.titulo;
  if (favoritos.has(titulo)) {
    favoritos.delete(titulo);
  } else {
    favoritos.add(titulo);
  }
  guardarFavoritos();
  aplicarFiltros();
});

btnLimpiar.addEventListener("click", () => {
  inputBuscador.value = "";
  selectGenero.value = "Todos";
  checkSoloFavoritos.checked = false;
  inputCalificacion.value = "0";
  valorCalificacion.textContent = "0";
  if (selectOrdenar) {
    selectOrdenar.value = "defecto";
  }
  aplicarFiltros();
  inputBuscador.focus();
});

mostrarPeliculas(peliculas);

const selectOrdenar = document.getElementById("ordenar-peliculas");

function ordenarLista(lista) {
  const copia = [...lista];
  const criterio = selectOrdenar ? selectOrdenar.value : "defecto";

  if (criterio === "anio-desc") {
    return copia.sort((a, b) => b.anio - a.anio);
  }
  if (criterio === "anio-asc") {
    return copia.sort((a, b) => a.anio - b.anio);
  }
  if (criterio === "calificacion-desc") {
    return copia.sort((a, b) => (b.calificacion ?? 0) - (a.calificacion ?? 0));
  }

  return copia;
}

if (selectOrdenar) {
  selectOrdenar.addEventListener("change", () => {
    // Llama aquí a la misma función que actualiza tu catálogo (por ejemplo, aplicarFiltros())
    if (typeof aplicarFiltros === "function") {
      aplicarFiltros();
    } else {
      mostrarPeliculas(ordenarLista(peliculas));
    }
  });
}

if (selectOrdenar) {
  selectOrdenar.value = "defecto";
}

// HU-05: ventana de detalle de la película
const modal = document.getElementById("modal-detalle");
const btnCerrarModal = document.getElementById("modal-cerrar");

function abrirDetalle(titulo) {
  const peli = peliculas.find(p => p.titulo === titulo);
  if (!peli) return;
  document.getElementById("modal-titulo").textContent = peli.titulo;
  document.getElementById("modal-anio").textContent = peli.anio;
  document.getElementById("modal-genero").textContent = peli.genero;
  document.getElementById("modal-calificacion").textContent = `${peli.calificacion}/10`;
  document.getElementById("modal-sinopsis").textContent = peli.sinopsis;
  modal.hidden = false;
  btnCerrarModal.focus();
}

function cerrarDetalle() {
  modal.hidden = true;
}

btnCerrarModal.addEventListener("click", cerrarDetalle);
modal.addEventListener("click", (e) => {
  if (e.target === modal) cerrarDetalle();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) cerrarDetalle();
});
