// Nucleo da escala 42 sem furo: transicao da jornada conferida em
// dezembro de 2026 (EC 141/2026 e Decreto 13.173/2026). Ate
// 15/12/2026: 44h, 1 folga, divisor 220. De 16/12/2026 a 15/12/2027:
// 42h, 2 folgas remuneradas de 24h, uma preferencialmente no
// domingo, divisor 210, sem reducao salarial; transicao permite
// 5 dias de 8h24. Desde 16/12/2027: 40h, 2 folgas, divisor 200.
export function regimeNaData(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) throw new TypeError("data_invalida");
  if (iso <= "2026-12-15") return { horasSemana: 44, folgas: 1, divisor: 220, rotulo: "44 horas, 1 folga" };
  if (iso <= "2027-12-15") return { horasSemana: 42, folgas: 2, divisor: 210, rotulo: "42 horas, 2 folgas" };
  return { horasSemana: 40, folgas: 2, divisor: 200, rotulo: "40 horas, 2 folgas" };
}
export function valorHora(salarioCentavos, iso) {
  if (!Number.isInteger(salarioCentavos) || salarioCentavos <= 0) throw new TypeError("salario_invalido");
  return Math.round(salarioCentavos / regimeNaData(iso).divisor);
}
export function conferirSemana(dias) {
  // dias: array de 7 com minutos trabalhados ou null para folga.
  if (!Array.isArray(dias) || dias.length !== 7) throw new TypeError("semana_invalida");
  const minutos = dias.reduce((s, d) => s + (d || 0), 0);
  const folgas = dias.filter((d) => !d).length;
  return {
    minutos, horas: minutos / 60, folgas,
    dentroDe42: minutos <= 42 * 60, duasFolgas: folgas >= 2,
    ok: minutos <= 42 * 60 && folgas >= 2,
  };
}
export function coberturaMinima(pessoasPorDia, minimo) {
  if (!Array.isArray(pessoasPorDia) || pessoasPorDia.length !== 7) throw new TypeError("cobertura_invalida");
  return pessoasPorDia.map((n, i) => ({ dia: i, pessoas: n, furo: n < minimo }));
}
