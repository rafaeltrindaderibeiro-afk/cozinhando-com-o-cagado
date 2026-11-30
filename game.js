// ==========================================
// JOGO: COZINHANDO COM O CÁGADO
// Autor: Rafael (8º B) - Educação Computacional
// Conteúdo: Mudanças de Estado Físico (Ciências)
// ==========================================

// Lista dos 8 pedidos do dia, organizados do mais simples ao mais desafiador
const PEDIDOS_DO_DIA = [
  {
    cliente: "🧑🏽‍🎓",
    prato: "Suco Gelado com Gelo",
    valor: 70,
    descricao: "Preciso transformar água líquida em cubos de gelo para refrescar meu suco!",
    opcoes: [
      { id: "agua", nome: "Água Líquida", emoji: "💧" },
      { id: "freezer", nome: "Colocar no Freezer", emoji: "❄️" },
      { id: "fogao", nome: "Ferver no Fogão", emoji: "🔥" },
      { id: "copo", nome: "Servir no Copo", emoji: "🥤" }
    ],
    sequenciaCorreta: ["agua", "freezer", "copo"],
    explicacaoAcerto: "Perfeito! Ao esfriar no freezer, a água líquida sofreu SOLIDIFICAÇÃO e virou gelo sólido.",
    explicacaoErro: "Ops! Para virar gelo (solidificação), a água líquida precisa perder calor no freezer antes de ir para o copo."
  },
  {
    cliente: "👩🏻‍🏫",
    prato: "Calda de Chocolate Quente",
    valor: 75,
    descricao: "Quero uma calda cremosa! Comece com a barra sólida e use o calor para derreter.",
    opcoes: [
      { id: "barra", nome: "Barra de Chocolate", emoji: "🍫" },
      { id: "freezer", nome: "Esfriar no Freezer", emoji: "❄️" },
      { id: "fogao", nome: "Aquecer no Fogão", emoji: "🔥" },
      { id: "tigela", nome: "Colocar na Tigela", emoji: "🥣" }
    ],
    sequenciaCorreta: ["barra", "fogao", "tigela"],
    explicacaoAcerto: "Muito bem! O calor do fogão causou a FUSÃO, passando o chocolate do estado sólido para o líquido.",
    explicacaoErro: "Não deu certo! Para derreter um sólido (fusão), precisamos dar calor no fogão, não esfriar."
  },
  {
    cliente: "🧑🏾‍🔧",
    prato: "Chá de Hortelã Aromático",
    valor: 80,
    descricao: "Ferva a água até soltar bastante vapor e depois misture as folhas de hortelã!",
    opcoes: [
      { id: "agua", nome: "Água na Chaleira", emoji: "💧" },
      { id: "fogao", nome: "Ferver no Fogão", emoji: "🔥" },
      { id: "hortela", nome: "Folhas de Hortelã", emoji: "🌿" },
      { id: "freezer", nome: "Colocar no Freezer", emoji: "❄️" }
    ],
    sequenciaCorreta: ["agua", "fogao", "hortela"],
    explicacaoAcerto: "Excelente! Ao ferver, a água líquida virou vapor através da VAPORIZAÇÃO (ebulição).",
    explicacaoErro: "Sequência errada! Primeiro aquecemos a água no fogão para iniciar a vaporização e depois colocamos a hortelã."
  },
  {
    cliente: "👵🏼",
    prato: "Picolé Natural de Morango",
    valor: 85,
    descricao: "Misture o suco líquido na forminha e leve ao frio intenso para endurecer.",
    opcoes: [
      { id: "suco", nome: "Suco de Morango", emoji: "🍓" },
      { id: "forminha", nome: "Colocar na Forminha", emoji: "🍡" },
      { id: "freezer", nome: "Congelar no Freezer", emoji: "❄️" },
      { id: "fogao", nome: "Aquecer no Fogão", emoji: "🔥" }
    ],
    sequenciaCorreta: ["suco", "forminha", "freezer"],
    explicacaoAcerto: "Isso aí! No freezer, o suco líquido perdeu calor e passou pela SOLIDIFICAÇÃO.",
    explicacaoErro: "Quase! Coloque o suco líquido na forminha e depois leve ao freezer para ocorrer a solidificação."
  },
  {
    cliente: "👨🏽‍🔬",
    prato: "Água Destilada Pura",
    valor: 90,
    descricao: "Ferva a água para virar vapor e depois use uma tampa fria para o vapor voltar a ser líquido!",
    opcoes: [
      { id: "agua", nome: "Água na Panela", emoji: "💧" },
      { id: "fogao", nome: "Ferver (Vaporizar)", emoji: "🔥" },
      { id: "tampa_fria", nome: "Esfriar na Tampa", emoji: "🧊" },
      { id: "acucar", nome: "Misturar Açúcar", emoji: "🧂" }
    ],
    sequenciaCorreta: ["agua", "fogao", "tampa_fria"],
    explicacaoAcerto: "Genial! Primeiro houve vaporização e, ao tocar a tampa fria, o vapor sofreu CONDENSAÇÃO voltando a ser líquido.",
    explicacaoErro: "Atenção ao processo: a água precisa ferver (virar gás) e depois tocar a tampa fria para condensar em gotas!"
  },
  {
    cliente: "👧🏿",
    prato: "Manteiga Derretida para Pipoca",
    valor: 95,
    descricao: "Derreta o tablete sólido de manteiga na panela e despeje sobre a pipoca quentinha.",
    opcoes: [
      { id: "manteiga", nome: "Tablete de Manteiga", emoji: "🧈" },
      { id: "fogao", nome: "Derreter no Fogão", emoji: "🔥" },
      { id: "pipoca", nome: "Despejar na Pipoca", emoji: "🍿" },
      { id: "freezer", nome: "Levar ao Freezer", emoji: "❄️" },
      { id: "tampa_fria", nome: "Condensar na Tampa", emoji: "🧊" }
    ],
    sequenciaCorreta: ["manteiga", "fogao", "pipoca"],
    explicacaoAcerto: "Delícia! O calor promoveu a FUSÃO da manteiga sólida em líquido antes de temperar a pipoca.",
    explicacaoErro: "Opa! A manteiga sólida precisa passar pelo fogão para sofrer fusão (derreter) antes de ir na pipoca."
  },
  {
    cliente: "🧑🏻‍🎨",
    prato: "Bombom Recheado Moldado",
    valor: 100,
    descricao: "Derreta o chocolate sólido no calor, coloque na forma e leve ao frio para endurecer de novo!",
    opcoes: [
      { id: "barra", nome: "Chocolate Sólido", emoji: "🍫" },
      { id: "fogao", nome: "Derreter no Fogão", emoji: "🔥" },
      { id: "forminha", nome: "Colocar na Forma", emoji: "🧁" },
      { id: "freezer", nome: "Endurecer no Freezer", emoji: "❄️" },
      { id: "agua", nome: "Adicionar Água", emoji: "💧" }
    ],
    sequenciaCorreta: ["barra", "fogao", "forminha", "freezer"],
    explicacaoAcerto: "Mestre cuca! Você usou FUSÃO (derreteu no fogão) e depois SOLIDIFICAÇÃO (endureceu no freezer).",
    explicacaoErro: "Ordem trocada! Primeiro derretemos no fogão (fusão), colocamos na forma e por último vai ao freezer (solidificação)."
  },
  {
    cliente: "👨🏾‍🚀",
    prato: "Caldo Concentrado do Chef",
    valor: 105,
    descricao: "Aqueça o caldo congelado para derreter, deixe ferver para evaporar o excesso de água e sirva no prato!",
    opcoes: [
      { id: "cubo_caldo", nome: "Caldo Congelado", emoji: "🧊" },
      { id: "fogao_derreter", nome: "Aquecer para Derreter", emoji: "♨️" },
      { id: "fogao_ferver", nome: "Ferver para Evaporar", emoji: "🔥" },
      { id: "prato", nome: "Servir no Prato", emoji: "🍲" },
      { id: "freezer", nome: "Congelar Novamente", emoji: "❄️" }
    ],
    sequenciaCorreta: ["cubo_caldo", "fogao_derreter", "fogao_ferver", "prato"],
    explicacaoAcerto: "Incrível! O caldo passou por FUSÃO (sólido para líquido) e depois VAPORIZAÇÃO para ficar bem concentrado.",
    explicacaoErro: "Quase lá! O cubo sólido primeiro derrete (fusão), depois ferve (vaporização) e só então vai para o prato."
  }
];

