// =======================
// NAVEGAÇÃO ENTRE TELAS
// =======================

const menu = document.getElementById("menu");
const jogoVelha = document.getElementById("jogoVelha");
const jogoForca = document.getElementById("jogoForca");

function abrirJogoVelha() {
    menu.classList.add("oculto");
    jogoVelha.classList.remove("oculto");
}

const categoriaForca =
document.getElementById("categoriaForca");

function abrirForca() {

    menu.classList.add("oculto");

    categoriaForca.classList.remove("oculto");
}

function voltarCategorias(){

    jogoForca.classList.add("oculto");

    categoriaForca.classList.remove("oculto");
}

function iniciarForca(categoria){

    categoriaAtual = categoria;

    categoriaForca.classList.add("oculto");

    jogoForca.classList.remove("oculto");

    novaPalavra();
}

function voltarMenu() {

    jogoVelha.classList.add("oculto");

    jogoForca.classList.add("oculto");

    categoriaForca.classList.add("oculto");

    menu.classList.remove("oculto");
}

// =======================
// JOGO DA VELHA
// =======================

const casas = document.querySelectorAll(".casa");

let jogadorAtual = "X";
let jogoAtivo = true;

let placarX = 0;
let placarO = 0;

let tabuleiro = [
    "", "", "",
    "", "", "",
    "", "", ""
];

casas.forEach(casa => {
    casa.addEventListener("click", jogar);
});

function jogar(event) {

    const casa = event.target;

    const indice = casa.dataset.index;

    if (!jogoAtivo) {
        return;
    }

    if (tabuleiro[indice] !== "") {
        return;
    }

    tabuleiro[indice] = jogadorAtual;

    casa.textContent = jogadorAtual;

    if (verificarVencedor()) {

        alert("Jogador " + jogadorAtual + " venceu!");

        if (jogadorAtual === "X") {

            placarX++;

            document.getElementById("placarX").textContent =
                placarX;

        } else {

            placarO++;

            document.getElementById("placarO").textContent =
                placarO;
        }

        jogoAtivo = false;

        return;
    }

    if (verificarEmpate()) {

        alert("Empate!");

        jogoAtivo = false;

        return;
    }

    trocarJogador();
}

function trocarJogador() {

    if (jogadorAtual === "X") {
        jogadorAtual = "O";
    } else {
        jogadorAtual = "X";
    }

    document.getElementById("vez").textContent =
        "Vez do " + jogadorAtual;
}

function verificarVencedor() {

    const combinacoes = [
        [0,1,2],
        [3,4,5],
        [6,7,8],

        [0,3,6],
        [1,4,7],
        [2,5,8],

        [0,4,8],
        [2,4,6]
    ];

    for (let combinacao of combinacoes) {

        const a = combinacao[0];
        const b = combinacao[1];
        const c = combinacao[2];

        if (
            tabuleiro[a] &&
            tabuleiro[a] === tabuleiro[b] &&
            tabuleiro[a] === tabuleiro[c]
        ) {
            return true;
        }
    }

    return false;
}

function verificarEmpate() {

    for (let posicao of tabuleiro) {

        if (posicao === "") {
            return false;
        }
    }

    return true;
}

function reiniciar() {

    tabuleiro = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    jogadorAtual = "X";
    jogoAtivo = true;

    document.getElementById("vez").textContent =
        "Vez do X";

    casas.forEach(casa => {
        casa.textContent = "";
    });
}

// =======================
// JOGO DA FORCA
// =======================

const palavras = {

    animais: [
        { palavra: "CAPIVARA", dificuldade: "Fácil" },
        { palavra: "ARARA", dificuldade: "Fácil" },
        { palavra: "TAMANDUA", dificuldade: "Médio" },
        { palavra: "JACARE", dificuldade: "Médio" },
        { palavra: "JAGUATIRICA", dificuldade: "Difícil" }
    ],

    frutas: [
        { palavra: "MANGA", dificuldade: "Fácil" },
        { palavra: "GOIABA", dificuldade: "Fácil" },
        { palavra: "PEQUI", dificuldade: "Médio" },
        { palavra: "JATOBA", dificuldade: "Médio" },
        { palavra: "GRAVIOLA", dificuldade: "Difícil" }
    ],

    vegetais: [
        { palavra: "ALFACE", dificuldade: "Fácil" },
        { palavra: "TOMATE", dificuldade: "Fácil" },
        { palavra: "ABOBORA", dificuldade: "Médio" },
        { palavra: "MAXIXE", dificuldade: "Médio" },
        { palavra: "BERINJELA", dificuldade: "Difícil" }
    ]
};

let categoriaAtual = "";
let palavraSecreta = "";
let palavraOculta = [];
let letrasUsadas = [];
let tentativas = 6;

function novaPalavra(){

    letrasUsadas = [];
    tentativas = 6;

    const lista = palavras[categoriaAtual];

    const sorteada =
        lista[Math.floor(Math.random() * lista.length)];

    palavraSecreta = sorteada.palavra;

    document.getElementById("dificuldade").textContent =
        "Dificuldade: " + sorteada.dificuldade;

   document.getElementById("categoriaAtual").textContent =
    "Categoria: " +
    categoriaAtual.charAt(0).toUpperCase() +
    categoriaAtual.slice(1);
    
    palavraOculta = [];

    for(let letra of palavraSecreta){
        palavraOculta.push("_");
    }

    atualizarTela();
}

function atualizarTela(){

    document.getElementById("palavra").textContent =
        palavraOculta.join(" ");

    document.getElementById("tentativas").textContent =
        "Tentativas restantes: " + tentativas;

    document.getElementById("letrasUsadas").textContent =
        "Letras usadas: " + letrasUsadas.join(", ");
}

function chutarLetra(){

    const input =
        document.getElementById("letra");

    const letra =
        input.value.toUpperCase();

    input.value = "";

    if(letra === ""){
        return;
    }

    if(letrasUsadas.includes(letra)){
        alert("Você já utilizou essa letra!");
        return;
    }

    letrasUsadas.push(letra);

    let acertou = false;

    for(let i = 0; i < palavraSecreta.length; i++){

        if(palavraSecreta[i] === letra){

            palavraOculta[i] = letra;

            acertou = true;
        }
    }

    if(!acertou){
        tentativas--;
    }

    atualizarTela();

    verificarForca();
}

function verificarForca(){

    if(!palavraOculta.includes("_")){

        alert("Parabéns! Você venceu!");

        return;
    }

    if(tentativas <= 0){

        alert(
            "Você perdeu! A palavra era: "
            + palavraSecreta
        );

        return;
    }
}

