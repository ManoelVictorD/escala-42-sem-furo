# Operação da Escala 42 Sem Furo

A ferramenta monta a escala da pequena empresa na jornada de 42
horas com duas folgas e aponta furo de cobertura antes da publicação.
Quem mantém cuida da página, do servidor local de conferência e da
regra do divisor 210, que substitui o 220 da jornada antiga.

## Subir página e servidor

A página sai pelo Pages. O servidor de conferência sobe com
`npm start` e responde as rotas de escala sem guardar dado de
funcionário. Antes de publicar, `npm test`, cobertura e o gate
visual rodam na raiz; escala de exemplo com furo conhecido tem que
continuar reprovando, senão a regra afrouxou sem ninguém perceber.

## Sinais de saúde

Monitoramento horário confere página e security.txt. Saúde da regra
é a fonte da jornada dentro da validade: o gate de frescor reprova
quando o recorte vence, porque escala montada com regra vencida gera
hora extra e passivo trabalhista. No servidor, rota de saúde verde e
inventário de rotas conferido contra o documento da API.

## Escala que passa com furo

Diagnóstico pelo desenho da semana: folga dupla contada em dias
separados, turno que cruza a meia-noite e pessoa contada em dois
postos ao mesmo tempo são os três furos que mais escapam. O núcleo em
`src/lib/escala.js` decide, a tela só mostra; caso relatado vira
teste com a semana desenhada antes da correção, sem nome de
funcionário real no repositório.

## Reverter sem bagunçar a semana

Rollback da página é republicar o commit anterior e avisar quem usa
que escala já impressa precisa ser conferida de novo. Rollback do
servidor é voltar o processo local à versão anterior. Não há banco
para restaurar: a escala vive no arquivo de quem montou, e a correção
de regra sai com nota clara do que mudou no divisor ou na folga.

## Contato e registro

Dúvida de regra trabalhista não se resolve por issue: a ferramenta
aponta o furo e quem decide é a empresa com sua contabilidade. O
mantenedor recebe relato de conta errada com a semana anonimizada,
responde com o teste que reproduz e registra a correção; dado de
funcionário nunca entra no repositório nem no relato público.