// Constantes das regras do jogo
const META_DINHEIRO = 500;
const PONTOS_MAXIMOS = PEDIDOS_DO_DIA.reduce((soma, item) => soma + item.valor, 0);

// Variáveis de estado da partida
let indicePedidoAtual = 0;
let dinheiroCaixa = 0;
let totalAcertos = 0;
let sequenciaJogador = [];
let tempoInicioPartida = 0;
let rodadaFinalizada = false;

// Elementos da tela
const telaInicio = document.getElementById("tela-inicio");
const telaJogo = document.getElementById("tela-jogo");
const telaFim = document.getElementById("tela-fim");

const textoRodada = document.getElementById("texto-rodada");
const textoDinheiro = document.getElementById("texto-dinheiro");
const textoAcertos = document.getElementById("texto-acertos");

const clienteEmoji = document.getElementById("cliente-emoji");
const numeroPedido = document.getElementById("numero-pedido");
const valorPedido = document.getElementById("valor-pedido");
const nomePrato = document.getElementById("nome-prato");
const descricaoPedido = document.getElementById("descricao-pedido");

const contadorPassos = document.getElementById("contador-passos");
const slotsSequencia = document.getElementById("slots-sequencia");
const gradeBotoes = document.getElementById("grade-botoes");

const btnServir = document.getElementById("btn-servir");
const btnLimpar = document.getElementById("btn-limpar");
const caixaFeedback = document.getElementById("caixa-feedback");
const textoFeedback = document.getElementById("texto-feedback");
const btnProximo = document.getElementById("btn-proximo");

