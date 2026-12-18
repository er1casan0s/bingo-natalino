const palavrasOriginais = [
  "Papai Noel safado", "Rena tarada", "Bisha", "Boquete", "Presente surpresa",
  "Vibrador", "Peru assado", "Calcinha", "Noite quente", "Motel",
  "Sino tocando", "Safadeza", "Bunda", "Família", "Tarado",
  "Sapatão", "Neve", "Nude", "Encalhado", "Beijo",
  "Natal", "Soco na costela", "Fantasia", "Brinde", "Sininho",
  "Árvore", "Presente", "Panetone", "Ceia quente", "Guirlanda",
  "Safado", "Trenó", "Ricardão", "Estrela", "Pega geral",
  "Camisinha", "Boneco de neve", "Fetiche", "Casado", "Meia natalina",
  "Orgasmo", "Abraço", "Algemas", "Luzes", "Striptease",
  "Contatinho", "Chocolate", "Ceia", "Broxada", "Decoração"
];

// Cartelas transcritas do PDF enviado. O centro é sempre livre.
const cartelas = [
  [
    "Bisha","Soco na costela","Família","Motel","Ceia",
    "Boquete","Calcinha","Presente","Safadeza","Bunda",
    "Abraço","Noite quente","LIVRE","Papai Noel safado","Algemas",
    "Encalhado","Boneco de neve","Striptease","Safado","Peru assado",
    "Casado","Ceia quente","Camisinha","Sininho","Vibrador"
  ],
  [
    "Noite quente","Fantasia","Bunda","Nude","Safadeza",
    "Abraço","Soco na costela","Bisha","Ricardão","Encalhado",
    "Calcinha","Tarado","LIVRE","Fetiche","Ceia",
    "Beijo","Sininho","Motel","Rena tarada","Ceia quente",
    "Sapatão","Família","Camisinha","Casado","Guirlanda"
  ],
  [
    "Boquete","Casado","Encalhado","Vibrador","Chocolate",
    "Presente","Abraço","Rena tarada","Natal","Meia natalina",
    "Luzes","Bunda","LIVRE","Peru assado","Fetiche",
    "Ricardão","Tarado","Orgasmo","Presente surpresa","Trenó",
    "Sapatão","Sininho","Pega geral","Panetone","Safadeza"
  ],
  [
    "Peru assado","Abraço","Família","Safadeza","Bisha",
    "Boquete","Orgasmo","Broxada","Beijo","Casado",
    "Boneco de neve","Estrela","LIVRE","Brinde","Rena tarada",
    "Presente","Noite quente","Meia natalina","Árvore","Bunda",
    "Safado","Calcinha","Guirlanda","Presente surpresa","Motel"
  ],
  [
    "Meia natalina","Pega geral","Chocolate","Sininho","Motel",
    "Sino tocando","Presente","Vibrador","Árvore","Panetone",
    "Brinde","Boneco de neve","LIVRE","Nude","Fantasia",
    "Orgasmo","Bisha","Safadeza","Família","Natal",
    "Noite quente","Luzes","Bunda","Fetiche","Casado"
  ],
  [
    "Chocolate","Boquete","Trenó","Contatinho","Safadeza",
    "Safado","Ceia quente","Bisha","Algemas","Peru assado",
    "Vibrador","Broxada","LIVRE","Noite quente","Camisinha",
    "Calcinha","Ceia","Neve","Abraço","Nude",
    "Panetone","Motel","Encalhado","Presente surpresa","Sapatão"
  ],
  [
    "Natal","Casado","Panetone","Neve","Motel",
    "Peru assado","Noite quente","Ceia quente","Camisinha","Ricardão",
    "Trenó","Abraço","LIVRE","Presente","Chocolate",
    "Rena tarada","Orgasmo","Presente surpresa","Encalhado","Soco na costela",
    "Calcinha","Striptease","Fantasia","Estrela","Meia natalina"
  ],
  [
    "Nude","Brinde","Presente surpresa","Neve","Algemas",
    "Panetone","Sininho","Peru assado","Boneco de neve","Ricardão",
    "Tarado","Contatinho","LIVRE","Fetiche","Árvore",
    "Boquete","Meia natalina","Bisha","Ceia","Encalhado",
    "Bunda","Natal","Safadeza","Striptease","Trenó"
  ]
];

