import {
  CENARIOS,
  FONTE,
  FRENTES_SEMENTE,
  SETORES,
  USOS,
  alertas,
  alertasTramitacao,
  derivarObrigacoes,
  exportarCsv,
  formatarData,
  mapaFiscalizacao,
  prontidao,
  registrarEvento,
  validarTarefa,
} from "./lib/fiscalizacao.js";

const $ = (id) => document.getElementById(id);
const hoje = new Date().toISOString().slice(0, 10);
let cenarioAtual = CENARIOS[0].id;
let mapa = null;
let obrigacoes = [];
let tarefas = [];
let trilha = [];

function el(tag, texto, classe) {
  const node = document.createElement(tag);
  if (texto !== undefined) node.textContent = texto;
  if (classe) node.className = classe;
  return node;
}

function registrar(acao, detalhe) {
  trilha = registrarEvento(trilha, {
    em: new Date().toISOString(), ator: "demonstração", acao, detalhe,
  });
  renderTrilha();
}

function perfilAtual() {
  return {
    setor: $("setor").value,
    uso: $("uso").value,
    cenario: cenarioAtual,
    dadosSensiveis: $("dadosSensiveis").checked,
    decideSobrePessoas: $("decideSobrePessoas").checked,
    atendePublico: $("atendePublico").checked,
    fornecedorExterno: $("fornecedorExterno").checked,
  };
}

function renderCenarios() {
  const caixa = $("cenarios");
  caixa.replaceChildren();
  for (const c of CENARIOS) {
    const rotulo = el("label", undefined, "cenario");
    const radio = el("input");
    radio.type = "radio";
    radio.name = "cenario";
    radio.value = c.id;
    radio.checked = c.id === cenarioAtual;
    radio.addEventListener("change", () => {
      cenarioAtual = c.id;
      desenhar("cenário trocado");
    });
    const texto = el("span");
    texto.append(el("strong", c.rotulo), el("small", c.descricao));
    rotulo.append(radio, texto);
    caixa.append(rotulo);
  }
  $("fonte-texto").textContent =
    `${FONTE.projeto}. Transicao de 16/12/2026 a 15/12/2027, fase de ` +
    `40 horas desde ${formatarData(FONTE.votacaoRemarcadaPara)}. Fontes: ` +
    `${FONTE.fontes}. Recorte registrado em ${formatarData(FONTE.registradoEm)}, ` +
    `valido para revisao ate ${formatarData(FONTE.validadeAte)}. ${FONTE.aviso} ` +
    "Acordo ou convencao da categoria aparece como conferencia propria; o mapa nao inventa regra.";
  const caixaAlertas = $("alertas-tramitacao");
  caixaAlertas.replaceChildren();
  const lista = alertasTramitacao(hoje);
  if (!lista.length) {
    caixaAlertas.append(el("p", "Sem alerta de transicao hoje. A proxima revisao programada da escala e 20/01/2027.", "sem-alerta"));
  }
  for (const a of lista) caixaAlertas.append(el("p", a.texto, "alerta"));
}

function cartao(titulo, valor, nota) {
  const artigo = el("article", undefined, "jurisdicao");
  artigo.append(el("h3", titulo), el("p", valor, "jurisdicao-valor"));
  if (nota) artigo.append(el("p", nota, "jurisdicao-nota"));
  return artigo;
}

function renderMapa() {
  $("carregando-obrigacoes").hidden = true;
  const caixa = $("jurisdicoes");
  caixa.replaceChildren();
  if (!mapa) return;
  caixa.append(
    cartao("Regra da semana", mapa.fiscalizadorProvavel,
      mapa.autoridadeConfirmadaNaFonte
        ? "Confirmado na fonte da transicao."
        : "Confira acordo ou convencao da categoria antes de fechar a escala."),
    cartao("Fase e divisor", `${mapa.conselho}. ${mapa.papelAnpd}.`,
      "EC 141/2026 e Decreto 13.173/2026, conferidos em 31/12/2026."),
    cartao("Furo a evitar", mapa.sancaoNoticiada,
      `Risco estimado do perfil: ${mapa.exposicao}. Estimativa de conferencia, nao calculo de folha.`),
  );
  $("o-que-muda").textContent = `Proximo passo: ${mapa.oQueMudaSeTextoMudar}`;
}

