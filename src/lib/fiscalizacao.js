// Escala 42 Sem Furo: regras puras da transicao de jornada, sem rede nem DOM.
// Fonte: EC 141/2026 e Decreto 13.173/2026, conferidos em 31/12/2026.
// Ate 15/12/2026: 44h, 1 folga, divisor 220. De 16/12/2026 a 15/12/2027:
// 42h, 2 folgas de 24h, divisor 210. Desde 16/12/2027: 40h, divisor 200.
// Acordo, convencao e regime especial pedem conferencia propria.

export const FONTE = Object.freeze({
  projeto: "EC 141/2026 e Decreto 13.173/2026 (jornada de 42 horas)",
  parecerApresentadoEm: "2026-12-16",
  parecerApresentadoAte: "2026-12-17",
  votacaoRemarcadaPara: "2027-12-16",
  registradoEm: "2026-12-31",
  validadeAte: "2027-12-15",
  fontes: "EC 141/2026 e Decreto 13.173/2026, conferidos em dezembro de 2026",
  aindaNaoEhLei: false,
  aviso:
    "Transicao conferida: ate 15/12/2026, 44 horas e 1 folga, divisor 220; de 16/12/2026 a 15/12/2027, 42 horas, 2 folgas remuneradas de 24 horas, uma preferencialmente no domingo, divisor 210, sem reducao salarial; desde 16/12/2027, 40 horas e divisor 200. Acordo, convencao e regime especial pedem conferencia propria. Nao e parecer juridico.",
});