let disponiveis = [];
let historico = [];
let cartelaSelecionada = 0;

const wordDisplay = document.getElementById("wordDisplay");
const drawButton = document.getElementById("drawButton");
const undoButton = document.getElementById("undoButton");
const resetButton = document.getElementById("resetButton");
const counter = document.getElementById("counter");
const progressBar = document.getElementById("progressBar");
const historyList = document.getElementById("historyList");
const historyCount = document.getElementById("historyCount");
const toast = document.getElementById("toast");
const cardTabs = document.getElementById("cardTabs");
const bingoGrid = document.getElementById("bingoGrid");
const cardTitle = document.getElementById("cardTitle");
const cardProgress = document.getElementById("cardProgress");
const cardStatus = document.getElementById("cardStatus");
const cardsTotal = document.querySelector(".cards-total");
const winnerPanel = document.getElementById("winnerPanel");
const playerName = document.getElementById("playerName");

function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function linhasDeBingo() {
  const linhas = [];
  for (let r = 0; r < 5; r++) linhas.push([0,1,2,3,4].map(c => r * 5 + c));
  for (let c = 0; c < 5; c++) linhas.push([0,1,2,3,4].map(r => r * 5 + c));
  linhas.push([0,6,12,18,24], [4,8,12,16,20]);
  return linhas;
}

const linhasVencedoras = linhasDeBingo();

function detalheDaVitoria(indice) {
  const palavras = cartelas[indice];
  const opcoes = linhasVencedoras.map(linha => {
    const indicesDeSorteio = linha
      .filter(pos => palavras[pos] !== "LIVRE")
      .map(pos => historico.findIndex(sorteada => normalizar(sorteada) === normalizar(palavras[pos])));
    if (indicesDeSorteio.some(pos => pos === -1)) return null;
    const indiceDecisivoNoHistorico = Math.max(...indicesDeSorteio);
    const posicaoDecisiva = linha.find(pos => palavras[pos] !== "LIVRE" &&
      historico[indiceDecisivoNoHistorico] &&
      normalizar(palavras[pos]) === normalizar(historico[indiceDecisivoNoHistorico]));
    return { linha, indiceDecisivoNoHistorico, posicaoDecisiva, palavra: historico[indiceDecisivoNoHistorico] };
  }).filter(Boolean).sort((a, b) => a.indiceDecisivoNoHistorico - b.indiceDecisivoNoHistorico);
  return opcoes[0] || null;
}

function estadoCartela(indice) {
  const marcadas = new Set(historico.map(normalizar));
  const valores = cartelas[indice];
  const marcacoes = valores.map((palavra, i) => palavra === "LIVRE" || marcadas.has(normalizar(palavra)));
  const linhasCompletas = linhasVencedoras.filter(linha => linha.every(pos => marcacoes[pos]));
  const totalMarcadas = marcacoes.filter(Boolean).length - 1; // não conta o centro livre
  const linhasComFalta = linhasVencedoras.filter(linha => {
    const quantidade = linha.filter(pos => marcacoes[pos]).length;
    return quantidade === 4;
  });
  return { marcacoes, linhasCompletas, linhasQuase: linhasComFalta, totalMarcadas, ganhou: linhasCompletas.length > 0 };
}

function renderizarAbas() {
  if (cardsTotal) cardsTotal.textContent = `${cartelas.length} cartelas`;
  cardTabs.innerHTML = cartelas.map((_, i) => {
    const estado = estadoCartela(i);
    const classes = ["card-tab", i === cartelaSelecionada ? "active" : "", estado.ganhou ? "has-winner" : ""].filter(Boolean).join(" ");
    return `<button class="${classes}" data-card="${i}" role="tab" aria-selected="${i === cartelaSelecionada}">Cartela ${i + 1}${estado.ganhou ? " 🏆" : ""}</button>`;
  }).join("");
  cardTabs.querySelectorAll("[data-card]").forEach(btn => {
    btn.addEventListener("click", () => {
      cartelaSelecionada = Number(btn.dataset.card);
      playerName.value = nomesJogadores[cartelaSelecionada] || "";
      renderizarCartelas();
    });
  });
}

