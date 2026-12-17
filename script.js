document.addEventListener('DOMContentLoaded', () => {
  const formTest = document.getElementById('form-test');
  const resultadoDiv = document.getElementById('resultado-reclamo');
  const simboloDios = document.getElementById('simbolo-dios');
  const tituloDios = document.getElementById('titulo-dios');
  const descripcionDios = document.getElementById('descripcion-dios');

  const datosDioses = {
    poseidon: {
      simbolo: '🔱',
      titulo: '¡Has sido reclamado/a por Poseidón!',
      descripcion: 'Un tridente verde mar brilla sobre tu cabeza. Eres hijo/a del Señor de los Mares, Cabaña 3. El océano te da fuerzas y tu lealtad es tu mayor poder.'
    },
    atenea: {
      simbolo: '🦉',
      titulo: '¡Has sido reclamado/a por Atenea!',
      descripcion: 'Una lechuza plateada aparece sobre ti. Perteneces a la Cabaña 6. Tu mente estratégica y tu sabiduría siempre encuentran una salida en cualquier misión.'
    },
    apolo: {
      simbolo: '☀️',
      titulo: '¡Has sido reclamado/a por Apolo!',
      descripcion: 'Una lira dorada resplandece sobre tu cabeza. Bienvenido/a a la Cabaña 7. Tienes el don de la luz, la música, la arquería y la sanación.'
    },
    ares: {
      simbolo: '🐗',
      titulo: '¡Has sido reclamado/a por Ares!',
      descripcion: 'La lanza y el jabalí de guerra brillan sobre ti. Eres parte de la Cabaña 5. Posees un espíritu indomable y una destreza natural para el combate.'
    },
    hades: {
      simbolo: '💀',
      titulo: '¡Has sido reclamado/a por Hades!',
      descripcion: 'Un yelmo de oscuridad aparece sobre tu cabeza. Perteneces a la Cabaña 13. Dominas el viaje sombra, los muertos te obedecen y posees el poder del Inframundo.'
    },
    afrodita: {
      simbolo: '🕊️',
      titulo: '¡Has sido reclamado/a por Afrodita!',
      descripcion: 'Una paloma blanca rodeada de un brillo rosado aparece sobre tu cabeza. Perteneces a la Cabaña 10. Posees el don de la embrujahabla, el encanto y una gran sensibilidad hacia los demás.'
    },
    dionisio: {
      simbolo: '🍇',
      titulo: '¡Has sido reclamado/a por Dionisio!',
      descripcion: 'Un racimo de uvas púrpura y vides brillan sobre tu cabeza. Perteneces a la Cabaña 12. Tienes el poder sobre las plantas, el teatro y el espíritu festivo del campamento.'
    }
  };

  formTest.addEventListener('submit', (e) => {
    e.preventDefault();

    const respuestas = [
      document.getElementById('p1').value,
      document.getElementById('p2').value,
      document.getElementById('p3').value
    ];

    // Contar puntos por cada dios
    const conteo = {};
    let diosGanador = respuestas[0];
    let maxPuntos = 0;

    for (const dios of respuestas) {
      conteo[dios] = (conteo[dios] || 0) + 1;
      if (conteo[dios] > maxPuntos) {
        maxPuntos = conteo[dios];
        diosGanador = dios;
      }
    }

    // Mostrar resultado en el DOM
    const info = datosDioses[diosGanador];
    simboloDios.textContent = info.simbolo;
    tituloDios.textContent = info.titulo;
    descripcionDios.textContent = info.descripcion;

    resultadoDiv.classList.remove('oculto');
    resultadoDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});