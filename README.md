# TripMind Landing

Landing page estática para apresentar o TripMind. A prévia alterna entre Início, Roteiro e Orçamento, com capturas reais do app. O simulador permite ajustar um orçamento de exemplo e ver o saldo mudar. O JavaScript anima a troca de telas, a entrada das seções e as camadas sobre o celular. As interações continuam disponíveis com a preferência de movimento reduzido.

## Abrir localmente

Abra `docs/index.html` no navegador. Os arquivos são servidos diretamente e a página funciona sem instalação de dependências.

Para testar via HTTP, execute a partir desta pasta:

```sh
python3 -m http.server 4174 --bind 127.0.0.1 --directory docs
```

Abra `http://localhost:4174`. O conteúdo fica em `docs/index.html`, os estilos em `docs/styles.css` e a troca de telas em `docs/preview.js`.

## Publicar no GitHub Pages

Em **Settings → Pages**, escolha **Deploy from a branch**, selecione `main` e `/docs` e salve. O Pages usa `docs/index.html` como página inicial.

## Imagens

As capturas de início e roteiro e o ícone vieram do repositório do aplicativo. A captura de orçamento foi extraída da Figura 24 do TCC. A paisagem ilustrativa ao lado do celular foi criada com a geração de imagens integrada e salva em `docs/assets/paisagem-rio.webp`.

Prompt usado:

> Use case: photorealistic-natural. Asset for the right-hand visual stage of the TripMind travel planning landing page. Create a premium editorial travel photograph, wide landscape 3:2. A realistic high viewpoint of Rio de Janeiro showing Sugarloaf Mountain and the curve of Botafogo Bay, calm teal-blue water, deep green headlands and tiny distant city buildings at peach-lilac morning light. Compose Sugarloaf and the clean skyline towards the RIGHT third, with lovely uninterrupted water and layered hills left for an overlaid phone. Natural atmospheric perspective and believable geography, shot like a polished travel magazine photograph. Saturated teal sea and muted violet shadows, rich natural color, no heavy filters. No text, no logo, no people in foreground, no device, no illustrations or borders.

O fundo cartográfico do topo foi criado com a geração de imagens integrada e salvo em `docs/assets/fundo-cartografico.webp`. O CSS preserva a área clara sob o texto e reposiciona o relevo em telas menores.

Prompt do fundo cartográfico:

> Use case: ads-marketing. Background plate for the hero of a premium Brazilian travel planner called TripMind. Generate a wide 3:2 or wider landscape cropped gracefully. Create an abstract, tactile aerial relief map of a coastline and islands. Fine flowing white and violet elevation contours trace broad sculpted lilac landforms, with a luminous mint turquoise lagoon and subtle tiny paper grain. A diagonal organic coast leads the eye upward on the RIGHT half. Lower and far-right terrain have sophisticated saturated lavender and turquoise shadows, with a few crisp, elegant contours. The LEFT half should remain near-white lavender, nearly flat with only faint lines and soft mist as quiet negative space behind very dark marketing typography. Soft studio light, contemporary travel editorial art direction, tactile layered topographic paper or satin ceramic, polished understated material depth. Palette: pale lavender #F4ECFF, lavender violet #9876EC, pale seafoam #B7F0DF, vivid mint #3ECFB2 as a small accent and plum shadows at right. The right-hand side is an atmospheric backdrop for a phone placed later, leave ample space and do not draw a phone. No text, no numbers, no compass, no labels, no logos, no frame, no people. Directional composition with a distinct right-side focal landform and quiet left half.
