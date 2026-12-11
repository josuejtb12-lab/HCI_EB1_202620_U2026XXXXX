// Navegación entre las tres interfaces de los segmentos
const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.segment-view');
const statusBanner = document.getElementById('status-banner');

function showStatus(message) {
  statusBanner.textContent = message;
  statusBanner.classList.remove('hidden');
}

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetId = btn.getAttribute('data-target');

    navButtons.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    views.forEach((view) => {
      view.classList.toggle('hidden', view.id !== targetId);
    });

    statusBanner.classList.add('hidden');
  });
});

// Pantalla 1: Simulación de entrada multimodal por voz y explicabilidad IA
document.getElementById('btn-voice').addEventListener('click', () => {
  const input = document.getElementById('voice-search');
  input.value = 'Prácticas de desarrollo web';
  showStatus('Entrada de voz reconocida: "Prácticas de desarrollo web". Puedes editar el texto antes de buscar.');
});

document.getElementById('toggle-ai-why').addEventListener('click', () => {
  document.getElementById('ai-explanation').classList.toggle('hidden');
});

function dismissAiCard() {
  document.getElementById('ai-course-card').classList.add('hidden');
  showStatus('Sugerencia descartada. La IA no volverá a mostrar esta recomendación.');
}

// Pantalla 2: Prevención de errores ante requisito excluyente (Human-in-the-loop)
function confirmWarningPostulation() {
  showStatus('Advertencia: Esta oferta exige Inglés C1 certificado. Te recomendamos actualizar tu perfil antes de continuar.');
}

// Pantalla 3: Glosario contextual y control de privacidad
document.getElementById('btn-glossary').addEventListener('click', () => {
  document.getElementById('glossary-meaning').classList.toggle('hidden');
});

document.getElementById('privacy-form').addEventListener('submit', (e) => {
  e.preventDefault();
  showStatus('Preferencias de privacidad guardadas: tus documentos sensibles permanecen ocultos hasta tu autorización.');
});
