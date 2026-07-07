

/*-------------scroll aos -----------------*/


AOS.init();



// --------------------------- music -------------------------------

document.addEventListener('DOMContentLoaded', function () {
  const playButton = document.getElementById('play');
  const pauseButton = document.getElementById('pause');
  const audio = document.querySelector('audio');
  const musicImg = document.querySelector('.music__img');

  // Ocultar el botón de pausa al inicio
  pauseButton.style.display = 'none';

  // Función para iniciar el spinner
  function startSpinner() {
    let rotation = 0;
    musicImg.style.transformOrigin = 'center center'; // Asegurar que el punto de origen esté centrado
    musicImg.dataset.rotating = 'true'; // Marcar que está girando

    // Función de animación
    function rotate() {
      if (musicImg.dataset.rotating !== 'true') return; // Salir si se detiene la rotación
      rotation += 2; // Ajustar velocidad de rotación (incremento de grados)
      musicImg.style.transform = `rotate(${rotation}deg)`; // Aplicar rotación
      requestAnimationFrame(rotate); // Siguiente frame de animación
    }

    // Iniciar la animación
    rotate();
  }

  // Función para detener el spinner
  function stopSpinner() {
    musicImg.dataset.rotating = 'false'; // Marcar que no está girando
  }

  playButton.addEventListener('click', function () {
    audio.play();
    playButton.style.display = 'none'; // Ocultar el botón de play
    pauseButton.style.display = 'inline-block'; // Mostrar el botón de pausa
    startSpinner(); // Iniciar el spinner cuando se inicie la música
  });

  pauseButton.addEventListener('click', function () {
    audio.pause();
    pauseButton.style.display = 'none'; // Ocultar el botón de pausa
    playButton.style.display = 'inline-block'; // Mostrar el botón de play
    stopSpinner(); // Detener el spinner cuando se pause la música
  });

  // Adelantar la canción
  document.getElementById('forward').addEventListener('click', function () {
    audio.currentTime += 10; // Adelantar 10 segundos (ajustable según necesidad)
  });

  // Rebobinar la canción
  document.getElementById('rewind').addEventListener('click', function () {
    audio.currentTime -= 10; // Rebobinar 10 segundos (ajustable según necesidad)
  });

});




