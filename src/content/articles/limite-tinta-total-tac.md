---
title: "Limite de tinta total (TAC): porque 400% de tinta estraga a tiragem"
description: "O que é o limite de tinta total (TAC, Total Area Coverage), porque a soma das quatro tintas CMYK não pode passar de cerca de 300%, os valores típicos por papel e processo, e como verificar o teu ficheiro antes de enviar para a gráfica."
pubDate: 2026-12-26
category: "Preparação de ficheiros"
keywords: "limite de tinta total, TAC, total area coverage, total ink limit, soma CMYK, excesso de tinta impressão, repinte set-off"
readingTime: "9 min"
featured: false
---

Há um número escondido em cada ponto do teu ficheiro que decide se a tiragem sai limpa ou sai uma papa: a **soma das quatro tintas**. Se essa soma for alta demais, a tinta não seca, cola-se à folha seguinte, as sombras viram lama e o papel pode até deformar. Esse teto tem nome: **limite de tinta total**, ou **TAC** (*Total Area Coverage*, também *total ink limit*).

A boa notícia: não tens de decorar tabelas. Tens de perceber o que é, de onde vem o excesso e como verificar em dois minutos.

## O que é o TAC

Na [quadricromia CMYK](/artigos/cmyk-ou-rgb-qual-usar-quando-vais-imprimir/), cada ponto da imagem é uma mistura de quatro percentagens: ciano, magenta, amarelo e preto. O TAC é simplesmente a **soma das quatro** nesse ponto.

Um azul forte com C100 M70 Y0 K10 tem TAC de 180%. Um preto rico de C60 M40 Y40 K100 soma 240%. E o máximo teórico, as quatro tintas a 100%, soma **400%** — quatro camadas completas de tinta umas sobre as outras.

O problema é físico: o papel não é um balde sem fundo. Cada camada de tinta tem de secar (por absorção e oxidação, no offset) antes de a folha seguinte lhe cair em cima na pilha. Tinta a mais significa:

- **Secagem lenta e repinte (*set-off*):** a tinta ainda fresca passa para o verso da folha seguinte. É o defeito clássico de pilhas que «colam» e de versos marcados.
- **Sombras entupidas:** nas zonas escuras, mais tinta não significa mais preto, significa **menos detalhe**. Os pontos de retícula fundem-se, as sombras fecham e a fotografia perde a modelação — um problema agravado pelo [ganho de ponto](/artigos/ganho-de-ponto-dot-gain/).
- **Cor suja:** excesso de tinta nas sombras desloca os neutros e dá tons acastanhados ou esverdeados onde devia haver um cinzento limpo.
- **Papel deformado:** em papéis finos, muita tinta (e a água que a acompanha no offset) ondula a folha e prejudica o registo e o acabamento.
- **Custo:** tinta a mais é dinheiro a mais, sem benefício nenhum. Ninguém vê a diferença entre 300% e 380% de preto — exceto a gráfica, quando a pilha repinta.

<div class="tech-box">
<div class="tech-label">A conta é só uma soma</div>
<p>Para saberes o TAC de qualquer ponto, soma as quatro percentagens. C80 + M60 + Y50 + K90 = <strong>280%</strong>. Se a soma passar do limite do processo, esse ponto está «encharcado», mesmo que no ecrã pareça um preto perfeitamente normal. O ecrã não seca; o papel, sim — ou não.</p>
</div>

## Os valores típicos (e porque são «típicos»)

Não existe um número universal: o limite depende do processo, do papel, da tinta e da máquina. Os valores abaixo são **referências típicas** da indústria; quem manda é sempre o perfil e a indicação da tua gráfica.

- **Offset em papel revestido (couché):** à volta de **300–330%**. É o cenário das revistas e catálogos; os perfis normalizados europeus (família FOGRA/ISO 12647, como o PSO Coated) trabalham nesta ordem de grandeza.
- **Offset em papel não revestido (offset/reciclado):** mais baixo, tipicamente **260–300%** (há perfis de referência para não revestido, como o FOGRA52, que vão aos 300%; muitos trabalhos ficam-se pelos 260–280% por prudência). O papel absorve mais, o ponto ganha mais, e as sombras fecham mais cedo.
- **Jornal (rotativa, papel de jornal):** muito mais baixo, na ordem dos **240%** ou menos. Papel fino, muito absorvente e velocidade alta não combinam com tinta a mais.
- **Digital (toner e jato de tinta):** tem os seus próprios limites, conforme a máquina e o RIP — não é terra sem lei. No toner não há secagem por absorção, mas há limites próprios do equipamento e do RIP; no jato de tinta, o limite depende do suporte e do modo de impressão, e é gerido pelo RIP. Em ambos, o ficheiro deve seguir o perfil que a gráfica indicar, não um número decorado.

Repara no padrão: quanto mais absorvente e fino o papel, **menor** o limite. E repara também que nenhum destes valores chega perto dos 400%: o máximo teórico é sempre um desastre prático.

## De onde vem o excesso

Quase ninguém escreve «400%» de propósito. O excesso entra por três portas:

**1. Pretos construídos «a olho».** Como vimos no artigo do [preto rico vs preto puro](/artigos/preto-rico-vs-preto-puro/), um fundo preto reforçado é legítimo — C60 M40 Y40 K100 soma 240% e está confortável. O desastre é o «preto de registo» (100/100/100/100 = 400%) ou receitas caseiras do género 90/80/80/100. Preto mais escuro no ecrã não é preto mais escuro no papel; a partir de certa soma, é só tinta a mais.

