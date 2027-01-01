// Mutacao dirigida: cada invariante abaixo mata um mutante conhecido do dominio.
import { FRENTES_SEMENTE, alertas, alertasTramitacao, derivarObrigacoes, mapaFiscalizacao, urgencia } from "../src/lib/fiscalizacao.js";
const base = { setor: "saude", uso: "interno", cenario: "substitutivo-avanca",
  dadosSensiveis: false, decideSobrePessoas: false, atendePublico: false, fornecedorExterno: false };
const casos = [
  ["urgencia critica vira normal", urgencia("2027-01-20", "2027-01-18").nivel === "critica"],
  ["encerrado vira critica", urgencia("2027-01-18", "2027-01-20").nivel === "encerrado"],
  ["setor sem nome ganha fiscalizador confirmado",
    mapaFiscalizacao(base).autoridadeConfirmadaNaFonte === false],
  ["transicao vigente some do mapa", mapaFiscalizacao(base).aindaNaoEhLei === false],
  ["alerta da transicao some perto do fim das 42 horas",
    alertasTramitacao("2027-11-20")[0].tipo === "transicao-proxima"],
  ["alerta de vencida some", alertas(
    [{ id: "1", titulo: "A", prazo: "2026-12-01", responsavel: "DPO", status: "aberta" }],
    "2026-12-22").some((a) => a.tipo === "vencida")],
  ["frentes somem da preparacao",
    derivarObrigacoes(base, FRENTES_SEMENTE, "2026-12-22").length === 6],
];
const thresholds = { break: 100 };
let mortos = 0;
for (const [nome, ok] of casos) { console.log(`${ok ? "MORTO" : "VIVO"}: ${nome}`); if (ok) mortos += 1; }
console.log(`mutacao dirigida: ${mortos}/${casos.length} mortos (break 100%)`);
if ((mortos / casos.length) * 100 < thresholds.break) process.exit(1);
