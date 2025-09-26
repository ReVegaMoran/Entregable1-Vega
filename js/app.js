/* Simulador IPER – Entregable 1 */

const CLASIFICACIONES = {
  TOLERABLE: "Tolerable",
  MODERADO: "Moderado",
  IMPORTANTE: "Importante",
  INTOLERABLE: "Intolerable"
};

const registros = [];

// Entrada validada
function pedirEnteroPermitido(mensaje, permitidos) {
  let valor;
  while (true) {
    const entrada = prompt(mensaje);
    if (entrada === null) {
      alert("Operación cancelada.");
      return null;
    }
    valor = parseInt(entrada, 10);
    if (!Number.isNaN(valor) && permitidos.includes(valor)) return valor;
    alert(`Valor inválido. Opciones: ${permitidos.join(", ")}.`);
  }
}

// Cálculo de MR y clasificación
function calcularRiesgo(consecuencia, probabilidad) {
  const mr = consecuencia * probabilidad;
  let clasificacion;
  if (mr <= 2) clasificacion = CLASIFICACIONES.TOLERABLE;
  else if (mr === 4) clasificacion = CLASIFICACIONES.MODERADO;
  else if (mr === 8) clasificacion = CLASIFICACIONES.IMPORTANTE;
  else clasificacion = CLASIFICACIONES.INTOLERABLE;
  return { mr, clasificacion };
}

// Captura de datos
function crearRegistro() {
  const actividad = prompt("Actividad o tarea:");
  if (actividad === null) return null;

  const peligro = prompt("Peligro:");
  if (peligro === null) return null;

  const riesgo = prompt("Riesgo:");
  if (riesgo === null) return null;

  const consecuencia = pedirEnteroPermitido("Consecuencia (1/2/4):", [1, 2, 4]);
  if (consecuencia === null) return null;

  const probabilidad = pedirEnteroPermitido("Probabilidad (1/2/4):", [1, 2, 4]);
  if (probabilidad === null) return null;

  const { mr, clasificacion } = calcularRiesgo(consecuencia, probabilidad);

  alert(
    "Resumen:\n" +
    `Actividad: ${actividad}\n` +
    `Peligro: ${peligro}\n` +
    `Riesgo: ${riesgo}\n` +
    `Consecuencia: ${consecuencia}\n` +
    `Probabilidad: ${probabilidad}\n` +
    `MR: ${mr}\n` +
    `Clasificación: ${clasificacion}`
  );

  return { actividad, peligro, riesgo, consecuencia, probabilidad, mr, clasificacion };
}

// Resumen en consola
function mostrarResumen() {
  if (registros.length === 0) {
    console.warn("No hay registros.");
    return;
  }
  console.group("Resumen IPER");
  console.table(registros);

  const conteo = registros.reduce((acc, r) => {
    acc[r.clasificacion] = (acc[r.clasificacion] || 0) + 1;
    return acc;
  }, {});
  console.log("Conteo por clasificación:", conteo);

  const promedioMR = (registros.reduce((s, r) => s + r.mr, 0) / registros.length).toFixed(2);
  console.log("MR promedio:", promedioMR);

  const top = [...registros].sort((a, b) => b.mr - a.mr).slice(0, 3);
  console.log("Top 3 MR:", top);
  console.groupEnd();
}

// Arranque del simulador
function ejecutarSimulador() {
  alert("Simulador IPER (Consola). Se solicitarán algunos datos.");
  do {
    const reg = crearRegistro();
    if (reg) registros.push(reg);
  } while (confirm("¿Agregar otro registro?"));

  alert(`Registros: ${registros.length}. Revisa la consola para el resumen.`);
  mostrarResumen();
}

ejecutarSimulador();