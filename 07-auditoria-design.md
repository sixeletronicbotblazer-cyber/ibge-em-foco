# Auditoria da versão revisada

## Visual

Referência do usuário aplicada: hero com composição à esquerda e preço à direita, títulos arredondados, carrossel de internas, bônus horizontais compactos e imagem completa no topo da oferta. A composição final usa capa principal alta e central, iPad à frente, celular e folhas soltas. Os agrupamentos de livros rejeitados foram substituídos.

As quatro internas novas apresentam ilustrações e composições específicas por tema. Capas dos bônus preservadas. Cinco materiais e dois bônus sincronizados no hero, conteúdo, oferta e FAQ.

## Validação

- Build Vite concluída.
- Zero erros de JavaScript observados.
- Testadas larguras 1440, 1280, 768, 430, 375 e 320px, sem overflow horizontal.
- Carrossel com movimento contínuo a 2×, sem pausa por hover/clique ou botão; sem ampliação.
- Comparador arrastável testado.
- Sumário e FAQ nativos funcionando.
- CTA de compra sem checkout abre aviso; Escape fecha a janela.
- HTML único: 16 instâncias de imagens carregadas, zero quebradas e nenhuma requisição HTTP externa.

## Lighthouse mobile local

- performance: 81/100
- accessibility: 100/100
- best-practices: 100/100
- seo: 66/100
- LCP: 5.2 s
- CLS: 0
- Transferência: Total size was 2,168 KiB

SEO limitado deliberadamente por noindex/robots da prévia. Cache de hospedagem ainda depende da publicação. As notas são desta execução local, não garantia em outra conexão. Os originais foram preservados e derivados menores usados em carrossel e bônus. O HTML único tem recursos incorporados e seu peso difere da transferência inicial da build com arquivos separados.

## Limites comerciais

A edição integral dos cinco materiais e dos bônus ainda será produzida e revisada. R$19,90 e 7 dias são condições propostas. Não há checkout, envio, suporte ou dados legais inventados. Sem depoimentos, descontos riscados ou contagem de clientes do concorrente. Nenhuma publicação ou compra realizada.


Revisão atual: paleta #031B17 / #0C4137 / #06D6A0 / #E6FBF6, fonte Nunito local, banner fixo, CTA contextual, acesso e brasão de sete dias. Detalhes no documento 08. Lighthouse mobile: performance 81, acessibilidade 100, boas práticas 100, SEO 66 (noindex intencional). CLS zero; LCP 5,2s no perfil local.