const nomesJogadores = Array(cartelas.length).fill("");
playerName.addEventListener("input", () => {
  nomesJogadores[cartelaSelecionada] = playerName.value.trim();
});

function renderizarCartelaAtual() {
  const estado = estadoCartela(cartelaSelecionada);
  const palavras = cartelas[cartelaSelecionada];
  cardTitle.textContent = `CARTELA ${cartelaSelecionada + 1}`;
  cardProgress.textContent = `${estado.totalMarcadas}/24 marcadas`;
  bingoGrid.innerHTML = palavras.map((palavra, i) => {
    const livre = palavra === "LIVRE";
    const marcada = estado.marcacoes[i];
    const detalheVitoria = estado.ganhou ? detalheDaVitoria(cartelaSelecionada) : null;
    const decisiva = !livre && detalheVitoria && detalheVitoria.posicaoDecisiva === i;
    const classes = ["bingo-cell", marcada ? "marked" : "", livre ? "free" : "", decisiva ? "decisive" : ""].filter(Boolean).join(" ");
    const conteudo = livre ? "🎄" : escaparHTML(palavra);
    const check = marcada && !livre ? '<span class="cell-check">✓</span>' : "";
    return `<div class="${classes}" title="${livre ? "Espaço livre" : escaparHTML(palavra)}"><span class="cell-number">${i + 1}</span><span class="cell-word">${conteudo}</span>${check}${decisiva ? '<span class="decisive-label">ÚLTIMA!</span>' : ""}</div>`;
  }).join("");

  cardStatus.classList.toggle("winner", estado.ganhou);
  cardStatus.classList.remove("almost-winner");
  if (estado.ganhou) {
    cardStatus.textContent = `🏆 BINGO! ${estado.linhasCompletas.length} linha(s) completa(s)!`;
  } else if (estado.linhasQuase.length) {
    cardStatus.textContent = "😈🔥 FALTA SÓ UMA PALAVRA PARA O BINGO!";
    cardStatus.classList.add("almost-winner");
  } else {
    cardStatus.classList.remove("almost-winner");
    cardStatus.textContent = `Faltam palavras para completar uma linha. ${estado.totalMarcadas} de 24 casas marcadas.`;
  }
}

function obterGanhadoras() {
  return cartelas.map((_, i) => ({ indice: i, estado: estadoCartela(i) })).filter(item => item.estado.ganhou);
}

function obterQuaseGanhadoras() {
  return cartelas.map((_, i) => ({ indice: i, estado: estadoCartela(i) }))
    .filter(item => !item.estado.ganhou && item.estado.linhasQuase.length > 0);
}

function conferirTodas() {
  const ganhadoras = obterGanhadoras();
  const quase = obterQuaseGanhadoras();
  winnerPanel.classList.toggle("winner-found", ganhadoras.length > 0);
  winnerPanel.classList.toggle("winner-near", ganhadoras.length === 0 && quase.length > 0);
  if (ganhadoras.length) {
    winnerPanel.innerHTML = `<div class="winner-alert"><strong>🏆 TEM GANHADOR! VAMOS CONFERIR</strong><button type="button" class="reveal-winners" id="revealWinners">Ver ganhador(es)!</button></div><div id="winnerDetails" class="winner-details" hidden></div>`;
    document.getElementById("revealWinners").addEventListener("click", () => mostrarDetalhesGanhadores(ganhadoras));
  } else if (quase.length) {
    const verbo = quase.length === 1 ? "está" : "estão";
    winnerPanel.innerHTML = `<strong>Já tem alguém pela bola da sorte 😈🔥</strong><p>${quase.map(item => `Cartela ${item.indice + 1}${nomesJogadores[item.indice] ? ` · ${escaparHTML(nomesJogadores[item.indice])}` : ""}`).join(" | " )} ${verbo} a uma palavra de fechar uma linha!</p>`;
  } else {
    winnerPanel.innerHTML = "<strong>Conferência de ganhadores</strong><p>Nenhuma cartela completou uma linha, coluna ou diagonal até agora.</p>";
  }
  renderizarAbas();
}