function renderObrigacoes() {
  const corpo = $("corpo-obrigacoes");
  corpo.replaceChildren();
  $("vazio-obrigacoes").hidden = obrigacoes.length > 0;
  for (const o of obrigacoes) {
    const tr = el("tr");
    const frente = el("td");
    frente.append(el("strong", o.titulo));
    const relevanciaCelula = el("td");
    relevanciaCelula.append(el("span", o.relevancia === "media" ? "média" : o.relevancia, `relevancia relevancia-${o.relevancia}`));
    const quando = o.diasRestantes < 0 ? `há ${-o.diasRestantes} ${-o.diasRestantes === 1 ? "dia" : "dias"}` : `em ${o.diasRestantes} ${o.diasRestantes === 1 ? "dia" : "dias"}`;
    const prazo = el("td", `${formatarData(o.prazo)} (${quando})`);
    if (!o.prazoConfirmado) prazo.append(el("span", " revisão programada", "selo"));
    const acaoCelula = el("td");
    const botao = el("button", "Criar tarefa", "botao botao-pequeno");
    botao.type = "button";
    botao.addEventListener("click", () => criarTarefaDeObrigacao(o));
    acaoCelula.append(botao);
    tr.append(frente, relevanciaCelula, prazo, el("td", o.responsavelSugerido),
      el("td", o.acao), acaoCelula);
    corpo.append(tr);
  }
  const p = prontidao(tarefas, obrigacoes);
  $("resumo").replaceChildren(el("p",
    `${obrigacoes.length} conferencias da transicao, ${p.altas} de relevância alta, ` +
    `${p.altasCobertas} já com tarefa. Prontidão das tarefas: ${p.concluidas} ` +
    `de ${p.total} concluídas (${p.percentual}%).`));
}

function renderTarefas() {
  const lista = $("lista-tarefas");
  lista.replaceChildren();
  $("vazio-tarefas").hidden = tarefas.length > 0;
  for (const t of tarefas) {
    const li = el("li", undefined, `tarefa tarefa-${t.status}`);
    const texto = el("span",
      `${t.titulo} · prazo ${formatarData(t.prazo)} · ${t.responsavel ?? "sem responsável"} · ${t.status}`);
    const botao = el("button", t.status === "concluida" ? "Reabrir" : "Concluir", "botao botao-pequeno");
    botao.type = "button";
    botao.addEventListener("click", () => {
      t.status = t.status === "concluida" ? "aberta" : "concluida";
      registrar("tarefa.status", `${t.titulo} -> ${t.status}`);
      renderTarefas();
      renderObrigacoes();
    });
    li.append(texto, botao);
    lista.append(li);
  }
  const caixa = $("alertas");
  caixa.replaceChildren();
  for (const a of alertas(tarefas, hoje)) {
    const tarefa = tarefas.find((t) => t.id === a.tarefaId);
    caixa.append(el("p", `Alerta: ${tarefa?.titulo ?? a.tarefaId} (${a.tipo}, ${a.dias} dias).`, "alerta"));
  }
}

function renderTrilha() {
  const lista = $("lista-trilha");
  lista.replaceChildren();
  $("vazio-trilha").hidden = trilha.length > 0;
  for (const r of trilha) {
    lista.append(el("li", `#${r.seq} ${r.acao}: ${r.detalhe} [hash ${r.hash.slice(0, 12)}]`));
  }
}

function criarTarefaDeObrigacao(o) {
  const titulo = `Conferir: ${o.titulo}`.slice(0, 180);
  if (tarefas.some((t) => t.itemId === o.itemId && t.status !== "concluida")) {
    $("estado-tarefa").textContent = "Ja existe tarefa aberta para esta conferencia.";
    return;
  }
  tarefas.push({
    id: `demo-${tarefas.length + 1}-${o.itemId}`, titulo, prazo: o.prazo,
    responsavel: o.responsavelSugerido, itemId: o.itemId,
    relevancia: o.relevancia, status: "aberta",
  });
  registrar("tarefa.criada", titulo);
  renderTarefas();
  renderObrigacoes();
}

