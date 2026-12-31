# Escala 42 Sem Furo

Monte a escala da PME na jornada de 42 horas com duas folgas: confira horas, folgas, divisor 210 e furo de cobertura antes de publicar a escala.

**Demo:** https://manoelvictord.github.io/escala-42-sem-furo/

## A dor

Jornada de 42 horas com duas folgas vale desde 16/12/2026 e PME ainda monta escala 6x1 com divisor 220.

Fonte e data: Emenda Constitucional 141/2026 e Decreto 13.173/2026: 42 horas e duas folgas de 16/12/2026 a 15/12/2027, divisor 210, 40 horas e divisor 200 desde 16/12/2027, conferidos em 31/12/2026.

## O que faz

Servico web local com API: cadastre equipe, turnos e folgas, valide limite semanal, duas folgas de 24 horas, domingo preferencial, cobertura minima por turno e valor da hora com divisor certo, com relatorio exportavel.

## Como usar

Abra a demo, monte a semana da equipe e corrija os furos apontados antes de afixar a escala.

## Limites honestos

Nao substitui convencao coletiva, acordo coletivo nem orientacao trabalhista. Regimes especiais como 12x36 entram como aviso de conferencia, nao como validacao completa.

Ferramenta educativa e gratuita, sem vinculo com orgao publico ou empresa citada. Nao coleta dados, nao pede senha e nao substitui orientacao profissional do caso concreto. Fatos conferidos em 31/12/2026; frescor dos dados ate 28/02/2027, com gate que falha ao vencer.

## Seguranca

Baseline de seguranca do programa aplicada integralmente: CSP restritiva, sem innerHTML com dado externo, testes unitarios, de integracao, fuzz, mutacao quando aplicavel, gate visual com console silencioso e axe, CodeQL, Semgrep, gitleaks, trufflehog, Scorecard, SBOM e protecao da branch main com checks obrigatorios. Modelo de ameacas em `THREAT-MODEL.md`.

Tripwire de deteccao (A49): https://canarytokens.com/feedback/6uwtj0w5h7ux7dfwaq0iwvqb7/submit.aspx

## Licenca

MIT. Autor: Manoel Victor Duarte.

Matriz de testes: docs/MATRIZ-TESTES.md
