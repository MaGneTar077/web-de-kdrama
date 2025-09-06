const btn = document.getElementById('surpriseBtn');
const text = document.getElementById('surpriseText');

const surprises = [
    "💖 ¡Hoy mira Snowdrop y suspira por la historia de amor!",
    "🌟 Belleza Verdadera te enseñará a amarte a ti misma.",
    "🎬 21-25: ¡disfruta la juventud y la amistad!",
    "💌 Amor Oculto: a veces el amor aparece donde menos lo esperas."
];

btn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * surprises.length);
    text.textContent = surprises[randomIndex];
});
