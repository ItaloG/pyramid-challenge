# Desafio Pirâmide

Um quebra-cabeça de lógica que roda no navegador: preencha uma pirâmide de 15 quadrados com os números de 1 a 15, sem repetir, de forma que cada quadrado seja a diferença entre os dois logo abaixo dele.

## Como jogar

1. Digite números nos quadrados da pirâmide.
2. Quando os dois quadrados de baixo estiverem preenchidos, o de cima é calculado sozinho (a diferença entre eles) e fica travado.
3. Cada número de 1 a 15 só pode aparecer uma vez. A lista "Números" mostra quais já foram usados e quais estão repetidos.
4. Clique em **Verificar** para conferir a solução, ou em **Limpar** para recomeçar.

Dica: como tudo é calculado de baixo para cima, basta escolher bem a linha de baixo.

<details>
<summary>Ver uma solução (spoiler)</summary>

Linha de baixo: `6 14 15 3 13`

```
        5
      4   9
    7  11   2
  8   1  12  10
6  14  15   3  13
```

</details>

## Como rodar

Não há dependências nem build. Abra o `index.html` no navegador, ou sirva a pasta com qualquer servidor estático:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Testes

O teste em `tests/solutions.test.js` conta, por força bruta, quantas pirâmides resolvidas existem: testa todas as 360.360 linhas de baixo possíveis e confirma que só há **2 soluções**, uma o espelho da outra. Roda com o executor de testes do próprio Node, sem instalar nada:

```bash
node --test
```

## Estrutura

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Estrutura fixa da página: cabeçalho, formulário, botões e painel de regras. |
| `index.js` | Gera a pirâmide e a lista de números, calcula as diferenças, destaca erros e valida a solução. |
| `index.css` | Visual: paleta em variáveis CSS, layout responsivo e animação de vitória. |
| `tests/solutions.test.js` | Conta as soluções possíveis e confere que são exatamente 2. |
| `favicon.svg`, `apple-touch-icon.png` | Ícone do site (aba do navegador e tela inicial do celular). |

O tamanho da pirâmide vem da constante `ROWS` em `index.js` (5 linhas, 15 números). Se ela mudar, ajuste também os textos do `index.html` que citam "15".

## Tecnologias

HTML, CSS e JavaScript puros, sem frameworks. A única fonte externa é a Karla, do Google Fonts.
