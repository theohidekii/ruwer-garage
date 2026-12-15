# Análise da edição das fotos do site Ruwer Garage

Este arquivo descreve o tratamento visual das fotos que já estão no site, para aplicar o mesmo padrão nas fotos novas.

## 1. Padrão geral (o que une as fotos)

- **Estilo editorial, de revista ou de campanha esportiva**, não de catálogo.
- **Contraste alto** nos pretos, com sombras bem fundas.
- **Vermelho como cor de destaque**: a marca usa vermelho (R, "Motorsport", pinças de freio). Nas fotos, o vermelho aparece nos carros, nas luzes e no fundo.
- **Grão sutil e textura de filme**, principalmente nas fotos de pessoas (`dono.jpg`, `filtro.jpg`, `logo.jpg`).
- **Cortes diagonais brancos**: nas fotos compostas (`dono.jpg`, `filtro.jpg`), uma faixa branca diagonal separa dois ou três recortes. É a assinatura visual do site.
- **Pessoas em tons quentes**, com pele levemente avermelhada e sombra fria no fundo.
- **Fundo escuro e neutro** quando há carro em destaque, com reflexo no chão.
- **Logo da Ruwer em algumas fotos**: aparece sobre o carro, no capô ou na lateral.

## 2. Foto por foto

| Arquivo | Tamanho (px) | Tipo | Edição observada |
|---|---|---|---|
| `dono.jpg` | 1080 x 1440 (retrato) | Montagem com 3 recortes, pessoa + motor | Vermelho forte no motor, pele quente, grão, faixa branca diagonal. Mais agressiva. |
| `filtro.jpg` | 1080 x 1440 (retrato) | Montagem com 2 recortes, pessoa + filtro | Mesmo padrão do `dono.jpg`: vermelho de fundo, sombra escura, grão, faixa diagonal. |
| `logo.jpg` | (composição) | Mãos no motor com marca | Mesmo tratamento de grão e vermelho. |
| `engine.webp` | 1150 x 440 (panorâmica) | Mãos no motor vermelho | Tratamento mais limpo, sem grão marcado, tons naturais com vermelho do carro. Foto mais "real". |
| `res-f30.webp` | 1100 x 825 | BMW F30 no dinamômetro com logo | Aparência de render ou foto muito tratada, com logo aplicado. Luz de estúdio, chão limpo. |
| `hero-bmw.webp` | 1672 x 941 (paisagem) | BMW cinza com adesivagem | Aparência de render: fundo com pontos LED, faixas vermelha e branca, fumaça, chão molhado com reflexo. |
| `oficina-e36.webp` | 1440 x 960 | Carros BMW clássicos na oficina | Luz quente de lâmpadas, chão cinza polido, cores saturadas. Aparência de render ou composição. |

## 3. Receita para aplicar nas fotos novas

Use Lightroom, Photoshop, Snapseed ou app equivalente. Ordem sugerida:

**Passo 1: Enquadramento e proporção**
- Corte para a proporção do lugar no site:
  - Capa do hero e fotos de largura: **paisagem 16:9** (ex.: 1672 x 941).
  - Cards de serviço e ph-box: **retrato 3:4** (ex.: 1080 x 1440) ou quadrado.
  - Galeria: varia, mas mantenha o carro centralizado ou na regra dos terços.

**Passo 2: Cor base**
- Temperatura levemente quente (+5 a +10 de temperatura).
- Vermelho com saturação alta (+15 a +25 em vermelho/magenta), mas sem estourar.
- Verde e azul levemente dessaturados, para o vermelho se destacar.

**Passo 3: Contraste e sombras**
- Contraste médio a alto (+15 a +25).
- Pretos mais fundos (sombras -20 a -35).
- Brilhos sem estourar (realces -10 a -20 se a foto estiver clara demais).

**Passo 4: Textura e grão**
- Grão de filme sutil (quantidade 10 a 20, tamanho médio). Não exagerar, o grão é apenas um toque.
- Clareza leve (+10) para destacar a textura do motor.

**Passo 5: Vinheta**
- Vinheta escura nas bordas (-15 a -25), para focar no centro.

**Passo 6: Composição (opcional)**
- Faixa branca diagonal (2 a 4 px) entre dois recortes, nas montagens.
- Logo da Ruwer no canto ou sobre o carro, na mesma cor branca ou vermelha da marca.

**Passo 7: Exportação**
- Formato: **WebP**, qualidade 80 a 85.
- Largura máxima: **1600 px** para fotos de paisagem, **1080 px** para retrato.
- Peso alvo: **até 250 KB** por imagem, para o site carregar rápido.

## 4. Observação importante

Algumas fotos do site (`res-f30.webp`, `hero-bmw.webp`, `oficina-e36.webp`) têm aparência de **imagem gerada por IA ou render**, não de foto real da oficina. Isso pode confundir o cliente, porque o site é de uma oficina real.

Recomendação: para as fotos novas, use **fotos reais** da oficina, dos carros e da equipe. Você pode aplicar a mesma edição nelas. O resultado vai ficar coerente e transmitir confiança.

## 5. Checklist rápido (para cada foto nova)

- [ ] Proporção correta para o lugar no site
- [ ] Vermelho destacado, sem estourar
- [ ] Pretos fundos, sem perder detalhes
- [ ] Grão leve
- [ ] Vinheta suave
- [ ] Exportado em WebP, até 1600 px e até 250 KB
- [ ] Logo aplicado, se for foto de destaque