// ---------------------- temporizador -------------------------
function updateTimer() {
  const targetDate = new Date("september 5, 2026 21:00:00").getTime();
  const currentDate = new Date().getTime();
  const timeRemaining = targetDate - currentDate;

  const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
  const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateTimer();
setInterval(updateTimer, 1000);

// --------------------------------fotos---------------------------------




document.addEventListener("DOMContentLoaded", function () {
  var swiper = new Swiper(".mySwiper", {
    effect: "cards",
    grabCursor: true,
  });

  // Inicializar Fancybox
  $(".fancybox").fancybox({
    buttons: [
      "zoom",
      "slideShow",
      "fullScreen",
      "thumbs",
      "close"
    ],
    loop: true,
    infobar: true,
    arrows: true,
    protect: true,
    animationEffect: "fade",
    transitionEffect: "slide",
    transitionDuration: 500,
    touch: {
      vertical: false,
    },
    autoFocus: false,
  });
});




// --------------------------- dresscode-------------------------


const showImageBtn = document.getElementById("showImage");
const lightbox = document.getElementById("lightbox");
const closeButton = document.getElementById("closeButton");

showImageBtn.addEventListener("click", function () {
  lightbox.style.display = "flex";
});

closeButton.addEventListener("click", function () {
  lightbox.style.display = "none";
});

const boton = document.getElementById('mostrarBoton');
const textoDesplegable = document.getElementById('textoDesplegable');

boton.addEventListener('click', () => {
  textoDesplegable.classList.toggle('oculto');
});


// --------------------------------gift---------------------------------

document.addEventListener('DOMContentLoaded', function () {
  const boton = document.getElementById('mostrarBoton');
  const textoDesplegable = document.getElementById('textoDesplegable');

  boton.addEventListener('click', function () {
    textoDesplegable.classList.toggle('mostrar');
  });
});


function copyText() {
  var aliasText = document.getElementById('alias').innerText; // Obtener el texto del alias
  var tempInput = document.createElement('input');
  tempInput.value = aliasText;
  document.body.appendChild(tempInput);
  tempInput.select();
  document.execCommand('copy');
  document.body.removeChild(tempInput);

  // Mostrar el mensaje de "¡Copiado!"
  var copyMessage = document.getElementById('copyMessage');
  copyMessage.style.display = 'block';
  setTimeout(function () {
    copyMessage.style.display = 'none';
  }, 1500); // Ocultar el mensaje después de 1.5 segundos
}



function copyCbuText() {
  const aliasText = document.getElementById('cbuAlias').textContent;
  const copyMessage = document.getElementById('copyCbuMessage');

  const textarea = document.createElement('textarea');
  textarea.value = aliasText;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand('copy');
  document.body.removeChild(textarea);

  copyMessage.style.display = 'block';
  setTimeout(() => {
    copyMessage.style.display = 'none';
  }, 2000);
}


// --------------------------- playlist --------------------------------

document.addEventListener('DOMContentLoaded', function () {
  // Definir los números de teléfono
  const phoneNumber1 = '542323271897'; // Número para el primer botón
  const phoneNumber2 = '543816591298'; // Número para el segundo botón

  // Función para enviar mensaje por WhatsApp
  function sendMessage(phoneNumber) {
    const name = document.getElementById('userName').value;
    const message = document.getElementById('whatsappMessage').value;

    if (name.trim() === '' || message.trim() === '') {
      alert('Por favor, completa ambos campos antes de enviar.');
      return;
    }

    const fullMessage = `*Nombre y Apellido:* ${name}\n\n*Tema recomendado:* ${message}`;
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(fullMessage)}`;

    // Abre la URL de WhatsApp en una nueva pestaña
    window.open(whatsappURL, '_blank');

    // Mostrar mensaje de confirmación
    alert('Mensaje enviado');

    // Limpiar los campos de entrada
    document.getElementById('userName').value = '';
    document.getElementById('whatsappMessage').value = '';

    // Volver al bloque de formulario
    document.querySelector('.playlist').scrollIntoView({ behavior: 'smooth' });
  }

  // Asignar eventos a los botones
  document.getElementById('botonplay1').addEventListener('click', function () {
    sendMessage(phoneNumber1);
  });

  document.getElementById('botonplay2').addEventListener('click', function () {
    sendMessage(phoneNumber2);
  });
});



// --------------------------------Invitados---------------------------------


// --------------------------------Invitados---------------------------------

// Función para normalizar el texto eliminando acentos
function eliminarAcentos(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Función para capitalizar la primera letra
function capitalizarPrimeraLetra(texto) {
  if (texto.length === 0) return texto;
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

// Función para buscar la mesa por nombre
function buscarMesa() {
  // Obtener el valor del nombre de la búsqueda, eliminar espacios y convertirlo a minúsculas y eliminar acentos
  var nombreBuscado = eliminarAcentos(document.getElementById("nombreBusqueda").value.trim().toLowerCase());

  // Validar si se ingresó un nombre
  if (nombreBuscado !== "") {
    // Simular una búsqueda (puedes ajustar esto según tu situación real)
    var mesaInfo = obtenerInformacionMesa(nombreBuscado);

    // Validar si se encontró la mesa
    if (mesaInfo !== null) {
      // Capitalizar la primera letra del nombre
      var nombreCapitalizado = capitalizarPrimeraLetra(mesaInfo.nombre);

      // Crear el texto a desplegar
      var texto = "¡Hola, " + nombreCapitalizado + "! " + mesaInfo.textoLibre;

      // Mostrar el texto en el div de resultado con transición suave
      var resultadoDiv = document.getElementById("resultado");
      resultadoDiv.innerText = texto;
      resultadoDiv.style.display = "block"; // Mostrar el div
      resultadoDiv.style.opacity = 1;

      // Limpiar el input de búsqueda
      document.getElementById("nombreBusqueda").value = "";
    } else {
      alert("Lo siento, no se encontró el nombre ingresado, prueba con mayúsculas o minúsculas");
    }
  } else {
    alert("Por favor, ingrese su nombre.");
  }
}

// Función de ejemplo para obtener la información de la mesa (puedes personalizar según tus necesidades)
function obtenerInformacionMesa(nombre) {
  // Simulamos una búsqueda, aquí deberías implementar la lógica real
  var invitados = [
    { nombre: "Estela Beatriz Gaspar", textoLibre: "Su invitación corresponde para 1 persona" },
    { nombre: "Andres Rene Yanos", textoLibre: "Su invitación corresponde para 1 persona" },
    { nombre: "Angelica Rosario Lasquera", textoLibre: "Su invitación corresponde para 1 persona" },
  ];

  for (var i = 0; i < invitados.length; i++) {
    // Convertir los nombres a minúsculas y eliminar acentos para la comparación
    if (eliminarAcentos(invitados[i].nombre.toLowerCase()) === nombre) {
      return invitados[i]; // Retornar el objeto completo para usar el nombre capitalizado
    }
  }

  return null; // Retornar null si no se encuentra el nombre
}




// --------------- confirmacion --------------------------------------


document.addEventListener('DOMContentLoaded', function () {
  // Definir los números de teléfono
  const recipientNumber1 = '542323271897';
  const recipientNumber2 = '541158957735';

  const cantidadSelect = document.getElementById('cantidadPersonas');
  const personasContainer = document.getElementById('personasContainer');

  // Generar campos para la primera persona por defecto
  generarCamposPersonas(1);

  // Cuando cambie la cantidad
  cantidadSelect.addEventListener('change', function () {
    generarCamposPersonas(parseInt(this.value, 10));
  });

  function generarCamposPersonas(cantidad) {
    personasContainer.innerHTML = '';
    for (let i = 1; i <= cantidad; i++) {
      const card = document.createElement('div');
      card.className = 'persona-card';
      card.innerHTML = `
        <h6>Persona ${i}</h6>
        <div class="persona-fields">
          <div class="field-group">
            <label for="nombre${i}">Nombre <span>*</span></label>
            <input type="text" id="nombre${i}" placeholder="Ingresa el nombre" required>
          </div>
          <div class="field-group">
            <label for="apellido${i}">Apellido <span>*</span></label>
            <input type="text" id="apellido${i}" placeholder="Ingresa el apellido" required>
          </div>
          <div class="field-group">
            <label for="alimentacion${i}">¿Algún requerimiento?</label>
            <select id="alimentacion${i}">
              <option value="ninguna">Ninguna</option>
              <option value="celíac@">Celíac@</option>
              <option value="vegetarian@">Vegetarian@</option>
              <option value="hipertensión">Hipertensión</option>
              <option value="diabétic@">Diabétic@</option>
            </select>
          </div>
        </div>
      `;
      personasContainer.appendChild(card);
    }
  }

  function obtenerDatosPersonas() {
    const cantidad = parseInt(cantidadSelect.value, 10);
    const lista = [];
    for (let i = 1; i <= cantidad; i++) {
      const nombre = document.getElementById(`nombre${i}`).value.trim();
      const apellido = document.getElementById(`apellido${i}`).value.trim();
      const alimentacion = document.getElementById(`alimentacion${i}`).value;
      if (!nombre || !apellido) {
        alert(`Por favor, completa nombre y apellido de la Persona ${i}`);
        return null;
      }
      lista.push({ nombre, apellido, alimentacion });
    }
    return lista;
  }

  function limpiarCamposPersonas() {
    cantidadSelect.value = '1';
    generarCamposPersonas(1);
  }

  function sendMessage(phoneNumber) {
    const datos = obtenerDatosPersonas();
    if (!datos) return;

    const p1 = datos[0];
    const restrP1 = p1.alimentacion || 'ninguna';

    let texto;
    if (datos.length > 1) {
      // Cuando hay más de una persona
      texto =
        `Hola quiero confirmar mi asistencia, mi nombre es *${p1.nombre} ${p1.apellido}*, mi restricción alimenticia es *${restrP1}* y voy con:\n\n`;
      // Listar acompañantes desde la persona 2
      for (let i = 1; i < datos.length; i++) {
        const p = datos[i];
        const restr = p.alimentacion || 'ninguna';
        texto += `*${p.nombre} ${p.apellido}*, restricción alimenticia: *${restr}*\n`;
      }
    } else {
      // Solo una persona
      texto =
        `Hola quiero confirmar mi asistencia, mi nombre es *${p1.nombre} ${p1.apellido}*, mi restricción alimenticia es *${restrP1}*`;
    }

    // Añadir mensaje opcional si existe
    const customMsg = document.getElementById('customMessage').value.trim();
    if (customMsg) {
      texto += `\n\n*Mensaje:*\n${customMsg}`;
    }

    // Abrir WhatsApp
    const link = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(texto)}`;
    window.open(link, '_blank');
    alert('Mensaje enviado');

    // Limpieza y redirección
    document.getElementById('customMessage').value = '';
    limpiarCamposPersonas();
    if (document.getElementById('correo')) {
      window.location.hash = 'correo';
    }
  }

  // Eventos de click
  document.getElementById('btnConfirmacion1')
    .addEventListener('click', () => sendMessage(recipientNumber1));
  document.getElementById('btnConfirmacion2')
    .addEventListener('click', () => sendMessage(recipientNumber2));
});






function descargarArchivo() {
  // Mostrar la alerta "Descargado" durante 1 segundo
  setTimeout(function () {
    alert('Descargado');
  }, 1000);
}