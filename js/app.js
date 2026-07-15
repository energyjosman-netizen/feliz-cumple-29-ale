const restaurantes = {
  pareja: [
    {
      nombre: "Maiña",
      detalle: "(Espadas)",
      descripcion: "Nuestra vieja confiable."
    },
    {
      nombre: "Roma Norte",
      detalle: "",
      descripcion: "Descubrir un lugar nuevo."
    },
    {
      nombre: "Olive",
      detalle: "",
      descripcion: "Una noche tranquila."
    }
  ],

  familia: [
    {
      nombre: "Boston's",
      detalle: "",
      descripcion: "Pizza para compartir."
    },
    {
      nombre: "WonKi",
      detalle: "",
      descripcion: "Hamburguesas y diversión."
    },
    {
      nombre: "Rodizio",
      detalle: "",
      descripcion: "Un buffet para conocer."
    }
  ]
};

const telefono = "525513388234";

const music = document.getElementById("bgMusic");
const startBtn = document.getElementById("startExperience");
const contenedor = document.getElementById("restaurant-options");

if (startBtn && music) {
  startBtn.addEventListener("click", async () => {
    try {
      music.volume = 0.18;
      await music.play();

      startBtn.style.transform = "scale(.9)";
      startBtn.style.opacity = "0";

      setTimeout(() => {
        startBtn.remove();
      }, 400);
    } catch (error) {
      console.error("No fue posible iniciar la música:", error);
    }
  });
}

const playMemory = document.getElementById("playMemory");

if (playMemory) {
  playMemory.addEventListener("click", async () => {
    const box = document.getElementById("memoryVideo");
    const video = document.getElementById("memoryMovie");

    if (!box || !video) return;

    playMemory.style.display = "none";
    box.classList.add("show");

    video.muted = true;
    video.controls = true;

    try {
      await video.play();
    } catch (error) {
      console.error("No fue posible reproducir el video:", error);
    }
  });
}

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const modo = btn.dataset.mode;

    document
      .querySelectorAll(".mode-btn")
      .forEach((button) => button.classList.remove("active"));

    btn.classList.add("active");

    if (!contenedor) return;

    if (modo === "personalizado") {
      contenedor.innerHTML = `
        <div class="custom-choice-card">
          <h3>Tu elección</h3>

          <p>
            Puede ser una cena, un café, una película,
            una caminata o cualquier plan.
          </p>

          <textarea
            id="ideaPersonal"
            placeholder="Escribe aquí el plan que más te gustaría..."
            maxlength="300"
          ></textarea>

          <button id="enviarIdea" class="music-btn" type="button">
            Enviar mi idea ✨
          </button>

          <p id="ideaMessage" class="choice-message"></p>
        </div>
      `;

      const enviarIdea = document.getElementById("enviarIdea");
      const ideaPersonal = document.getElementById("ideaPersonal");
      const ideaMessage = document.getElementById("ideaMessage");

      enviarIdea.addEventListener("click", () => {
        const idea = ideaPersonal.value.trim();

        if (!idea) {
          ideaMessage.textContent = "Escribe primero tu idea.";
          ideaPersonal.focus();
          return;
        }

        const mensaje = `Hola 😊

Mi elección fue:

✨ Tú decides

Me gustaría:

${idea}`;

        window.open(
          `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
          "_blank"
        );
      });

      return;
    }

    const opciones = restaurantes[modo];

    if (!opciones) return;

    let html = `<div class="restaurant-list">`;

    opciones.forEach((restaurante) => {
      html += `
        <button
          class="restaurant-btn"
          type="button"
          data-restaurante="${restaurante.nombre}"
        >
          <strong>
            ${restaurante.nombre}
            ${restaurante.detalle}
          </strong>

          <span>${restaurante.descripcion}</span>
        </button>
      `;
    });

    html += `</div>`;
    contenedor.innerHTML = html;

    document.querySelectorAll(".restaurant-btn").forEach((opcion) => {
      opcion.addEventListener("click", () => {
        const restaurante = opcion.dataset.restaurante;

        const tipoCelebracion =
          modo === "pareja"
            ? "Solo tú y yo"
            : "Con Gabriel y Mariana";

        const mensaje = `Hola 😊

Ya tomé una decisión.

Me gustaría celebrar mi cumpleaños:

${tipoCelebracion}

Restaurante:

${restaurante}`;

        window.open(
          `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
          "_blank"
        );
      });
    });
  });
});

const ticketPassword = document.getElementById("ticketPassword");
const unlockTicket = document.getElementById("unlockTicket");
const ticketReveal = document.getElementById("ticketReveal");
const passwordMessage = document.getElementById("passwordMessage");

const claveBoletos = "28112022";

if (
  ticketPassword &&
  unlockTicket &&
  ticketReveal &&
  passwordMessage
) {
  const desbloquearBoletos = () => {
    const valor = ticketPassword.value.trim();

    if (valor === claveBoletos) {
      passwordMessage.textContent = "Sorpresa desbloqueada.";
      passwordMessage.classList.remove("error");

      ticketReveal.classList.add("show");
      unlockTicket.style.display = "none";
      ticketPassword.style.display = "none";
    } else {
      passwordMessage.textContent = "Casi... inténtalo otra vez.";
      passwordMessage.classList.add("error");
      ticketPassword.focus();
    }
  };

  unlockTicket.addEventListener("click", desbloquearBoletos);

  ticketPassword.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      desbloquearBoletos();
    }
  });
}
const aleSongButton = document.getElementById("aleSongButton");
const aleSong = document.getElementById("aleSong");

if (aleSongButton && aleSong) {
  aleSongButton.addEventListener("click", async () => {
    if (aleSong.paused) {
      if (music && !music.paused) {
        music.pause();
      }

      aleSong.volume = 0.35;

      try {
        await aleSong.play();
        aleSongButton.textContent = "Pausar canción";
      } catch (error) {
        console.error("No fue posible reproducir la canción:", error);
      }
    } else {
      aleSong.pause();
      aleSongButton.textContent = "♫ Escuchar tu canción";

      if (music) {
        try {
          await music.play();
        } catch (error) {
          console.error("No fue posible reanudar la música:", error);
        }
      }
    }
  });

  aleSong.addEventListener("ended", async () => {
    aleSongButton.textContent = "♫ Escuchar tu canción";

    if (music) {
      try {
        await music.play();
      } catch (error) {
        console.error("No fue posible reanudar la música:", error);
      }
    }
  });
}