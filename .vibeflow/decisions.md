# Decision Log
> Newest first. Updated automatically by the architect agent.

## 2026-12-18 — Redesign visual e lógica genérica da pirâmide
- **Decisão:** gerar a pirâmide em JS a partir de `ROWS` (matriz `cells[row][position]`), recalcular as diferenças de baixo para cima a cada digitação e travar os quadrados calculados; derivar números usados/repetidos recontando o DOM; validar também a regra da diferença.
- **Motivo:** a versão feita à mão tinha um bloco por quadrado, casava ids por substring (bug de queda entre blocos), não validava a diferença e não devolvia números à lista.
- **Visual:** manteve o azul original como cor base (uma paleta areia/terracota foi testada e rejeitada pelo autor), layout em cartões responsivo, destaques ao vivo e animação ao resolver. Textos reescritos em pt-BR.
