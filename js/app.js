// la IA y el microfono son simulados

// muestra un mensaje
function mostrarMensaje(id, texto, esError) {
  let msg = document.getElementById(id);
  msg.textContent = texto;
  msg.style.display = "block";
  if (esError) {
    msg.classList.add("error");
  } else {
    msg.classList.remove("error");
  }
}

// boton A+
function textoGrande() {
  document.body.classList.toggle("grande");
}

// pantalla de estudiantes

function aceptarCurso() {
  mostrarMensaje("msgCurso", "Listo, el curso se agregó a tu ruta.");
  document.getElementById("btnDeshacer").style.display = "inline";
}

function deshacerCurso() {
  mostrarMensaje("msgCurso", "Se quitó el curso de tu ruta.");
  document.getElementById("btnDeshacer").style.display = "none";
}

function rechazarCurso() {
  mostrarMensaje("msgCurso", "Ok, no te volveremos a sugerir este curso.");
}

function verTermino() {
  let t = document.getElementById("termino");
  if (t.style.display === "none") {
    t.style.display = "block";
  } else {
    t.style.display = "none";
  }
}

function verificarRequisitos() {
  let checks = document.querySelectorAll(".req");
  let faltan = 0;
  for (let i = 0; i < checks.length; i++) {
    if (!checks[i].checked) {
      faltan++;
    }
  }
  if (faltan === 0) {
    mostrarMensaje("msgRequisitos", "¡Cumples todos los requisitos! Ya puedes postular.");
  } else {
    mostrarMensaje("msgRequisitos", "Te faltan " + faltan + " requisito(s). Revísalos antes de postular.", true);
  }
}

function guardarFecha() {
  let lista = document.getElementById("listaFechas");
  let item = document.createElement("li");
  item.textContent = "Practicante de Analítica de Datos - cierra el 18 dic.";
  lista.appendChild(item);
  mostrarMensaje("msgFecha", "Guardado. Te avisaremos 3 días antes.");
}

// pantalla de profesionales

let ofertas = [
  { nombre: "Jefe de Proyectos de Minería", empresa: "Minera Andina", modalidad: "Híbrido", sueldo: 11500, ciudad: "Lima", beneficios: "EPS y bono", compatible: 92, porque: "Coincide con tus 8 años en proyectos y prefieres híbrido." },
  { nombre: "Project Manager TI", empresa: "Banco del Sur", modalidad: "Remoto", sueldo: 9800, ciudad: "Lima", beneficios: "EPS y seguro", compatible: 84, porque: "Tienes certificación PMP y has liderado equipos." },
  { nombre: "Coordinador de Operaciones", empresa: "Logística Perú", modalidad: "Presencial", sueldo: 7500, ciudad: "Callao", beneficios: "Movilidad", compatible: 71, porque: "Tienes experiencia en operaciones, pero es presencial." }
];

let paraComparar = [];

function mostrarOfertas(lista) {
  let contenedor = document.getElementById("ofertas");
  if (!contenedor) return;
  contenedor.innerHTML = "";

  if (lista.length === 0) {
    contenedor.innerHTML = "<p>No hay ofertas con esos filtros.</p>";
    return;
  }

  for (let i = 0; i < lista.length; i++) {
    let o = lista[i];
    let indice = ofertas.indexOf(o);
    contenedor.innerHTML +=
      '<div class="oferta" id="oferta' + indice + '">' +
        '<h4>' + o.nombre + ' <span class="verde">' + o.compatible + '% compatible</span></h4>' +
        '<p class="detalle">' + o.empresa + ' · ' + o.ciudad + ' · ' + o.modalidad + ' · S/ ' + o.sueldo + '</p>' +
        '<p class="porque">¿Por qué te la recomendamos? ' + o.porque + '</p>' +
        '<button class="boton" onclick="postular(' + indice + ', this)">Postular</button> ' +
        '<label style="display:inline"><input type="checkbox" onchange="comparar(' + indice + ', this)"> Comparar</label> ' +
        '<button class="boton-secundario" onclick="ocultar(' + indice + ')">No me interesa</button>' +
      '</div>';
  }
}

function filtrar() {
  let modalidad = document.getElementById("modalidad").value;
  let sueldo = Number(document.getElementById("sueldo").value);
  let resultado = ofertas.filter(function (o) {
    return (modalidad === "todas" || o.modalidad === modalidad) && o.sueldo >= sueldo;
  });
  mostrarOfertas(resultado);
  mostrarMensaje("msgOfertas", "Se encontraron " + resultado.length + " ofertas.");
}

function ocultar(i) {
  document.getElementById("oferta" + i).style.display = "none";
  mostrarMensaje("msgOfertas", "Ocultamos esa oferta. Usaremos esto para mejorar tus recomendaciones.");
}