// ==========================================
// COMUNICAÇÃO COM O PORTAL (CONTRATO VRGAME)
// ==========================================
function notificarPortal(mensagem) {
  if (window.parent && window.parent !== window) {
    window.parent.postMessage(mensagem, "*");
  }
}

function avisarAlturaPortal() {
  const altura = document.documentElement.scrollHeight;
  notificarPortal({ type: "vrgame:resize", height: altura });
}

function aplicarTema(tema) {
  if (tema === "dark" || tema === "escuro") {
    document.body.classList.add("tema-escuro");
  } else {
    document.body.classList.remove("tema-escuro");
  }
  avisarAlturaPortal();
}

window.addEventListener("message", (evento) => {
  const dados = evento.data;
  if (!dados || typeof dados !== "object") return;

  if (dados.type === "vrgame:theme") {
    aplicarTema(dados.theme);
  } else if (dados.type === "vrgame:fullscreen") {
    alternarTelaCheia();
  }
});

window.addEventListener("resize", avisarAlturaPortal);

// ==========================================
// CONTROLES DE INTERFACE (TEMA E TELA CHEIA)
// ==========================================
document.getElementById("btn-tema").addEventListener("click", () => {
  document.body.classList.toggle("tema-escuro");
  avisarAlturaPortal();
});

function alternarTelaCheia() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen().catch(() => {});
  }
}

document.getElementById("btn-tela-cheia").addEventListener("click", alternarTelaCheia);

