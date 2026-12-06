# Leitura e carrossel

| Antes | Depois | Por quê |
|---|---|---|
| Lista miúda abaixo do preço | Cartão com preço, botão e formato | Agrupar a decisão e retirar repetição |
| “Veja como é estudar pelos mapas” | “Veja o material por dentro” | Descrever diretamente a demonstração |
| Páginas de 258px | 360px desktop; 88vw mobile, limite 400px | Ampliar o conteúdo educativo |
| Pausa por hover/clique e botão | Loop contínuo em CSS, sem pausa por interação | Comportamento pedido pelo usuário |
| Velocidade anterior 36px/s | Velocidade 72px/s (2×) | Rolagem mais rápida sem saltos |
| Textos extras de prévia sob o carrossel | Apenas título da ficha com número | Remover ruído visual |
| Cortes de cor retos entre seções | Dissolução de 56–72px entre os fundos | Dar continuidade ao percurso |

## Ritmo tipográfico
Nunito preservada. Tokens: parágrafos 1,5; subtítulos 1,25; títulos 1; título principal 0,9. Títulos recebem respiro no próprio bloco, sem overflow oculto. No mobile, textos de apoio principais entre 14 e 16px, com peso médio. Detalhes de preço agrupados no cartão em vez de frases soltas.

## Comunicação
Afirmação: preparação acessível e formato digital claro, sem culpar o candidato por dificuldade. Provocação: o comparador demonstra uma alternativa ao texto corrido sem alegar resultado garantido. Educação: carrossel grande e conteúdo explicado pelas próprias páginas. Redução de repetição entre introdução, preço e amostra. Prévia comercial permanece identificada no topo, FAQ e rodapé.

## Movimento
Dois grupos idênticos garantem loop sem salto. ResizeObserver ajusta a duração ao tamanho real da faixa (largura do grupo / 72). Hover e clique não alteram animation-play-state. A preferência de movimento reduzido do sistema continua respeitada: nesse modo a faixa fica estática e permite rolagem horizontal manual. Sem biblioteca extra.