function mostrarDetalhesGanhadores(ganhadoras) {
  const details = document.getElementById("winnerDetails");
  if (!details) return;
  details.hidden = false;
  details.innerHTML = `<p class="winner-intro">Confira a cartela, a sequência vencedora e a palavra que fechou o bingo:</p>${ganhadoras.map(item => {
    const detalhe = detalheDaVitoria(item.indice);
    const numeros = (detalhe?.linha || item.estado.linhasCompletas[0]).map(pos => pos + 1);
    const palavraDecisiva = detalhe?.palavra || "Palavra sorteada";
    const nome = nomesJogadores[item.indice] || "Nome não informado";
    const avisoNome = nomesJogadores[item.indice] ? "" : '<p class="missing-name">Preencha o nome no campo da cartela para identificar o jogador.</p>';
    return `<article class="winner-detail-card"><h3>🏅 ${escaparHTML(nome)}</h3>${avisoNome}<p><b>Cartela:</b> ${item.indice + 1}</p><p><b>Números da linha vencedora:</b> ${numeros.join(" · ")}</p><p><b>Palavra que fechou:</b> <span class="decisive-word">${escaparHTML(palavraDecisiva)}</span></p><button type="button" class="show-card-button" data-show-card="${item.indice}">Ver esta cartela destacada</button></article>`;
  }).join("")}${ganhadoras.length > 1 ? `<section class="tiebreak"><h3>😈 Mais de um ganhador! Desempate da pedra</h3><p>Escolha a regra e peça para cada ganhador tirar uma pedra. Registre o número de cada um:</p><label for="stoneRule">Quem vence?</label><select id="stoneRule"><option value="min">Quem tirar a pedra MENOR</option><option value="max">Quem tirar a pedra MAIOR</option></select><div class="stone-inputs">${ganhadoras.map(item => `<label>${escaparHTML(nomesJogadores[item.indice] || `Cartela ${item.indice + 1}`)}<input type="number" min="0" step="1" class="stone-number" data-stone-card="${item.indice}" placeholder="Número da pedra"></label>`).join("")}</div><button type="button" class="resolve-tie" id="resolveTie">Resolver desempate</button><p id="tieResult" class="tie-result" aria-live="polite"></p></section>` : ""}`;
  details.querySelectorAll("[data-show-card]").forEach(button => button.addEventListener("click", () => {
    cartelaSelecionada = Number(button.dataset.showCard);
    playerName.value = nomesJogadores[cartelaSelecionada] || "";
    renderizarCartelaAtual();
    renderizarAbas();
    document.getElementById("bingoCard").scrollIntoView({ behavior: "smooth", block: "center" });
  }));
  const resolve = document.getElementById("resolveTie");
  if (resolve) resolve.addEventListener("click", () => {
    const entries = [...details.querySelectorAll(".stone-number")];
    const valores = entries.map(input => ({ indice: Number(input.dataset.stoneCard), valor: input.value.trim() }));
    if (valores.some(item => item.valor === "" || !Number.isFinite(Number(item.valor)))) {
      document.getElementById("tieResult").textContent = "Preencha o número da pedra de todos os ganhadores.";
      return;
    }
    const regra = document.getElementById("stoneRule").value;
    const extremo = regra === "min" ? Math.min(...valores.map(v => Number(v.valor))) : Math.max(...valores.map(v => Number(v.valor)));
    const vencedores = valores.filter(v => Number(v.valor) === extremo);
    const nomes = vencedores.map(v => nomesJogadores[v.indice] || `Cartela ${v.indice + 1}`);
    document.getElementById("tieResult").textContent = vencedores.length > 1
      ? `Empate novamente! ${nomes.join(" e ")} tiraram ${extremo}. Façam uma nova rodada de pedras.`
      : `🎉 Desempate resolvido! ${nomes[0]} venceu com a pedra ${extremo}.`;
  });
}

