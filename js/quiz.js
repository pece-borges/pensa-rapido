async function carregarPerguntas() {
    const resposta = await fetch("../data/questions.json");
    const perguntas = await resposta.json();

    const pergunta = perguntas[0];
    const paragrafo = document.querySelector("#quiz p");
    paragrafo.textContent = pergunta.enunciado;

    const caixa = document.querySelector("#alternativas");

    for (const alternativa of pergunta.alternativas) {
        const botao = document.createElement("button");
        botao.addEventListener("click", () => {
            const feedback = document.querySelector("#feedback");
            if (alternativa.correta) {
    feedback.textContent = `Resposta correta! ${alternativa.explicacao}`;
} else {
    feedback.textContent = `Resposta incorreta. ${alternativa.explicacao}`;
}
        });
        botao.textContent = `${alternativa.id}) ${alternativa.texto}`;
        caixa.appendChild(botao);
    }
}

carregarPerguntas();