**2. Fotografias escuras convertidas sem perfil.** Uma foto noturna ou um produto preto sobre fundo preto, convertidos de RGB para CMYK «à bruta», geram sombras com as quatro tintas altíssimas. No ecrã está ótimo; na folha, as sombras entopem e repintam.

**3. Conversão RGB→CMYK ingénua.** Se o ficheiro vai em RGB e a conversão é feita sem o perfil certo — ou com um perfil de outro papel —, a soma nas zonas escuras pode ultrapassar o limite daquele trabalho. O mesmo ficheiro pode estar dentro do limite para couché e fora dele para papel não revestido.

## Quem controla isto por ti: perfis ICC, GCR e UCR

A boa notícia é que, bem usado, o sistema trata disto sozinho. Um **perfil ICC** de saída (o da gráfica, para aquele papel e processo) já traz o limite de tinta embutido: ao converteres para CMYK com esse perfil, as sombras são construídas para **nunca ultrapassar o TAC** daquela condição de impressão. É uma das razões para a [gestão de cor com perfis ICC](/artigos/gestao-de-cor-perfis-icc/) não ser um luxo.

Duas técnicas fazem o trabalho pesado dentro do perfil:

- **UCR (*Under Colour Removal*):** nas sombras neutras, retira parte do ciano, magenta e amarelo e substitui por preto. Menos tinta total, mesma escuridão.
- **GCR (*Grey Component Replacement*):** a versão mais abrangente: substitui a componente cinzenta comum às três cores por preto em toda a gama tonal, não só nas sombras. Resultado: menos tinta, neutros mais estáveis e secagem mais fácil.

Ou seja: converter com o perfil certo não é só «acertar a cor». É também garantir que a soma das tintas respeita o papel.

<div class="tech-box">
<div class="tech-label">Como verificar em dois minutos</div>
<p>No <strong>Adobe Acrobat</strong>, abre <em>Pré-visualização de saída</em> (Output Preview), ativa o aviso de <strong>limite de tinta total</strong> e define o valor que a gráfica te deu: as zonas acima do limite aparecem destacadas. No <strong>InDesign</strong>, o painel <em>Pré-visualização de separações</em> (Separations Preview) tem o mesmo aviso. No <strong>Photoshop</strong>, passa o conta-gotas pelas sombras e soma os valores CMYK no painel Info. Se as sombras passarem do limite, o problema está na conversão — não se resolve «clareando» a foto à mão.</p>
</div>

## Regras práticas

1. **Usa o perfil ICC que a gráfica indicar** para o papel do trabalho, e converte tu (ou confirma que ela converte com esse perfil). É a forma mais simples de o TAC ficar automaticamente dentro do limite.
2. **Não construas pretos a olho.** Texto pequeno e linhas finas: **preto puro, K=100**. Áreas grandes: preto rico dentro do limite (ex.: 60/40/40/100 = 240%), confirmado com a gráfica.
3. **Nunca uses «Registo» em arte.** É 400% de tinta e existe só para marcas de corte.
4. **Verifica as sombras das fotografias** com o aviso de limite de tinta, sobretudo em fotos escuras e em papel não revestido.
5. **Se mudares de papel, muda o perfil.** Um ficheiro preparado para couché pode estar encharcado para papel reciclado.
6. **Na dúvida, pergunta o limite à gráfica** e pede uma [prova de cor](/artigos/provas-de-cor-antes-da-tiragem/) quando o trabalho tem grandes áreas escuras. É muito mais barato do que repintar uma pilha.

## Confusões comuns

**«Mais tinta é preto mais preto.»**
Até certo ponto, sim — é a lógica do preto rico. Depois desse ponto, é só secagem lenta, repinte e sombras sem detalhe. O papel tem um teto, e é o TAC.

**«O meu ficheiro está em RGB, a gráfica que se desenrasque.»**
Ela desenrasca-se, mas com a conversão dela, não com a tua intenção. Se queres controlar sombras e pretos, entrega em CMYK com o perfil combinado — ou combina explicitamente quem converte e com quê.

**«300% é a regra, certo?»**
É uma referência típica para offset em papel revestido, não uma lei. Não revestido e jornal pedem menos; o valor certo é o do perfil e da gráfica do teu trabalho.

**«Na digital não há limites de tinta.»**
Há, só são outros: toner e jato de tinta têm os seus tetos, geridos pelo equipamento e pelo RIP. A regra de ouro mantém-se: segue o perfil indicado.

## Em resumo

O **limite de tinta total (TAC)** é a soma C+M+Y+K em cada ponto, e o papel impõe um teto bem abaixo dos 400% teóricos: tipicamente **300–330% em couché, 260–300% em não revestido, ~240% em jornal**, sempre conforme o perfil da gráfica. Ultrapassá-lo dá repinte, sombras entupidas, cor suja e papel deformado. A defesa é simples: **converter com o perfil ICC certo** (que já aplica GCR/UCR e respeita o limite), **não inventar pretos**, **texto em K=100** e **verificar as sombras** com o aviso de limite de tinta antes de enviar. Dois minutos de verificação poupam uma tiragem encharcada.
