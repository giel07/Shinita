// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [
  { text: "Bella, me pone crazy cuando mueve las caderas", time: 17},
  { text: "Tu pide mas, no hay pedo, gasta en lo que quieras", time: 22 },
  { text: "Mami estas bien buena, tu estas que te quemas", time: 25 },
  { text: "Y yo que quiero quemarme mas", time: 29 },
  { text: "Nena, pegate mas que nadie graba no hay problema", time: 32 },
  { text: "Si este cabron supiera se arma balacera", time: 37 },
  { text: "Te doy mi quincena, si este wey te cena", time: 40 },
  { text: "Tu solo llama y te caigo, ma", time: 45 },
  { text: "Por ti me compre un Rolls-Royce", time: 45.5 },
  { text: "Por ti me compre un avion", time: 47 },
  { text: "Pa escaparnos a Japon", time: 50 },
  { text: "Escala a culichi por un lavadon", time: 52 },
  { text: "Chula, quéadate mi cartierzón", time: 53 },
  { text: "A ti se te ve mejor", time: 56 },
  { text: "Llegando a la habitación", time: 57 },
  { text: "Las luces en rojo pa hacer el amor", time: 60 },
  { text: "Bella, tú que andas buscando un vato que te resuelva", time: 77 },
  { text: "Y yo aquí, tan chulo, y te resuelvo lo que quieras", time: 82 },
  { text: "Y aunque tú las puedas, conmigo te quedas", time: 86 },
  { text: "Siempre bien loca pidiéndome más", time: 90 },
  { text: "Bella, rosé tomábamos fumando cerecita", time: 93 },
  { text: "Pegándole al porro te miras bien bonita", time: 97 },
  { text: "Eres mi gatita, mija, no te agüitas", time: 101 },
  { text: "Y hasta le compro casa a tus papás", time: 105 },
  { text: "Por ti me compré un Rolls-Royce", time: 107 },
  { text: "Por ti me compré un avión", time: 109 },
  { text: "Pa escaparnos a Japón", time: 110 },
  { text: "Escala a Culichi por un lavadón", time: 112 },
  { text: "Chula, quédate mi cartierzón", time: 113 },
  { text: "A ti se te ve mejor", time: 115 },
  { text: "Llegando a la habitación", time: 117},
  { text: "Las luces en rojo pa hacer el amor", time: 119 },
];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 5
  );

  if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    var fadeInDuration = 1.0; // Duración del efecto de aparición en segundos
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;
  } else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";
  }
}

setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);