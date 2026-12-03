# Casinha Rosa · Chá e Café

Landing page da [Casinha Rosa](https://www.instagram.com/casinharosanatal/), casa de chá e café em Capim Macio, Natal/RN.
Feita em **Next.js 15 (App Router) + React 19**, com animações em **GSAP 3.13** (ScrollTrigger, SplitText, DrawSVG e MotionPath).

## Como rodar

Precisa do Node.js 18.18 ou mais recente.

```bash
npm install
npm run dev      # desenvolvimento em http://localhost:3000
npm run build    # build de produção
npm start        # serve o build de produção
```

## Publicar

O jeito mais simples é a [Vercel](https://vercel.com/new): importe o repositório do GitHub e clique em Deploy. Não precisa de nenhuma configuração ou variável de ambiente.

## Estrutura

```
app/
  layout.jsx          fontes (Fraunces + Figtree via next/font), título e descrição da página
  page.jsx            página inicial
  globals.css         todo o visual: cores, tipografia, layout e regras responsivas
  icon.svg            ícone da aba (o cupcake)
components/
  LandingPage.jsx     o conteúdo da página (textos, cardápio, passos, números)
  ReservaCalc.jsx     calculadora do chá da tarde (pessoas × R$ 60, monta a mensagem do WhatsApp)
lib/
  landing-motion.js   todas as animações e interações
public/img/           fotos (a do topo em WebP, 900 e 1600 px)
```

## Onde mexer

- **Textos, preços e itens do cardápio:** listas no topo de `components/LandingPage.jsx` (`CAPITULOS`, `DELICIAS`, `GELADOS`, `PASSOS`, `NUMEROS`).
- **Preço do Menu Mini e número do WhatsApp:** `components/ReservaCalc.jsx` e os links `WA_*` em `LandingPage.jsx`.
- **Cores:** variáveis no início de `app/globals.css` (`--rosa`, `--cereja`, `--choco`, `--azul`…).
- **Fotos:** substitua os arquivos em `public/img/` mantendo os nomes, ou troque os caminhos em `LandingPage.jsx`. Se trocar por fotos próprias, atualize os créditos no rodapé.

## Animações

- Abertura: toda em CSS. O cupcake se desenha, é pintado, a cereja estoura e a tela se abre a partir dela (clip-path). Leva cerca de 2 s e nunca espera o JavaScript carregar. Ao recarregar a página na mesma sessão, a abertura roda mais rápido. Quando o GSAP carrega a tempo, o título entra letra por letra (SplitText), e as animações de rolagem são montadas logo depois da abertura. O DrawSVG desenha o caminho da seção História.
- Topo: granulado em canvas que foge do mouse, título entrando letra por letra (SplitText com máscara), parallax na foto.
- História: seção fixa em que o caminho se desenha e o cupcake anda por ele (MotionPath), com o contador de capítulos.
- Delícias: carrossel horizontal guiado pela rolagem vertical (`containerAnimation`).
- Chá da tarde: celular recebendo a conversa de reserva passo a passo.
- Faixa de texto gigante, números contando do zero e fechamento com a cor cereja tomando a tela.
- Botões magnéticos, preenchimento no hover e barra de progresso de leitura.

Responsividade: testada de 320×568 a 2560×1440, incluindo celular deitado e tablets. Em telas com menos de 500 px de altura (celular deitado), as seções fixas viram versões soltas. Com "reduzir movimento" ativado no sistema, a página aparece completa e parada.

### Testes automatizados

Para inspecionar as animações pelo console ou com Playwright, gere o build com
`NEXT_PUBLIC_EXPOSE_GSAP=1 npm run build`, que expõe `window.gsap` e `window.ScrollTrigger`. No build normal, nada é exposto.

## Créditos

Informações reunidas do perfil [@casinharosanatal](https://www.instagram.com/casinharosanatal/).
Fotos ilustrativas do [Unsplash](https://unsplash.com/license): Bronty Woodard (mesa de chá e chá servido), allison griffith (cappuccino), Jeremy Yap (café), Anna Teodoro (xícara de chá), Orkun Orcan (carrotcake) e Sara Cervera (cupcakes).