function postular(i, boton) {
  let o = ofertas[i];
  let ok = confirm("¿Seguro que quieres postular a " + o.nombre + "?");
  if (!ok) return;

  boton.textContent = "Postulación enviada";
  boton.disabled = true;

  let codigo = "CE-" + Math.floor(Math.random() * 90000 + 10000);
  document.getElementById("misPostulaciones").innerHTML +=
    '<div class="oferta"><h4>' + o.nombre + '</h4>' +
    '<p class="detalle">Código: ' + codigo + '</p>' +
    '<div class="pasos"><span class="actual">Enviada</span><span>Revisada</span><span>Entrevista</span><span>Resultado</span></div></div>';

  mostrarMensaje("msgOfertas", "Tu postulación se envió bien. Código: " + codigo + ". No necesitas enviarla otra vez.");
}

function comparar(i, check) {
  if (check.checked) {
    paraComparar.push(ofertas[i]);
  } else {
    paraComparar = paraComparar.filter(function (o) { return o !== ofertas[i]; });
  }

  let tabla = document.getElementById("tablaComparar");
  if (paraComparar.length < 2) {
    tabla.style.display = "none";
    document.getElementById("textoComparar").style.display = "block";
    return;
  }

  tabla.style.display = "table";
  document.getElementById("textoComparar").style.display = "none";

  let titulos = "<th>Dato</th>";
  for (let o of paraComparar) {
    titulos += "<th>" + o.nombre + "</th>";
  }
  document.getElementById("filaTitulos").innerHTML = titulos;

  let filas = [["Sueldo", "sueldo"], ["Modalidad", "modalidad"], ["Ciudad", "ciudad"], ["Beneficios", "beneficios"], ["Compatibilidad %", "compatible"]];
  let cuerpo = "";
  for (let f of filas) {
    cuerpo += "<tr><td><b>" + f[0] + "</b></td>";
    for (let o of paraComparar) {
      cuerpo += "<td>" + o[f[1]] + "</td>";
    }
    cuerpo += "</tr>";
  }
  document.getElementById("cuerpoTabla").innerHTML = cuerpo;
}

mostrarOfertas(ofertas);

// pantalla de cambio de sector

function hablar() {
  document.getElementById("estadoMic").textContent = "Escuchando...";
  setTimeout(function () {
    document.getElementById("experiencia").value = "Trabajé 10 años como cajero de banco y atendía clientes";
    document.getElementById("estadoMic").textContent = "Listo. Revisa si el texto está bien.";
  }, 1500);
}

function buscarSectores() {
  let texto = document.getElementById("experiencia").value;
  if (texto.length < 10) {
    mostrarMensaje("msgSectores", "Cuéntanos un poco más de tu experiencia.", true);
    return;
  }
  document.getElementById("sectores").innerHTML =
    '<div class="oferta"><h4>Seguros y banca <span class="verde">85% de tus habilidades sirven</span></h4>' +
    '<p class="porque">Ya tienes: atención al cliente y manejo de caja. Te falta: técnicas de venta.</p></div>' +
    '<div class="oferta"><h4>Atención al cliente en tiendas <span class="verde">78%</span></h4>' +
    '<p class="porque">Ya tienes: atención al cliente. Te falta: manejo de inventario.</p></div>';
  mostrarMensaje("msgSectores", "Estas son sugerencias. Tú decides cuál te interesa.");
}

let paso = 1;

function mostrarPaso() {
  for (let n = 1; n <= 3; n++) {
    document.getElementById("paso" + n).style.display = (n === paso) ? "block" : "none";
    document.getElementById("p" + n).className = (n === paso) ? "actual" : "";
  }
  document.getElementById("btnSiguiente").textContent = (paso === 3) ? "Enviar" : "Siguiente";

  if (paso === 3) {
    document.getElementById("resumen").innerHTML =
      "Nombre: " + document.getElementById("nombre").value + "<br>" +
      "Correo: " + document.getElementById("correo").value;
  }
}

function siguiente() {
  if (paso === 1) {
    let correo = document.getElementById("correo").value;
    let partes = correo.split("@");
    if (partes.length !== 2 || !partes[1].includes(".")) {
      mostrarMensaje("msgPostular", "El correo no es válido. Ejemplo: jorge@gmail.com", true);
      return;
    }
  }
  if (paso < 3) {
    paso++;
    mostrarPaso();
    mostrarMensaje("msgPostular", "Paso " + paso + " de 3. Tus datos se guardaron.");
  } else {
    mostrarMensaje("msgPostular", "¡Postulación enviada! Te avisaremos por correo.");
  }
}

function atras() {
  if (paso > 1) {
    paso--;
    mostrarPaso();
  }
}

function cambioPrivacidad() {
  mostrarMensaje("msgPrivacidad", "Se guardaron tus cambios de privacidad.");
}
