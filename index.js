

const random = Math.floor(Math.random() * 10);

const quotes = ["No se trata de dónde estés, sino a dónde quieres llegar.",
    "Solamente tú puedes hacer que ocurra.", "Es tu propio proceso, pero rendirte no es una opción.",
    "Si tropiezas hazlo parte del camino.", "Hazlo ahora, te lo agradecerás después.",
    "Se agradecido con las pequeñas cosas, las grandes y todas las que vengan.",
    "Respira, solamente es un mal día, no una mala vida.",
    "Quizás no todos los días sean buenos, pero siempre hay algo bueno en cada día.",
    "Todo logro empieza con la decisión de intentarlo.",
    "Mantente fuerte, nunca te rindas, cree en ti mismo.",];

const RandomQuote = () => {
    const randomQuote = (quotes[random]);
    console.log(randomQuote);
    document.getElementById('quote').innerHTML = randomQuote;
}

RandomQuote();