function baixar(nome, conteúdo, tipo) {
  const url = URL.createObjectURL(new Blob([conteúdo], { type: tipo }));
  const a = el("a");
  a.href = url;
  a.download = nome;
  a.click();
  URL.revokeObjectURL(url);
}

function desenhar(motivo) {
  try {
    const perfil = perfilAtual();
    mapa = mapaFiscalizacao(perfil);
    obrigacoes = derivarObrigacoes(perfil, FRENTES_SEMENTE, hoje);
    renderMapa();
    renderObrigacoes();
    $("estado-perfil").textContent =
      `Escala conferida para ${mapa.setor} no cenario "${mapa.cenario}".`;
    registrar("escala.conferida", `${motivo}: ${perfil.setor}/${perfil.uso}/${perfil.cenario}`);
  } catch {
    $("estado-perfil").textContent = "Perfil invalido. Confira setor, padrao de escala e cenario.";
  }
}

function iniciar() {
  // O HTML nasce pré-renderizado com o estado inicial (anti-CLS, AUD-04
  // 2026-12-22); limpar antes de repovoar para não duplicar opções.
  $("setor").replaceChildren();
  $("uso").replaceChildren();
  for (const s of SETORES) {
    const opcao = el("option", s.rotulo);
    opcao.value = s.id;
    $("setor").append(opcao);
  }
  for (const u of USOS) {
    const opcao = el("option", u.rotulo);
    opcao.value = u.id;
    $("uso").append(opcao);
  }
  renderCenarios();
  $("carregando-obrigacoes").hidden = false;
  desenhar("abertura");
  renderTarefas();
  renderTrilha();
  $("form-perfil").addEventListener("submit", (ev) => {
    ev.preventDefault();
    desenhar("formulário");
  });
  $("form-tarefa").addEventListener("submit", (ev) => {
    ev.preventDefault();
    try {
      const dados = validarTarefa({
        titulo: $("tarefa-título").value,
        prazo: $("tarefa-prazo").value,
        responsavel: $("tarefa-responsável").value,
      });
      tarefas.push({ id: `demo-manual-${tarefas.length + 1}`, ...dados, status: "aberta" });
      $("tarefa-título").setAttribute("aria-invalid", "false");
      $("tarefa-prazo").setAttribute("aria-invalid", "false");
      $("estado-tarefa").textContent = "Tarefa adicionada.";
      registrar("tarefa.criada", dados.titulo);
      renderTarefas();
      renderObrigacoes();
      ev.target.reset();
      $("tarefa-prazo").value = "2027-01-20";
    } catch {
      // WCAG 3.3.3: sugestao de correcao conhecida junto dos campos,
      // com o campo invalido marcado e focado.
      const titulo = $("tarefa-título");
      const prazo = $("tarefa-prazo");
      const tituloOk = titulo.value.trim().length >= 4;
      titulo.setAttribute("aria-invalid", tituloOk ? "false" : "true");
      prazo.setAttribute("aria-invalid", tituloOk ? "true" : "false");
      $("estado-tarefa").textContent = tituloOk
        ? "Tarefa inválida: informe um prazo válido, por exemplo 20/01/2027."
        : "Tarefa inválida: escreva um título com pelo menos 4 letras, por exemplo conferir as duas folgas.";
      (tituloOk ? prazo : titulo).focus();
    }
  });
  $("exportar-csv").addEventListener("click", () => {
    baixar("escala-42-sem-furo-preparacao.csv", exportarCsv(obrigacoes), "text/csv");
    registrar("exportação.csv", `${obrigacoes.length} conferencias`);
  });
  $("exportar-json").addEventListener("click", () => {
    baixar("escala-42-sem-furo-prova.json",
      JSON.stringify({ fonte: FONTE, mapa, obrigacoes, tarefas, trilha }, null, 2),
      "application/json");
    registrar("exportação.json", "prova exportada");
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("public/sw.js").catch(() => {});
  }
}

iniciar();