// ==========================================
// LÓGICA PRINCIPAL DO JOGO
// ==========================================
function atualizarPlacarTopo() {
  const numeroExibido = Math.min(indicePedidoAtual + 1, PEDIDOS_DO_DIA.length);
  textoRodada.textContent = `${numeroExibido} / ${PEDIDOS_DO_DIA.length}`;
  textoDinheiro.textContent = `R$ ${dinheiroCaixa} / R$ ${META_DINHEIRO}`;
  textoAcertos.textContent = totalAcertos;
}

function iniciarPartida() {
  indicePedidoAtual = 0;
  dinheiroCaixa = 0;
  totalAcertos = 0;
  tempoInicioPartida = Date.now();

  telaInicio.hidden = true;
  telaFim.hidden = true;
  telaJogo.hidden = false;

  carregarPedido(indicePedidoAtual);
}

function carregarPedido(indice) {
  const pedido = PEDIDOS_DO_DIA[indice];
  sequenciaJogador = [];
  rodadaFinalizada = false;

  atualizarPlacarTopo();

  clienteEmoji.textContent = pedido.cliente;
  numeroPedido.textContent = indice + 1;
  valorPedido.textContent = `R$ ${pedido.valor}`;
  nomePrato.textContent = pedido.prato;
  descricaoPedido.textContent = pedido.descricao;

  caixaFeedback.hidden = true;
  caixaFeedback.className = "caixa-feedback";
  btnServir.hidden = false;
  btnServir.disabled = true;
  btnLimpar.disabled = false;

  renderizarBancada();
  renderizarBotoesOpcoes(pedido);
  avisarAlturaPortal();
}

function renderizarBancada() {
  const pedido = PEDIDOS_DO_DIA[indicePedidoAtual];
  const totalNecessario = pedido.sequenciaCorreta.length;

  contadorPassos.textContent = `${sequenciaJogador.length}/${totalNecessario}`;
  slotsSequencia.innerHTML = "";

  if (sequenciaJogador.length === 0) {
    const aviso = document.createElement("span");
    aviso.className = "slot-vazio";
    aviso.textContent = "Clique nos ingredientes e equipamentos abaixo para montar a ordem...";
    slotsSequencia.appendChild(aviso);
  } else {
    sequenciaJogador.forEach((item, posicao) => {
      const etiqueta = document.createElement("div");
      etiqueta.className = "slot-item";
      etiqueta.textContent = `${posicao + 1}. ${item.emoji} ${item.nome}`;
      slotsSequencia.appendChild(etiqueta);
    });
  }

  btnServir.disabled = sequenciaJogador.length !== totalNecessario || rodadaFinalizada;
}

function renderizarBotoesOpcoes(pedido) {
  gradeBotoes.innerHTML = "";

  pedido.opcoes.forEach((opcao) => {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn-item-cozinha";
    botao.dataset.id = opcao.id;

    const spanEmoji = document.createElement("span");
    spanEmoji.className = "item-emoji";
    spanEmoji.textContent = opcao.emoji;

    const spanNome = document.createElement("span");
    spanNome.className = "item-nome";
    spanNome.textContent = opcao.nome;

    botao.appendChild(spanEmoji);
    botao.appendChild(spanNome);

    botao.addEventListener("click", () => selecionarOpcao(opcao, botao));
    gradeBotoes.appendChild(botao);
  });
}

function selecionarOpcao(opcao, botaoElemento) {
  if (rodadaFinalizada) return;

  const pedido = PEDIDOS_DO_DIA[indicePedidoAtual];
  if (sequenciaJogador.length >= pedido.sequenciaCorreta.length) return;

  sequenciaJogador.push(opcao);
  botaoElemento.disabled = true;
  renderizarBancada();
  avisarAlturaPortal();
}

function limparBancada() {
  if (rodadaFinalizada) return;

  sequenciaJogador = [];
  const botoes = gradeBotoes.querySelectorAll("button");
  botoes.forEach((btn) => {
    btn.disabled = false;
  });

  renderizarBancada();
  avisarAlturaPortal();
}

