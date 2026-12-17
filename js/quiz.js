
async function carregarPerguntas() {
    const resposta = await fetch("../data/questions.json");
    const perguntas = await resposta.json();
    console.log(perguntas);
}

carregarPerguntas();