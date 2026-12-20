# Bedroom — Planta Editor

Miniapp estático para experimentar a disposição de móveis de um quarto com escritório.
A geometria usa centímetros, sem dependências externas, backend ou envio das configurações a servidores.

## Recursos

- Planta SVG de 635 × 275 cm, quarto de 400 × 275 cm e escritório de 235 × 275 cm. Portas P1 e P2 de 80 cm e P3 de 75 cm.
- Arraste com mouse ou toque, encaixe na grade (1, 5, 10 ou 20 cm) e alinhamento com paredes e bordas dos móveis.
- Rotação de 90°, edição de dimensões e coordenadas numéricas, desfazer e restaurar.
- Modelo inicial com queen, beliche de 98 × 198 cm (escada reta sem projeção externa), guarda-roupas branco de 105 × 40 cm, tapetes e TV LED.
- Inclusão de mesa de desenvolvimento, cadeira, mesa em L de 150 × 120 cm com profundidade de 40 cm no braço de 150 cm e 50 cm no de 120 cm e outros objetos.
- Aviso de sobreposição geométrica, exportação SVG e importação/exportação de projeto JSON.

As posições iniciais são estimativas a partir da planta ilustrada. A ferramenta indica interseções, não certifica circulação, acessibilidade nem medidas de obra. Valide as folgas dos móveis, das portas e da escada.

## Executar localmente

Abra `index.html` em um navegador moderno ou sirva o diretório com um servidor HTTP.
Não é necessário instalar dependências.

```bash
npm test
npm run build
```

O build copia a aplicação e a planta vetorial para `dist/`. Os testes verificam inicialização, dimensões, rotação, undo, arraste simulado com snapping, adição, remoção e exportação.

## GitHub Pages

1. Crie um repositório público na sua conta e envie os arquivos para a branch `main`.
2. No repositório, entre em **Settings → Pages** e escolha **GitHub Actions** como Source.
3. Execute o workflow **Build and deploy GitHub Pages** em Actions, se não tiver sido disparado automaticamente. Cada push em `main` futuramente atualiza o site.
4. O endereço padrão será `https://<conta>.github.io/<repositorio>/`.

A aplicação exporta a planta do momento localmente; não modifica o repositório.