function verificarPedido() {
  if (rodadaFinalizada) return;
  rodadaFinalizada = true;

  const pedido = PEDIDOS_DO_DIA[indicePedidoAtual];
  const idsEscolhidos = sequenciaJogador.map((item) => item.id);

  // Compara cada passo da sequência escolhida com o gabarito
  const acertouTudo =
    idsEscolhidos.length === pedido.sequenciaCorreta.length &&
    idsEscolhidos.every((id, idx) => id === pedido.sequenciaCorreta[idx]);

  // Trava os botões da cozinha enquanto lê o resultado
  gradeBotoes.querySelectorAll("button").forEach((btn) => {
    btn.disabled = true;
  });
  btnLimpar.disabled = true;
  btnServir.hidden = true;

  caixaFeedback.hidden = false;

  if (acertouTudo) {
    dinheiroCaixa += pedido.valor;
    totalAcertos += 1;
    caixaFeedback.classList.add("acerto");
    textoFeedback.textContent = `✅ +R$ ${pedido.valor}! ${pedido.explicacaoAcerto}`;
  } else {
    caixaFeedback.classList.add("erro");
    textoFeedback.textContent = `❌ O cliente não pagou! ${pedido.explicacaoErro}`;
  }

  atualizarPlacarTopo();

  if (indicePedidoAtual === PEDIDOS_DO_DIA.length - 1) {
    btnProximo.textContent = "Fechar o Caixa do Dia";
  } else {
    btnProximo.textContent = "Próximo Cliente";
  }

  avisarAlturaPortal();
}

function avancarRodada() {
  indicePedidoAtual += 1;

  if (indicePedidoAtual < PEDIDOS_DO_DIA.length) {
    carregarPedido(indicePedidoAtual);
  } else {
    finalizarExpediente();
  }
}

function finalizarExpediente() {
  telaJogo.hidden = true;
  telaFim.hidden = false;

  const bateuMeta = dinheiroCaixa >= META_DINHEIRO;
  const tempoTotalMs = Date.now() - tempoInicioPartida;

  const emojiFinal = document.getElementById("emoji-final");
  const tituloFinal = document.getElementById("titulo-final");
  const mensagemFinal = document.getElementById("mensagem-final");

  if (bateuMeta) {
    emojiFinal.textContent = "🏆🐢";
    tituloFinal.textContent = "Meta Batida! Restaurante Sucesso!";
    mensagemFinal.textContent =
      "Parabéns, Chef! Você dominou as mudanças de estado físico e encheu o caixa do dia.";
  } else {
    emojiFinal.textContent = "🐢💼";
    tituloFinal.textContent = "Faltou Pouco para a Meta!";
    mensagemFinal.textContent =
      "O caixa não chegou aos R$ 500,00 hoje. Revise como o calor e o frio transformam os ingredientes e tente de novo!";
  }

  document.getElementById("final-dinheiro").textContent = `R$ ${dinheiroCaixa}`;
  document.getElementById("final-acertos").textContent = `${totalAcertos} de ${PEDIDOS_DO_DIA.length}`;

  // Envia o resultado final para o portal escolar
  notificarPortal({
    type: "vrgame:finish",
    score: dinheiroCaixa,
    maxScore: PONTOS_MAXIMOS,
    timeMs: tempoTotalMs,
    detail: { jogo: "cozinhando-com-o-cagado" }
  });

  avisarAlturaPortal();
}

// Eventos dos botões principais
document.getElementById("btn-comecar").addEventListener("click", iniciarPartida);
document.getElementById("btn-limpar").addEventListener("click", limparBancada);
document.getElementById("btn-servir").addEventListener("click", verificarPedido);
document.getElementById("btn-proximo").addEventListener("click", avancarRodada);
document.getElementById("btn-reiniciar").addEventListener("click", iniciarPartida);

// Avisa ao portal que o jogo carregou e está pronto
window.addEventListener("DOMContentLoaded", () => {
  notificarPortal({ type: "vrgame:ready" });
  avisarAlturaPortal();
});