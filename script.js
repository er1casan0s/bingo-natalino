// Banco de 50 palavras possíveis. O sorteio embaralha esta lista e não repete itens.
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

// Cartelas cadastradas no sistema. Cada uma tem 25 casas, sendo o centro uma casa livre.
const cartelas = [
  [
    "Presente","Natal","Nude","Broxada","Estrela",
    "Contatinho","Ricardão","Ceia quente","Neve","Casado",
    "Bunda","Beijo","LIVRE","Panetone","Camisinha",
    "Rena tarada","Boquete","Vibrador","Chocolate","Família",
    "Guirlanda","Tarado","Safado","Peru assado","Safadeza"
  ],
  [
    "Chocolate","Fetiche","Bisha","Brinde","Safado",
    "Abraço","Fantasia","Neve","Noite quente","Trenó",
    "Peru assado","Panetone","LIVRE","Casado","Orgasmo",
    "Vibrador","Rena tarada","Beijo","Safadeza","Natal",
    "Pega geral","Sapatão","Ceia quente","Luzes","Boquete"
  ],
  [
    "Casado","Calcinha","Tarado","Ceia quente","Presente",
    "Luzes","Natal","Meia natalina","Bunda","Boneco de neve",
    "Família","Nude","LIVRE","Vibrador","Safado",
    "Broxada","Trenó","Pega geral","Safadeza","Árvore",
    "Orgasmo","Abraço","Guirlanda","Peru assado","Striptease"
  ],
  [
    "Boquete","Estrela","Nude","Bisha","Tarado",
    "Orgasmo","Rena tarada","Boneco de neve","Pega geral","Casado",
    "Guirlanda","Safadeza","LIVRE","Neve","Beijo",
    "Soco na costela","Vibrador","Bunda","Brinde","Sapatão",
    "Chocolate","Presente","Contatinho","Safado","Árvore"
  ],
  [
    "Safado","Neve","Meia natalina","Bisha","Calcinha",
    "Ceia quente","Luzes","Natal","Safadeza","Árvore",
    "Pega geral","Contatinho","LIVRE","Encalhado","Sino tocando",
    "Noite quente","Fantasia","Presente","Brinde","Algemas",
    "Striptease","Ceia","Orgasmo","Papai Noel safado","Tarado"
  ],
  [
    "Estrela","Tarado","Contatinho","Presente surpresa","Ceia",
    "Presente","Safado","Papai Noel safado","Ricardão","Safadeza",
    "Guirlanda","Neve","LIVRE","Soco na costela","Fantasia",
    "Meia natalina","Broxada","Encalhado","Striptease","Árvore",
    "Orgasmo","Sininho","Sapatão","Rena tarada","Luzes"
  ],
  [
    "Bisha","Beijo","Contatinho","Casado","Bunda",
    "Abraço","Ricardão","Orgasmo","Trenó","Motel",
    "Camisinha","Panetone","LIVRE","Noite quente","Meia natalina",
    "Encalhado","Chocolate","Fantasia","Broxada","Rena tarada",
    "Brinde","Família","Ceia quente","Safado","Sino tocando"
  ],
  [
    "Ceia quente","Nude","Pega geral","Algemas","Família",
    "Presente","Soco na costela","Calcinha","Ricardão","Meia natalina",
    "Noite quente","Camisinha","LIVRE","Safado","Sapatão",
    "Fantasia","Chocolate","Árvore","Vibrador","Tarado",
    "Panetone","Luzes","Abraço","Rena tarada","Estrela"
  ],
  [
    "Calcinha","Sininho","Motel","Vibrador","Meia natalina",
    "Striptease","Panetone","Fantasia","Noite quente","Presente surpresa",
    "Natal","Safado","LIVRE","Pega geral","Boquete",
    "Casado","Rena tarada","Tarado","Árvore","Contatinho",
    "Peru assado","Abraço","Ceia quente","Bunda","Algemas"
  ],
  [
    "Vibrador","Boneco de neve","Calcinha","Safadeza","Ricardão",
    "Pega geral","Estrela","Sino tocando","Casado","Brinde",
    "Chocolate","Panetone","LIVRE","Sininho","Encalhado",
    "Presente","Presente surpresa","Boquete","Ceia","Família",
    "Neve","Abraço","Ceia quente","Natal","Contatinho"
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
// Elementos do aviso fixo que aparece no topo da tela.
const topAnnouncement = document.getElementById("topAnnouncement");
const topAnnouncementText = document.getElementById("topAnnouncementText");
const topAnnouncementButton = document.getElementById("topAnnouncementButton");
// Botão extra exibido após o bingo para oferecer uma nova rodada imediatamente.
const topAnnouncementRestart = document.getElementById("topAnnouncementRestart");

// Padroniza acentos e maiúsculas para comparar palavras sem diferenças de escrita.
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

// Embaralha uma cópia da lista para que cada rodada tenha uma ordem aleatória.
function embaralhar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

function detalheDaVitoria(indice) {
  const palavras = cartelas[indice];
  // A palavra decisiva é a última palavra sorteada que aparece nesta cartela.
  for (let h = historico.length - 1; h >= 0; h--) {
    const posicao = palavras.findIndex(palavra =>
      palavra !== "LIVRE" && normalizar(palavra) === normalizar(historico[h])
    );
    if (posicao !== -1) {
      return {
        posicaoDecisiva: posicao,
        palavra: historico[h],
        numeroCasa: posicao + 1
      };
    }
  }
  return null;
}

// Calcula quantas palavras da cartela já saíram. A vitória exige as 24 palavras, não linhas ou diagonais.
function estadoCartela(indice) {
  const marcadas = new Set(historico.map(normalizar));
  const valores = cartelas[indice];
  const marcacoes = valores.map(palavra =>
    palavra === "LIVRE" || marcadas.has(normalizar(palavra))
  );
  // A casa central é livre. Portanto, a cartela completa tem 24 palavras marcadas.
  const totalMarcadas = marcacoes.filter((marcada, posicao) =>
    valores[posicao] !== "LIVRE" && marcada
  ).length;
  const faltam = 24 - totalMarcadas;
  return {
    marcacoes,
    totalMarcadas,
    faltam,
    ganhou: totalMarcadas === 24,
    quase: totalMarcadas === 23
  };
}

// Atualiza o aviso flutuante conforme o estado geral das cartelas.
// A mensagem fica fixa no alto da tela para não depender da posição da conferência.
function atualizarAvisoDoTopo() {
  const ganhadoras = obterGanhadoras();
  const quase = obterQuaseGanhadoras();

  // Vitória tem prioridade sobre o aviso de quase ganhador.
  if (ganhadoras.length > 0) {
    topAnnouncement.hidden = false;
    topAnnouncement.className = "top-announcement is-winner";
    // A faixa já pergunta sobre a próxima rodada assim que uma cartela fecha.
    // A conferência continua disponível antes de reiniciar, para não apagar os dados do ganhador.
    topAnnouncementText.textContent = "🏆 TEM GANHADOR! VAMOS CONFERIR\nDeseja iniciar uma nova rodada?";
    topAnnouncementButton.hidden = false;
    topAnnouncementButton.textContent = "Ver ganhador(es)!";
    topAnnouncementRestart.hidden = false;
    topAnnouncementRestart.textContent = "⟲ Sim, reiniciar bingo";
    topAnnouncementRestart.onclick = reiniciarAposVitoria;
    topAnnouncementButton.onclick = () => {
      // Leva a pessoa até a conferência e abre os detalhes automaticamente.
      conferirTodas();
      winnerPanel.scrollIntoView({ behavior: "smooth", block: "center" });
      const revealButton = document.getElementById("revealWinners");
      if (revealButton) revealButton.click();
    };
    return;
  }

  if (quase.length > 0) {
    const primeiro = quase[0];
    const nome = nomesJogadores[primeiro.indice];
    topAnnouncement.hidden = false;
    topAnnouncement.className = "top-announcement is-near";
    topAnnouncementText.textContent = `Já tem alguém pela bola da sorte 😈🔥 ${nome ? `(${nome})` : `(Cartela ${primeiro.indice + 1})`} está com 23 de 24 palavras!`;
    topAnnouncementButton.hidden = false;
    topAnnouncementRestart.hidden = true;
    topAnnouncementButton.textContent = "Ver cartela quase completa";
    topAnnouncementButton.onclick = () => {
      cartelaSelecionada = primeiro.indice;
      playerName.value = nomesJogadores[cartelaSelecionada] || "";
      renderizarCartelas();
      document.getElementById("bingoCard").scrollIntoView({ behavior: "smooth", block: "center" });
    };
    return;
  }

  // Sem cartela quase completa ou vencedora, o aviso desaparece.
  topAnnouncement.hidden = true;
  topAnnouncementButton.hidden = true;
  topAnnouncementRestart.hidden = true;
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
  const detalheVitoria = estado.ganhou ? detalheDaVitoria(cartelaSelecionada) : null;
  bingoGrid.innerHTML = palavras.map((palavra, i) => {
    const livre = palavra === "LIVRE";
    const marcada = estado.marcacoes[i];
    const decisiva = !livre && detalheVitoria && detalheVitoria.posicaoDecisiva === i;
    const classes = ["bingo-cell", marcada ? "marked" : "", livre ? "free" : "", decisiva ? "decisive" : ""].filter(Boolean).join(" ");
    const conteudo = livre ? "🎄" : escaparHTML(palavra);
    const check = marcada && !livre ? '<span class="cell-check">✓</span>' : "";
    return `<div class="${classes}" title="${livre ? "Espaço livre" : escaparHTML(palavra)}"><span class="cell-number">${i + 1}</span><span class="cell-word">${conteudo}</span>${check}${decisiva ? '<span class="decisive-label">ÚLTIMA!</span>' : ""}</div>`;
  }).join("");

  cardStatus.classList.toggle("winner", estado.ganhou);
  cardStatus.classList.toggle("almost-winner", estado.quase);
  if (estado.ganhou) {
    cardStatus.textContent = "🏆 CARTELA COMPLETA! BINGO!";
  } else if (estado.quase) {
    cardStatus.textContent = "😈🔥 Já tem alguém pela bola da sorte! Falta só 1 palavra para completar a cartela!";
  } else {
    cardStatus.textContent = `Faltam ${estado.faltam} palavras para completar a cartela. ${estado.totalMarcadas} de 24 casas marcadas.`;
  }
}

function obterGanhadoras() {
  return cartelas.map((_, i) => ({ indice: i, estado: estadoCartela(i) })).filter(item => item.estado.ganhou);
}

function obterQuaseGanhadoras() {
  return cartelas.map((_, i) => ({ indice: i, estado: estadoCartela(i) }))
    .filter(item => item.estado.quase);
}

// Atualiza o painel de conferência que fica abaixo das cartelas.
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
    winnerPanel.innerHTML = `<strong>Já tem alguém pela bola da sorte 😈🔥</strong><p>${quase.map(item => `Cartela ${item.indice + 1}${nomesJogadores[item.indice] ? ` · ${escaparHTML(nomesJogadores[item.indice])}` : ""}`).join(" | ")} ${verbo} com 23 de 24 palavras marcadas. Falta só uma para fechar a cartela inteira!</p>`;
  } else {
    winnerPanel.innerHTML = "<strong>Conferência de ganhadores</strong><p>Ninguém completou as 24 palavras da cartela ainda.</p>";
  }
  renderizarAbas();
}

