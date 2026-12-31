/* No seu bolso, Betim. Atualize só com fonte conferida.
   numeros: valor em vigor de cada conta, com a data em "periodo". agenda: data "AAAA-MM-DD" ou "AAAA-MM" (sem dia marcado).
   noticias: só as que NÃO estão em EDICOES (as de lá entram sozinhas); mesmo formato dos itens das edições. */
const BOLSO = {
 "lead": "Ônibus, IPTU, taxa de lixo, água e combustível na cidade, e o que muda em 2027.",
 "numeros": [
  {"rotulo": "Passagem de ônibus", "valor": "R$ 6,25", "detalhe": "Tarifa das linhas diametrais e radiais, que sobe para R$ 6,75 em 1º de janeiro. As circulares custam R$ 3,15.", "fonte": "O Tempo Betim", "url": "https://www.otempobetim.com.br/cidades/2025/12/30/tarifas-de-onibus-em-betim-ficam-mais-caras-a-partir-de-1-de-janeiro-de-2026", "periodo": "Até 31/12/2026"},
  {"rotulo": "Ônibus de Betim para BH e Contagem", "valor": "a partir de R$ 9,65", "detalhe": "As linhas metropolitanas vão até R$ 13,95, conforme o trajeto.", "fonte": "O Tempo Betim", "url": "https://www.otempobetim.com.br/cidades/2025/12/30/tarifas-de-onibus-em-betim-ficam-mais-caras-a-partir-de-1-de-janeiro-de-2026", "periodo": "Desde 9/1/2026"},
  {"rotulo": "Correção do IPTU e das taxas", "valor": "5,08%", "detalhe": "Reajuste pela inflação dos tributos, das multas e dos preços cobrados pela Prefeitura.", "fonte": "Órgão Oficial de Betim", "url": "https://www.betim.mg.gov.br/portal/diario-oficial/ver/4188", "periodo": "A partir de 1º/1/2027"},
  {"rotulo": "Desconto no IPTU à vista", "valor": "10%", "detalhe": "Foi a regra de 2026 para casas e apartamentos; comércio, indústria e lote vago tiveram 5%. Sem desconto, até 8 parcelas.", "fonte": "Prefeitura de Betim", "url": "https://www.betim.mg.gov.br/portal/noticias/0/3/15240/prazo-para-pagamento-do-iptu-2026-em-cota-unica-e-ampliado-para-19-de-junho", "periodo": "IPTU 2026"},
  {"rotulo": "Desconto na taxa de lixo", "valor": "80%", "detalhe": "Aprovado pela Câmara para 2026, 2027 e 2028. A taxa vem na guia do IPTU.", "fonte": "O Tempo Betim", "url": "https://www.otempobetim.com.br/politica/2025/12/18/camara-de-betim-aprova-desconto-de-80-na-taxa-de-coleta-de-residuos-ate-2028.amp", "periodo": "Até 2028"},
  {"rotulo": "Reajuste da conta de água", "valor": "7,74%", "detalhe": "Aumento médio de água e esgoto da Copasa a partir de 22 de janeiro. A inflação do período foi de 4,04%.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf", "periodo": "A partir de 22/1/2027"},
  {"rotulo": "Gasolina comum, o litro", "valor": "R$ 6,27", "detalhe": "Preço médio em 10 postos, de R$ 5,95 a R$ 6,49. O etanol sai em média por R$ 4,41.", "fonte": "ANP, via Atlas Público", "url": "https://atlaspublico.com.br/infograficos/precos-do-combustivel/mg/betim", "periodo": "17/12/2026"}
 ],
 "agenda": [
  {"data": "2026-12-31", "rotulo": "31 dez 2026", "evento": "Último dia para aderir ao Regulariza Betim, com até 60% de desconto em juros e multas de dívidas com a cidade.", "fonte": "Portal Agita", "url": "https://portalagita.com.br/regulariza-betim-oferece-descontos-de-ate-60-em-juros-e-multas-para-quitar-dividas-com-o-municipio/"},
  {"data": "2027-01-01", "rotulo": "1º jan 2027", "evento": "Passagem das linhas diametrais e radiais de ônibus sobe de R$ 6,25 para R$ 6,75.", "fonte": "Órgão Oficial de Betim", "url": "https://www.betim.mg.gov.br/portal/diario-oficial/ver/4189"},
  {"data": "2027-01-01", "rotulo": "1º jan 2027", "evento": "IPTU, taxas e multas municipais sobem 5,08%.", "fonte": "Órgão Oficial de Betim", "url": "https://www.betim.mg.gov.br/portal/diario-oficial/ver/4188"},
  {"data": "2027-01-04", "rotulo": "4 jan 2027", "evento": "Bancos começam a aceitar o pagamento do IPVA 2027.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"},
  {"data": "2027-01-09", "rotulo": "9 jan 2027", "evento": "Ônibus metropolitanos, como os que vão para BH e Contagem, sobem 7,88%.", "fonte": "Diário do Transporte", "url": "https://diariodotransporte.com.br/2026/12/29/onibus-metropolitanos-da-grande-bh-terao-reajuste-de-788-em-janeiro-tarifa-chega-a-r-6735/"},
  {"data": "2027-01-22", "rotulo": "22 jan 2027", "evento": "Conta de água e esgoto da Copasa sobe 7,74%, em média.", "fonte": "Arsae-MG", "url": "https://www.arsae.mg.gov.br/wp-content/uploads/2026/09/243_2026_aprova_reajuste_anual_copasa_2026_2027.pdf"},
  {"data": "2027-02-15", "rotulo": "15 fev 2027", "evento": "Começam os vencimentos do IPVA 2027, pelo final da placa, em cota única ou três parcelas.", "fonte": "SEF-MG", "url": "https://www.fazenda.mg.gov.br/noticias/2026/2026.12.15_IPVA_2027/"}
 ],
 "noticias": [
  {"tag": "Tarifas", "titulo": "Conta da Copasa sobe 7,74% em janeiro", "resumo": "O reajuste médio de água e esgoto foi aprovado pela agência reguladora do estado e vale a partir do dia 22.", "angulo": "O aumento é quase o dobro da inflação de 4,04% usada no cálculo. Incentivos e compensações explicam a diferença.", "fonte": "Diário do Comércio", "url": "https://diariodocomercio.com.br/economia/reajuste-tarifario-copasa-2027/", "data": "2026-12-22"}
 ]
};