export const SETORES = Object.freeze([
  { id: "telecomunicacoes", rotulo: "Comercio e varejo",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "financeiro", rotulo: "Servicos e atendimento",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "saude", rotulo: "Saude e cuidado",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "energia", rotulo: "Industria e producao",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "transporte", rotulo: "Transporte e logistica",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "educacao", rotulo: "Educacao",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "comercio", rotulo: "Escritorio e administrativo",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "tecnologia", rotulo: "Tecnologia e suporte",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "setor-publico", rotulo: "Setor publico",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
  { id: "geral", rotulo: "Outro ou ainda nao sei",
    autoridade: "Regra da transicao 42 horas a confirmar em acordo ou convencao da categoria",
    autoridadeConfirmada: false },
]);

export const USOS = Object.freeze([
  { id: "atendimento", rotulo: "Escala 5x2 com duas folgas" },
  { id: "decisao", rotulo: "Escala 6x1 antiga, ainda sem ajuste" },
  { id: "biometria", rotulo: "Turnos com domingo trabalhado" },
  { id: "conteudo", rotulo: "Cobertura minima por turno" },
  { id: "produto", rotulo: "Jornada de 8h24 em cinco dias" },
  { id: "interno", rotulo: "Escala administrativa de segunda a sexta" },
]);

export const CENARIOS = Object.freeze([
  { id: "substitutivo-avanca", rotulo: "Transicao 42 horas vigente",
    descricao: "De 16/12/2026 a 15/12/2027: 42 horas semanais, duas folgas remuneradas de 24 horas, uma preferencialmente no domingo, divisor 210 e sem reducao salarial.",
    oQueMuda: "Monte a escala com duas folgas, confira a cobertura minima por turno e recalcule a hora com divisor 210 antes de publicar." },
  { id: "texto-muda", rotulo: "Acordo ou convencao da categoria",
    descricao: "Acordo coletivo, convencao coletiva e regime especial podem detalhar a aplicacao na categoria: confira o texto vigente antes de fechar a escala.",
    oQueMuda: "Guarde a conferencia da convencao junto da escala: quem conferiu, quando e qual clausula sustenta cada folga e cada divisor." },
  { id: "nao-avanca", rotulo: "Escala antiga 6x1 ainda em uso",
    descricao: "Escala 6x1 com divisor 220 e uma folga e o desenho anterior a 16/12/2026: manter esse desenho na transicao gera furo de folga e de divisor.",
    oQueMuda: "Nao publique a escala antiga: refaca a semana com duas folgas, ajuste a cobertura e recalcule a folha com divisor 210." },
]);

const TODOS_SETORES = SETORES.map((s) => s.id);

// Conferencias da transicao. Prazo aqui e data de revisao da escala,
// declarada como revisao programada, nao prazo legal inventado.
export const FRENTES_SEMENTE = Object.freeze([
  { id: "tramitacao", titulo: "Virada da transicao: 42 horas e duas folgas desde 16/12/2026",
    tipo: "tramitacao", encerraEm: "2027-01-10", encerramentoConfirmado: true,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Conferir se a escala vigente ja tem duas folgas de 24 horas e registrar fonte e data da conferencia.",
    responsavelSugerido: "RH ou responsavel pela escala" },
  { id: "conselho", titulo: "Divisor 210 no calculo da hora e da folha",
    tipo: "orgao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Recalcular valor da hora, horas extras e adicionais com divisor 210, sem reducao salarial.",
    responsavelSugerido: "Folha de pagamento" },
  { id: "anpd-secretaria", titulo: "Domingo preferencial na folga semanal",
    tipo: "orgao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Separar quem folga no domingo de quem folga em outro dia e registrar a preferencia cumprida por pessoa.",
    responsavelSugerido: "RH ou responsavel pela escala" },
  { id: "fiscalizacao-setorial", titulo: "Cobertura minima por turno sem furo",
    tipo: "fiscalizacao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Contar pessoas por turno depois das duas folgas e apontar o dia e o turno com furo antes de afixar a escala.",
    responsavelSugerido: "Gestor da operacao" },
  { id: "multa", titulo: "Hora extra e adicional recalculados na transicao",
    tipo: "sancao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Estimar o impacto do divisor novo na folha e priorizar quem mais faz hora extra; numero e conferencia interna, nao promessa de economia.",
    responsavelSugerido: "Financeiro com RH" },
  { id: "inventario", titulo: "Inventario da equipe, turnos e folgas (serve em todo cenario)",
    tipo: "preparacao", encerraEm: "2027-01-20", encerramentoConfirmado: false,
    temaConfirmado: true, setores: TODOS_SETORES,
    acaoSugerida: "Listar cada pessoa, turno, folgas e regime especial; sem inventario nao ha escala confiavel.",
    responsavelSugerido: "RH com as areas" },
]);

const DATA_RE = /^\d{4}-\d{2}-\d{2}$/;

export function diasEntre(deISO, ateISO) {
  if (!DATA_RE.test(deISO) || !DATA_RE.test(ateISO)) throw new TypeError("data_invalida");
  const de = Date.parse(`${deISO}T00:00:00Z`);
  const ate = Date.parse(`${ateISO}T00:00:00Z`);
  if (Number.isNaN(de) || Number.isNaN(ate)) throw new TypeError("data_invalida");
  return Math.round((ate - de) / 86400000);
}

export function urgencia(encerraEm, hojeISO) {
  const dias = diasEntre(hojeISO, encerraEm);
  if (dias < 0) return { nivel: "encerrado", dias };
  if (dias <= 7) return { nivel: "critica", dias };
  if (dias <= 21) return { nivel: "alta", dias };
  return { nivel: "normal", dias };
}

export function validarPerfil(perfil) {
  if (!perfil || typeof perfil !== "object") throw new TypeError("perfil_invalido");
  if (!TODOS_SETORES.includes(perfil.setor)) throw new TypeError("setor_invalido");
  if (!USOS.some((u) => u.id === perfil.uso)) throw new TypeError("uso_invalido");
  if (!CENARIOS.some((c) => c.id === perfil.cenario)) throw new TypeError("cenario_invalido");
  for (const campo of ["dadosSensiveis", "decideSobrePessoas", "atendePublico", "fornecedorExterno"]) {
    if (typeof perfil[campo] !== "boolean") throw new TypeError(`perfil_${campo}`);
  }
  return perfil;
}

export function mapaFiscalizacao(perfil) {
  validarPerfil(perfil);
  const setor = SETORES.find((s) => s.id === perfil.setor);
  const cenario = CENARIOS.find((c) => c.id === perfil.cenario);
  const impacto = (perfil.decideSobrePessoas ? 2 : 0) + (perfil.dadosSensiveis ? 2 : 0)
    + (perfil.atendePublico ? 1 : 0) + (perfil.fornecedorExterno ? 1 : 0)
    + (["decisao", "biometria"].includes(perfil.uso) ? 2 : 0);
  return {
    setor: setor.rotulo,
    uso: USOS.find((u) => u.id === perfil.uso).rotulo,
    cenario: cenario.rotulo,
    fiscalizadorProvavel: perfil.cenario === "nao-avanca"
      ? "Escala antiga 6x1: refazer com duas folgas e divisor 210 antes de publicar"
      : setor.autoridade,
    autoridadeConfirmadaNaFonte: setor.autoridadeConfirmada && perfil.cenario !== "nao-avanca",
    conselho: perfil.cenario === "nao-avanca"
      ? "Desenho anterior a 16/12/2026 nao vale para a semana atual"
      : "Transicao de 16/12/2026 a 15/12/2027: 42 horas e duas folgas",
    papelAnpd: perfil.cenario === "nao-avanca"
      ? "Divisor antigo 220 precisa sair da folha"
      : "Divisor 210, uma folga preferencialmente no domingo",
    sancaoNoticiada: "Furo de cobertura e folga faltando aparecem antes da folha fechar: corrija a semana, nao o espelho de ponto",
    exposicao: impacto >= 5 ? "alta" : impacto >= 3 ? "media" : "baixa",
    oQueMudaSeTextoMudar: cenario.oQueMuda,
    aindaNaoEhLei: false,
    fonte: `${FONTE.fontes}; transicao de 16/12/2026 a 15/12/2027, conferida em 31/12/2026`,
  };
}

function relevancia(item, perfil) {
  let pontos = item.setores.includes(perfil.setor) ? 2 : 0;
  if (item.id === "fiscalizacao-setorial") {
    if (perfil.decideSobrePessoas) pontos += 2;
    if (perfil.atendePublico) pontos += 1;
  }
  if (item.id === "multa" && perfil.decideSobrePessoas) pontos += 2;
  if (item.id === "inventário" && perfil.fornecedorExterno) pontos += 2;
  if (item.id === "anpd-secretaria" && perfil.dadosSensiveis) pontos += 2;
  if (!item.temaConfirmado) pontos = Math.min(pontos, 2);
  if (pontos >= 4) return "alta";
  if (pontos >= 2) return "media";
  return "baixa";
}

export function derivarObrigacoes(perfil, itens, hojeISO) {
  validarPerfil(perfil);
  if (!Array.isArray(itens)) throw new TypeError("itens_invalidos");
  return itens.map((item) => {
    const u = urgencia(item.encerraEm, hojeISO);
    return {
      itemId: item.id, titulo: item.titulo,
      relevancia: relevancia(item, perfil),
      prazo: item.encerraEm, prazoConfirmado: Boolean(item.encerramentoConfirmado),
      urgencia: u.nivel, diasRestantes: u.dias,
      responsavelSugerido: item.responsavelSugerido, acao: item.acaoSugerida,
      temaConfirmado: Boolean(item.temaConfirmado),
      natureza: "conferencia da transicao, com fonte e data",
    };
  }).sort((a, b) => a.diasRestantes - b.diasRestantes || a.titulo.localeCompare(b.titulo));
}

export function alertasTramitacao(hojeISO) {
  const dias = diasEntre(hojeISO, FONTE.votacaoRemarcadaPara);
  const lista = [];
  if (dias < 0) lista.push({ tipo: "transicao-vencida-conferir", dias,
    texto: "A fase de 42 horas terminou: confira a fase de 40 horas e o divisor 200 antes de publicar a escala." });
  else if (dias <= 30) lista.push({ tipo: "transicao-proxima", dias,
    texto: `A fase de 42 horas termina em ${dias} dias: prepare a escala de 40 horas e o divisor 200.` });
  const validade = diasEntre(hojeISO, FONTE.validadeAte);
  if (validade <= 30 && validade >= 0) lista.push({ tipo: "fonte-vencendo", dias: validade,
    texto: `O recorte da fonte vence em ${validade} dias; revise a transicao antes de usar o mapa.` });
  return lista;
}

export function validarItem(item) {
  if (!item || typeof item !== "object") throw new TypeError("item_invalido");
  const titulo = String(item.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(item.encerraEm ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", item.encerraEm);
  const setores = Array.isArray(item.setores)
    ? item.setores.filter((s) => TODOS_SETORES.includes(s)) : [];
  return {
    titulo,
    tipo: ["tramitacao", "orgao", "fiscalizacao", "sancao", "preparacao", "outro"].includes(item.tipo)
      ? item.tipo : "outro",
    encerraEm: item.encerraEm,
    encerramentoConfirmado: Boolean(item.encerramentoConfirmado),
    temaConfirmado: Boolean(item.temaConfirmado),
    setores: setores.length ? setores : TODOS_SETORES,
    acaoSugerida: String(item.acaoSugerida ?? "").trim().slice(0, 400)
      || "Avaliar o impacto no mapa da empresa e registrar a decisão.",
    responsavelSugerido: String(item.responsavelSugerido ?? "").trim().slice(0, 80)
      || "Jurídico ou DPO",
    fonte: String(item.fonte ?? "").trim().slice(0, 200) || null,
  };
}

export function validarTarefa(tarefa) {
  if (!tarefa || typeof tarefa !== "object") throw new TypeError("tarefa_invalida");
  const titulo = String(tarefa.titulo ?? "").trim();
  if (titulo.length < 4 || titulo.length > 180) throw new TypeError("titulo_invalido");
  if (!DATA_RE.test(tarefa.prazo ?? "")) throw new TypeError("prazo_invalido");
  diasEntre("2026-01-01", tarefa.prazo);
  return {
    titulo, prazo: tarefa.prazo,
    responsavel: String(tarefa.responsavel ?? "").trim().slice(0, 80) || null,
    itemId: String(tarefa.itemId ?? "").trim().slice(0, 80) || null,
    relevancia: ["alta", "media", "baixa"].includes(tarefa.relevancia)
      ? tarefa.relevancia : "media",
  };
}

export function alertas(tarefas, hojeISO) {
  const lista = [];
  for (const t of tarefas) {
    if (t.status === "concluida") continue;
    const u = urgencia(t.prazo, hojeISO);
    if (u.nivel === "encerrado") lista.push({ tarefaId: t.id, tipo: "vencida", dias: u.dias });
    else if (u.nivel === "critica") lista.push({ tarefaId: t.id, tipo: "vence-em-7-dias", dias: u.dias });
    if (!t.responsavel) lista.push({ tarefaId: t.id, tipo: "sem-responsavel", dias: u.dias });
  }
  return lista.sort((a, b) => a.dias - b.dias);
}

export function prontidao(tarefas, obrigacoes) {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.status === "concluida").length;
  const altas = obrigacoes.filter((o) => o.relevancia === "alta").length;
  const cobertas = new Set(tarefas.filter((t) => t.itemId).map((t) => t.itemId));
  const altasCobertas = obrigacoes.filter(
    (o) => o.relevancia === "alta" && cobertas.has(o.itemId)).length;
  const percentual = total === 0 ? 0 : Math.round((concluidas / total) * 100);
  return { total, concluidas, percentual, altas, altasCobertas };
}

export function deduplicarTarefas(tarefas) {
  const vistos = new Set();
  return tarefas.filter((t) => {
    const chave = `${t.itemId ?? ""}|${t.titulo.trim().toLowerCase()}|${t.prazo}`;
    if (vistos.has(chave)) return false;
    vistos.add(chave);
    return true;
  });
}

export function hashTexto(texto) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < texto.length; i += 1) {
    const ch = texto.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
}

export function registrarEvento(trilha, evento) {
  const anterior = trilha.length ? trilha[trilha.length - 1].hash : "inicio";
  const registro = {
    seq: trilha.length + 1, em: evento.em,
    ator: String(evento.ator ?? "sistema").slice(0, 80),
    acao: String(evento.acao ?? "").slice(0, 120),
    detalhe: String(evento.detalhe ?? "").slice(0, 300), anterior,
  };
  registro.hash = hashTexto(JSON.stringify(registro));
  return [...trilha, registro];
}

export function verificarTrilha(trilha) {
  let anterior = "inicio";
  for (const registro of trilha) {
    if (registro.anterior !== anterior) return false;
    const { hash, ...resto } = registro;
    if (hashTexto(JSON.stringify(resto)) !== hash) return false;
    anterior = hash;
  }
  return true;
}

function celulaCsv(valor) {
  const texto = String(valor ?? "");
  const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
  return `"${seguro.replaceAll('"', '""')}"`;
}

export function exportarCsv(obrigacoes) {
  const cabecalho = ["item", "titulo", "relevancia", "prazo_revisao", "prazo_confirmado",
    "urgencia", "responsavel_sugerido", "acao", "natureza"];
  const linhas = obrigacoes.map((o) => [o.itemId, o.titulo, o.relevancia, o.prazo,
    o.prazoConfirmado ? "sim" : "não", o.urgencia, o.responsavelSugerido, o.acao, o.natureza]
    .map(celulaCsv).join(";"));
  return [cabecalho.join(";"), ...linhas].join("\n") + "\n";
}

export function formatarData(iso) {
  if (!DATA_RE.test(iso ?? "")) return "data a confirmar";
  const [ano, mes, dia] = iso.split("-");
  return `${dia}/${mes}/${ano}`;
}
