// INTERAÇÃO DO BUQUÊ

const flowerButtons = document.querySelectorAll(".flower");
const messageWindow = document.getElementById("flower-message");
const messageText = document.getElementById("message-text");
const closeMessage = document.getElementById("close-message");

// MOSTRAR MENSAGEM
flowerButtons.forEach((flower) => {
  flower.addEventListener("click", () => {
    messageText.textContent = flower.dataset.message;
    messageWindow.hidden = false;
  });
});

// FECHAR PELO X
closeMessage.addEventListener("click", () => {
  messageWindow.hidden = true;
});

// FECHAR CLICANDO FORA DO CARTÃO
messageWindow.addEventListener("click", (event) => {
  if (event.target === messageWindow) {
    messageWindow.hidden = true;
  }
});

// FECHAR COM A TECLA ESC
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    messageWindow.hidden = true;
  }
});

/* =================================
   ABRIR E FECHAR O LIVRO
================================= */

const book = document.getElementById("book-container");
const bookCover = document.getElementById("book-cover");
const closeBook = document.getElementById("close-book");

// ABRIR PELA CAPA
bookCover.addEventListener("click", () => {
  book.classList.add("is-open");
});

// FECHAR PELO BOTÃO
closeBook.addEventListener("click", (event) => {
  event.stopPropagation();
  book.classList.remove("is-open");
});


/* =================================
   CONTEÚDO DAS PÁGINAS
================================= */

const pages = [
  {
    title: "textinho :P",
    text: "Oi meu amor, espero que esteja gostando dos meus presentes de Natal para você. Te conhecer foi a melhor coisa que eu poderia ter feito na minha vida. Eu te amo tanto, te admiro de todas as formas, não admiro apenas sua beleza, admiro seu jeitinho único, admiro seu lado besta que me faz rir, admiro sua força, admiro seu lado fofo também e nem adianta negar, você sabe que você é muito fofa, principalmente quando o assunto é sobre gatos, crianças e também quando é sobre sua mãe."
  },
  {
    title: "❤️❤️❤️❤️❤️❤️",
    text: "Eu admiro absolutamente tudo em você e amo você completamente. Mesmo se tiver alguma coisinha que você não goste tanto em si mesma, eu amarei ainda mais essa parte para que você comece a gostar também. Você é o amor da minha vida, minha mulher, minha esposa"
  },
  {
    title: "❤️❤️❤️",
    text: " Sempre me esforçarei para te fazer ser a mulher mais feliz do mundo. Quero que você sempre se sinta extremamente amada e feliz. Eu já me sinto extremamente amado e feliz. Sou muito grato por ter você na minha vida e sempre oro por nós. Esse é o nosso primeiro Natal juntos, o primeiro de muitos. Espero que goste desse pequeno presente, feliz Natal, meu amor💗💗"
  },
  {
    title: "❤️❤️❤️",
    text: "mua mua mua"
  }
];

// Página inicial
let currentPage = 0;

// Impede duas viradas simultâneas
let isTurning = false;


/* =================================
   ELEMENTOS DO LIVRO
================================= */

const leftTitle = document.getElementById("left-page-title");
const leftText = document.getElementById("left-page-text");

const rightTitle = document.getElementById("right-page-title");
const rightText = document.getElementById("right-page-text");

const turnFrontTitle = document.getElementById("turn-front-title");
const turnFrontText = document.getElementById("turn-front-text");

const turnBackTitle = document.getElementById("turn-back-title");
const turnBackText = document.getElementById("turn-back-text");

const pageTurn = document.getElementById("page-turn");

const previousPage = document.getElementById("previous-page");
const nextPage = document.getElementById("next-page");


/* =================================
   MOSTRAR AS DUAS PÁGINAS
================================= */

function showSpread() {
  leftTitle.textContent = pages[currentPage].title;
  leftText.textContent = pages[currentPage].text;

  rightTitle.textContent = pages[currentPage + 1].title;
  rightText.textContent = pages[currentPage + 1].text;

  // Desativar botões quando não houver páginas
  previousPage.disabled = currentPage === 0;

  nextPage.disabled =
    currentPage + 2 >= pages.length;
}


/* =================================
   VIRAR AS PÁGINAS
================================= */

function turnPage(direction) {
  if (isTurning) {
    return;
  }

  const nextIndex = currentPage + direction * 2;

  // Impedir passar do início ou do fim
  if (
    nextIndex < 0 ||
    nextIndex + 1 >= pages.length
  ) {
    return;
  }

  isTurning = true;

  if (direction === 1) {

    // Frente da folha: página atual da direita
    turnFrontTitle.textContent =
      pages[currentPage + 1].title;

    turnFrontText.textContent =
      pages[currentPage + 1].text;

    // Verso da folha: próxima página da esquerda
    turnBackTitle.textContent =
      pages[currentPage + 2].title;

    turnBackText.textContent =
      pages[currentPage + 2].text;

    pageTurn.classList.add("turn-next");

  } else {

    // Frente da folha: página atual da esquerda
    turnFrontTitle.textContent =
      pages[currentPage].title;

    turnFrontText.textContent =
      pages[currentPage].text;

    // Verso da folha: página anterior da direita
    turnBackTitle.textContent =
      pages[currentPage - 1].title;

    turnBackText.textContent =
      pages[currentPage - 1].text;

    pageTurn.classList.add("turn-previous");
  }

  // Esperar a animação terminar
  setTimeout(() => {

    currentPage = nextIndex;

    showSpread();

    pageTurn.classList.remove(
      "turn-next",
      "turn-previous"
    );

    isTurning = false;

  }, 800);
}


/* =================================
   BOTÕES DE NAVEGAÇÃO
================================= */

// PRÓXIMA
nextPage.addEventListener("click", (event) => {
  event.stopPropagation();
  turnPage(1);
});

// ANTERIOR
previousPage.addEventListener("click", (event) => {
  event.stopPropagation();
  turnPage(-1);
});


/* =================================
   INICIALIZAÇÃO
================================= */

showSpread();

document.getElementById("musica").volume = 0.1;