// Mostra dados de cada ganhador, destaca a última palavra e oferece desempate se necessário.
function mostrarDetalhesGanhadores(ganhadoras) {
  const details = document.getElementById("winnerDetails");
  if (!details) return;
  details.hidden = false;
  details.innerHTML = `<p class="winner-intro">Estas cartelas completaram todas as 24 palavras. A casa central é livre:</p>${ganhadoras.map(item => {
    const detalhe = detalheDaVitoria(item.indice);
    const casasMarcadas = cartelas[item.indice]
      .map((palavra, posicao) => palavra !== "LIVRE" ? posicao + 1 : null)
      .filter(numero => numero !== null);
    const palavraDecisiva = detalhe?.palavra || "Palavra sorteada";
    const numeroCasa = detalhe?.numeroCasa || "-";
    const nome = nomesJogadores[item.indice] || "Nome não informado";
    const avisoNome = nomesJogadores[item.indice] ? "" : '<p class="missing-name">Preencha o nome no campo da cartela para identificar o jogador.</p>';
    return `<article class="winner-detail-card"><h3>🏅 ${escaparHTML(nome)}</h3>${avisoNome}<p><b>Número da cartela:</b> ${item.indice + 1}</p><p><b>Casas da cartela:</b> ${casasMarcadas.join(" · ")}</p><p><b>Palavra que completou a cartela:</b> <span class="decisive-word">${escaparHTML(palavraDecisiva)}</span> (casa ${numeroCasa})</p><button type="button" class="show-card-button" data-show-card="${item.indice}">Ver esta cartela destacada</button></article>`;
  }).join("")}${ganhadoras.length > 1 ? `<section class="tiebreak"><h3>😈 Mais de um ganhador! Desempate da pedra</h3><p>Peça para cada ganhador tirar uma pedra e registre o número. Vence quem tirar a pedra escolhida:</p><label for="stoneRule">Regra do desempate</label><select id="stoneRule"><option value="min">Quem tirar a pedra MENOR</option><option value="max">Quem tirar a pedra MAIOR</option></select><div class="stone-inputs">${ganhadoras.map(item => `<label>${escaparHTML(nomesJogadores[item.indice] || `Cartela ${item.indice + 1}`)}<input type="number" min="0" step="1" class="stone-number" data-stone-card="${item.indice}" placeholder="Número da pedra"></label>`).join("")}</div><button type="button" class="resolve-tie" id="resolveTie">Resolver desempate</button><p id="tieResult" class="tie-result" aria-live="polite"></p></section>` : ""}`;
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
  // Mantém o aviso do topo sincronizado com todas as cartelas.
  atualizarAvisoDoTopo();
}

