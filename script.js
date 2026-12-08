// PERSONALIZACIÓN:
// Si más adelante querés agregar el número de WhatsApp, escribilo con código de país
// y sin espacios ni signos. Ejemplo de formato: 549XXXXXXXXXX
const WHATSAPP_NUMBER = "5493704617051";

const openButton = document.getElementById("openButton");
const envelope = document.getElementById("envelope");
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const againButton = document.getElementById("againButton");
const whatsappButton = document.getElementById("whatsappButton");

function openInvitation() {
  envelope.classList.add("open");
  openButton.disabled = true;
  openButton.textContent = "Preparando tu invitación…";

  window.setTimeout(() => {
    intro.classList.add("hidden");
    invitation.classList.remove("hidden");
    invitation.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 1350);
}

openButton.addEventListener("click", openInvitation);
envelope.addEventListener("click", openInvitation);

againButton.addEventListener("click", () => {
  invitation.classList.add("hidden");
  intro.classList.remove("hidden");
  envelope.classList.remove("open");
  openButton.disabled = false;
  openButton.innerHTML = 'Abrir mi invitación <span aria-hidden="true">♡</span>';
  window.scrollTo({ top: 0, behavior: "smooth" });
});

whatsappButton.addEventListener("click", () => {
  const message = "¡Hola! Gracias por la invitación para compartir la celebración del Día de la Virgen de Caacupé cuenta con Nuestra Asistencia. 💙🙏" ;
  if (!WHATSAPP_NUMBER) {
    alert("Para activar este botón, abrí script.js y completá WHATSAPP_NUMBER con tu número de WhatsApp (con código de país, sin espacios).");
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

// Pequeños destellos decorativos de fondo.
const sparkleLayer = document.querySelector(".sparkles");
for (let i = 0; i < 34; i++) {
  const dot = document.createElement("i");
  dot.style.left = `${Math.random() * 100}%`;
  dot.style.top = `${Math.random() * 100}%`;
  dot.style.animationDelay = `${Math.random() * 3}s`;
  dot.style.animationDuration = `${2 + Math.random() * 3}s`;
  sparkleLayer.appendChild(dot);
}
