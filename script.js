const celulas = document.querySelectorAll(".celula")
const statusTexto = document.getElementById("status")

let jogadorAtual = "X";
let jogoAtivo = true;
let estado = ["","","","","","","","",""];

const combinacoesVitoria = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

celulas.forEach(celula => {
    celula.addEventListener("click",clicarCelula);
});

function clicarCelula() {
    const index = this.dataset.index;

    if (estado[index] !== "" || !jogoAtivo) return;

    estado[index] = jogadorAtual;
    this.textContent = jogadorAtual;

    verificarResultado();
}

function verificarResultado() {
    let venceu = false;

    for (let combinacao of combinacoesVitoria) {
        const [a, b, c] = combinacao;

        if (estado[a] && estado[a] === estado[b] && estado[a] === estado[c]) {
            venceu = true;
            break
        }
    }

    if (venceu) {
    statusTexto.textContent = `Jogador ${jogadorAtual} venceu!`;
    jogoAtivo = false;
    return;
    }

    if (!estado.includes("")) {
    statusTexto.textContent = "Deu Empate!";
    jogoAtivo = false;
    return;
    }

    jogadorAtual = jogadorAtual === "X" ? "O" : "X";
    statusTexto.textContent = `Vez do jogador ${jogadorAtual}`;
}    

    function reiniciar() {
        estado = ["","","","","","","","",""];
        jogoAtivo = true;
        jogadorAtual = "X";
        statusTexto.textContent = "";

        celulas.forEach(celula => celula.textContent = "");
    }