// Pergunta se a organização deseja começar outra rodada depois de confirmar o vencedor.
// O histórico e as marcações são zerados, mas os nomes cadastrados nas cartelas são mantidos.
function reiniciarAposVitoria() {
  const confirmou = confirm("🎉 Temos um ganhador! Deseja reiniciar o bingo para começar uma nova rodada?\n\nAs palavras sorteadas e as marcações serão zeradas. Os nomes dos jogadores serão mantidos.");
  if (!confirmou) return;

  iniciarSorteio();
  mostrarToast("Nova rodada iniciada! Os nomes das cartelas foram mantidos. 🎄");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function iniciarSorteio() {
  disponiveis = embaralhar(palavrasOriginais);
  historico = [];
  atualizarTela();
  wordDisplay.innerHTML = '<span class="placeholder">🎄</span><span class="placeholder-text">Clique em sortear para começar!</span>';
  drawButton.disabled = false;
  renderizarCartelas();
}

// Sorteia uma palavra ainda disponível, registra no histórico e atualiza todas as cartelas.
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
  if (disponiveis.length === 0) {
    drawButton.disabled = true;
    mostrarToast("🎉 Última palavra! Confira as cartelas!");
  }
}

// Desfaz o último sorteio e devolve a palavra ao conjunto de palavras disponíveis.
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

// Atualiza contador, barra de progresso e histórico de palavras sorteadas.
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

// Protege textos digitados/exibidos para evitar que sejam interpretados como HTML.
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
