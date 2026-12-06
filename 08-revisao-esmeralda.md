# Revisão esmeralda

| Antes | Depois | Por quê |
|---|---|---|
| Títulos serifados e espaçamento apertado | Nunito variável local, títulos arredondados e entrelinha maior | Leitura sem recortes |
| Oferta com lista única | Cinco materiais e dois bônus em caixa separada | Facilitar a comparação do valor |
| Garantia de 15 dias | Sete dias em toda a página e brasão próprio | Condição definida pelo vendedor |
| Sem prazo oficial na interface | Banner fixo até 31/01/2027 às 13h de Brasília | Urgência ancorada no edital |
| CTA apenas nas seções | Barra após sair do hero | Acesso à oferta durante a leitura |

## Fonte do prazo
Edital 03/2026, item 10.1: data provável 31/01/2027, 13h–17h, Brasília. Conferido em 06/12/2026. URL: https://ftp.ibge.gov.br/edital/PSS_Censo_Agro/2026_03/EDITAL_03_2026_PSS_RECENSEADOR_IBGE.pdf . O contador não reinicia e encerra ao alcançar a data. Consultar retificações antes da publicação.

## Notificações
O componente aceita window.IBGE_PURCHASES, array vazio por padrão. Cada registro vem do backend de pedidos aprovados e autorizados para exibição: id, verified: true, firstName, city, state, purchasedAt (ISO com fuso). Exibe somente compras das últimas 24 horas e não repete um pedido na sessão. Primeira consulta em 12 segundos; próximas a cada 28 segundos, permanência de 6,5 segundos. Não há nomes ou horários simulados. Nunca preencher com vendas fictícias.

## Persuasão e escopo
Clareza no conteúdo, demonstração visual, organização do kit, redução de risco por garantia e prazo oficial. Não se acrescentaram depoimentos, contagem de alunos ou promessas de aprovação. O kit integral continua em produção; checkout e suporte ainda precisam de configuração. A seção de acesso descreve o fluxo a configurar.

## Toque e responsividade
Botões com feedback ao pressionar, alvos de toque maiores, zoom preservado, safe-area na barra fixa, movimento reduzido respeitado, números tabulares para o contador. Testes automatizados em navegador não substituem teste físico em Safari/iOS e Android para comportamento da barra do navegador, toque e áreas seguras.
