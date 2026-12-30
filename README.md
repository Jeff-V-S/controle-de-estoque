# Controle de estoque

Site da Masitech para controlar consumíveis, ferramentas e EPIs: entrada, saída por obra, aviso de estoque baixo e relatório do mês.

- `index.html`, `estilo.css` e `app.js`: telas do site
- `api/`: funções que conferem a senha e guardam os registros no banco Neon

Variáveis no Vercel: `SENHA` (senha do site, 8 caracteres ou mais) e `DATABASE_URL` (criada pelo Neon). A senha nunca fica no código. Trocar a `SENHA` e publicar de novo desconecta todo mundo.
