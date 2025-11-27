// ----------------------
// Mobile nav toggle
// ----------------------
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle?.addEventListener('click', () => {
  const list = nav.querySelector('.nav-list');
  const isOpen = list.style.display === 'flex' || list.style.display === '';
  list.style.display = isOpen ? 'none' : 'flex';
});

// ----------------------
// Slider básico de testimonios
// ----------------------
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let current = 0;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle('active', i === index));
}
function nextSlide() {
  current = (current + 1) % slides.length;
  showSlide(current);
}
function prevSlide() {
  current = (current - 1 + slides.length) % slides.length;
  showSlide(current);
}
nextBtn?.addEventListener('click', nextSlide);
prevBtn?.addEventListener('click', prevSlide);
setInterval(nextSlide, 7000); // auto-rotación cada 7s

// ----------------------
// APIs dinámicas (OpenWeatherMap)
// ----------------------
const apiKey = "cae42ef5fc22b9004b6b5eff176d9a04"; // tu clave

async function cargarClima(ciudad, elementoId) {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&lang=es&appid=${apiKey}`;
    const resp = await fetch(url);
    const data = await resp.json();

    const box = document.getElementById(elementoId);
    if (data.main && data.weather) {
      const temp = data.main.temp;
      const desc = data.weather[0].description;
      box.textContent = `🌤 ${temp}°C · ${desc}`;
    } else {
      box.textContent = "No se pudo obtener el clima.";
    }
  } catch (err) {
    document.getElementById(elementoId).textContent = "Error al cargar clima.";
  }
}

// Llamadas para cada ciudad
cargarClima("Ibiza", "climaIbiza");
cargarClima("Buenos Aires", "climaBA");
cargarClima("New York", "climaNY");

// Vuelos (mock por ahora)
const vuelosBox = document.getElementById('vuelos');
if (vuelosBox) {
  setTimeout(() => {
    vuelosBox.innerHTML = `
      <ul>
        <li>✈️ Madrid → Ibiza · 18:30</li>
        <li>✈️ Barcelona → Ibiza · 19:15</li>
        <li>✈️ Roma → Ibiza · 20:00</li>
      </ul>
    `;
  }, 2000);
}

// ----------------------
// Validación visual del formulario de reservas
// ----------------------
const form = document.getElementById('reserveForm');
const successMsg = document.getElementById('successMsg');

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const nombre = data.get('nombre')?.toString().trim();
  const email = data.get('email')?.toString().trim();
  const checkin = data.get('checkin');
  const checkout = data.get('checkout');
  const personas = data.get('personas');
  const tipo = data.get('tipo');

  // Errores
  const errorNombre = document.getElementById('errorNombre');
  const errorEmail = document.getElementById('errorEmail');
  const errorCheckin = document.getElementById('errorCheckin');
  const errorCheckout = document.getElementById('errorCheckout');
  const errorPersonas = document.getElementById('errorPersonas');
  const errorTipo = document.getElementById('errorTipo');

  let valido = true;

  // Validación nombre
  if (!nombre) {
    errorNombre.textContent = "El nombre es obligatorio.";
    valido = false;
  } else {
    errorNombre.textContent = "";
  }

  // Validación email
  const emailRegex = /^[^@]+@[^@]+\.[a-zA-Z]{2,}$/;
  if (!email) {
    errorEmail.textContent = "El correo es obligatorio.";
    valido = false;
  } else if (!emailRegex.test(email)) {
    errorEmail.textContent = "Formato de correo inválido.";
    valido = false;
  } else {
    errorEmail.textContent = "";
  }

  // Validación fechas
  if (!checkin) {
    errorCheckin.textContent = "Seleccioná fecha de check-in.";
    valido = false;
  } else {
    errorCheckin.textContent = "";
  }
  if (!checkout) {
    errorCheckout.textContent = "Seleccioná fecha de check-out.";
    valido = false;
  } else {
    errorCheckout.textContent = "";
  }

  // Validación personas
  if (!personas || personas < 1) {
    errorPersonas.textContent = "Ingresá cantidad de personas.";
    valido = false;
  } else {
    errorPersonas.textContent = "";
  }

  // Validación tipo de habitación
  if (!tipo) {
    errorTipo.textContent = "Seleccioná un tipo de habitación.";
    valido = false;
  } else {
    errorTipo.textContent = "";
  }

  // Resultado
  if (valido) {
    successMsg.textContent = "Formulario enviado correctamente. Te contactaremos a la brevedad.";
    form.reset();
  } else {
    successMsg.textContent = "";
  }
});

// ----------------------
// Newsletter (mock)
// ----------------------
const newsletterForm = document.getElementById('newsletterForm');
const newsletterMsg = document.getElementById('newsletterMsg');

newsletterForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = new FormData(newsletterForm).get('newsletterEmail')?.toString().trim();
  if (!email) {
    newsletterMsg.textContent = 'Ingresá un email válido.';
    return;
  }
  newsletterMsg.textContent = '¡Gracias por suscribirte!';
  newsletterForm.reset();
});