function renderizarCartelas() {
  renderizarAbas();
  renderizarCartelaAtual();
  conferirTodas();
}

function iniciarSorteio() {
  disponiveis = embaralhar(palavrasOriginais);
  historico = [];
  atualizarTela();
  wordDisplay.innerHTML = '<span class="placeholder">🎄</span><span class="placeholder-text">Clique em sortear para começar!</span>';
  drawButton.disabled = false;
  renderizarCartelas();
}

function sortear() {
  if (disponiveis.length === 0) {
    mostrarToast("🎉 Todas as 50 palavras já foram sorteadas!");
    drawButton.disabled = true;
    return;
  }
  const palavra = disponiveis.pop();
  historico.push(palavra);
  wordDisplay.innerHTML = `<span class="word">${escaparHTML(palavra)}</span>`;
  atualizarTela();
  renderizarCartelas();
  const ganhadoras = obterGanhadoras();
  const quase = obterQuaseGanhadoras();
  if (ganhadoras.length) mostrarToast("🏆 TEM GANHADOR! VAMOS CONFERIR");
  else if (quase.length) mostrarToast("Já tem alguém pela bola da sorte 😈🔥");
  if (disponiveis.length === 0) {
    drawButton.disabled = true;
    mostrarToast("🎉 Última palavra! Confira as cartelas!");
  }
}

function desfazer() {
  if (!historico.length) return;
  const palavra = historico.pop();
  disponiveis.splice(Math.floor(Math.random() * (disponiveis.length + 1)), 0, palavra);
  const anterior = historico[historico.length - 1];
  wordDisplay.innerHTML = anterior
    ? `<span class="word">${escaparHTML(anterior)}</span>`
    : '<span class="placeholder">🎄</span><span class="placeholder-text">Clique em sortear para começar!</span>';
  atualizarTela();
  renderizarCartelas();
  drawButton.disabled = false;
}

function atualizarTela() {
  const total = historico.length;
  counter.textContent = `${total} de ${palavrasOriginais.length} palavras sorteadas`;
  progressBar.style.width = `${(total / palavrasOriginais.length) * 100}%`;
  historyCount.textContent = `${total} ${total === 1 ? "palavra" : "palavras"}`;
  undoButton.disabled = total === 0;
  historyList.classList.toggle("empty", total === 0);
  historyList.innerHTML = total
    ? historico.map((p, i) => `<span class="history-chip">${i + 1}. ${escaparHTML(p)}</span>`).join("")
    : "As palavras sorteadas aparecerão aqui.";
}

function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, caractere => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[caractere]));
}

let toastTimer;
function mostrarToast(mensagem) {
  toast.textContent = mensagem;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

drawButton.addEventListener("click", sortear);
undoButton.addEventListener("click", desfazer);
document.getElementById("checkAllButton").addEventListener("click", () => {
  conferirTodas();
  const total = cartelas.filter((_, i) => estadoCartela(i).ganhou).length;
  mostrarToast(total ? `🏆 ${total} cartela(s) com bingo!` : "Ainda não há cartela vencedora.");
});
resetButton.addEventListener("click", () => {
  if (historico.length && !confirm("Quer reiniciar? Todas as palavras voltarão para o sorteio e as cartelas serão desmarcadas.")) return;
  iniciarSorteio();
  mostrarToast("Sorteio reiniciado! Boa sorte! 🎅");
});
document.addEventListener("keydown", event => {
  const tag = document.activeElement?.tagName;
  if (event.code === "Space" && !["INPUT","TEXTAREA","BUTTON"].includes(tag)) {
    event.preventDefault();
    if (!drawButton.disabled) sortear();
  }
});

iniciarSorteio();
