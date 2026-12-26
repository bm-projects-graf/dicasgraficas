---
title: "Licenças de fontes: o que podes (e não podes) fazer num impresso"
description: "Uma fonte é software com licença, não um ficheiro teu. O que a licença desktop cobre na impressão, porque converter em curvas não resolve a falta de licença, e o que fazer quando o cliente envia a fonte «emprestada»."
pubDate: 2026-12-26
category: "Tipografia"
keywords: "licença de fonte, font licence, fontes comerciais impressão, incorporar fonte PDF licença, fonte sem licença, Google Fonts licença, Adobe Fonts"
readingTime: "9 min"
featured: false
---

«Mando-te a fonte por email e instalas aí.» Quem prepara ficheiros para imprimir já ouviu esta frase, e ela esconde um problema: na maioria dos casos, **não podes instalar essa fonte**, mesmo que o cliente ta envie de boa fé. Não é burocracia. Uma fonte é software, e como qualquer software, usa-se com licença — e a licença é de quem a comprou, para os usos que ela define.

Este artigo é informativo, não é aconselhamento jurídico: as condições variam de fundição para fundição e de fonte para fonte. A regra de ouro é sempre a mesma: **confirma a licença concreta** da fonte que vais usar. Mas há padrões que convém conheceres, porque é neles que as pessoas tropeçam.

## Não compras a fonte. Compras uma licença

Quando «compras uma fonte», não ficas dono do desenho das letras. Compras uma **licença de uso**: permissão para instalar e usar aquela fonte em determinadas condições — número de computadores ou utilizadores, tipos de uso, meios. É por isso que o mesmo ficheiro pode ser legal no teu computador e ilegal no do cliente, ou legal num cartaz e ilegal numa t-shirt.

E há **licenças diferentes para usos diferentes**, vendidas em separado:

- **Desktop:** instalar no computador e criar documentos e impressos. É a licença clássica de quem prepara ficheiros para a gráfica, e normalmente cobre a impressão e a incorporação em PDF (já lá vamos).
- **Webfont:** usar a fonte num site, servida aos visitantes. Uma licença desktop, por si só, não cobre o site.
- **App / ebook:** embutir a fonte numa aplicação ou livro digital, onde o utilizador final a recebe.
- **Logótipo e merchandise:** algumas fundições tratam o uso em marca registada, logótipos e produtos para revenda (t-shirts, canecas) como uso separado. Muitas licenças desktop permitem logótipos; outras restringem. É dos pontos que mais vale confirmar antes de desenhar uma marca.
- **Servidor:** gerar documentos automaticamente num servidor (faturas, certificados, personalização online).

Repara na armadilha da expressão «uso comercial»: não significa nada de preciso. Um cartaz comercial, um site comercial e uma t-shirt comercial podem precisar de três licenças diferentes. Quem te disser «é grátis para uso comercial» sem especificar está a dizer pouco.

## Incorporar no PDF: normalmente sim, com limites

Para imprimir, o caminho normal é o PDF com a fonte **incorporada** (*embed*), como explicámos em [fontes: incorporar ou converter em curvas](/artigos/fontes-incorporar-ou-converter-em-curvas/). A maioria das licenças desktop permite incorporar a fonte num PDF para a gráfica **imprimir e visualizar** esse documento. O que ela não permite, em regra, é a gráfica **extrair** a fonte do PDF e usá-la noutros trabalhos, ou editar o texto como se tivesse a fonte instalada. A incorporação é uma boleia para aquele documento, não uma transferência de licença.

Dois detalhes técnicos que convém saber:

- **Subset:** o PDF costuma incorporar só os caracteres usados, não a fonte inteira. É normal, reduz o tamanho do ficheiro e, em muitas licenças, é até o formato de incorporação esperado.
- **Restrições de incorporação:** algumas fontes trazem uma marca interna (o campo *fsType*) que limita ou proíbe a incorporação. Se o teu programa avisar que «a fonte não permite incorporação», não é um erro do programa: é a licença a falar. A solução não é contornar; é usar outra fonte ou outra licença.

## Converter em curvas não cura a falta de licença

Esta é a confusão mais comum: «converto o texto em curvas e já ninguém sabe que fonte é». Converter em curvas transforma as letras em desenho vetorial, e tecnicamente resolve o problema de a gráfica não ter a fonte. Mas **não resolve o problema da licença**: continuas a usar o desenho daquela fonte num trabalho comercial, só que em forma de contornos. Se não tinhas licença para usar a fonte, também não a passas a ter por a converteres.

Há ainda o custo prático: texto em curvas deixa de ser editável, perde o *hinting* (o ajuste fino para tamanhos pequenos) e qualquer correção de última hora obriga a voltar ao ficheiro original. Curvas são uma ferramenta legítima para logótipos e títulos, não um esconderijo legal.

<div class="tech-box">
<div class="tech-label">O teste rápido</div>
<p>Antes de usares uma fonte num trabalho, pergunta: <strong>quem comprou a licença, para quantos computadores e para que usos?</strong> Se a resposta for «ninguém», «não sei» ou «veio com o computador», pára e confirma. Dois minutos a ler a página da licença poupam-te a conversa desagradável depois da tiragem.</p>
</div>

## Quando o cliente envia a fonte «emprestada»

Cenário clássico: o cliente tem uma fonte da marca, envia-te os ficheiros e pede o folheto «com a nossa letra». A licença dele, em regra, cobre os computadores dele — não o teu. Instalar e usar essa fonte no teu estúdio ou na gráfica é usar software sem licença, e a responsabilidade não desaparece por ter sido o cliente a enviar. As fundições fazem auditorias e a cadeia de responsabilidade apanha quem usou, não só quem enviou.

As saídas corretas, por ordem de preferência:

1. **O cliente compra (ou alarga) a licença** para cobrir quem produz, ou tu compras a tua licença da mesma fonte. Muitas vezes é barato; o que é caro é o litígio.
2. **O cliente gera o PDF final** no computador licenciado dele, com a fonte incorporada, e tu tratas do resto. Assim a fonte nunca é instalada fora da licença.
3. **Substituir por uma alternativa licenciada** — uma fonte tua, ou uma equivalente gratuita com licença clara (ver abaixo) — com o cliente a aprovar a diferença visual.
4. **O cliente envia o texto já em curvas**, gerado por ele. Atenção: isto não transfere a responsabilidade para ti da mesma maneira, mas também não a apaga por completo — o desenho continua a ser daquela fonte, e o uso continua a precisar de estar coberto pela licença de alguém. Se o cliente tem licença para aquele uso, ótimo; se não tem, o problema é dele e convém ficar registado por escrito.

E pede, sem vergonha, **prova da licença** quando o trabalho é grande ou a marca é importante: um recibo ou a página de licenças da conta do cliente. As gráficas sérias fazem-no; não é desconfiança, é profissionalismo.

## «Grátis» nem sempre é grátis para tudo

- **Google Fonts:** a maioria está sob a licença OFL (Open Font License) ou Apache, que em geral permitem uso comercial, impressão, sites e até logótipos, sem pagar. Mesmo assim, confirma a licença de cada fonte: «está no Google Fonts» não é, por si só, a licença.
- **«Free for personal use»:** os sites de fontes gratuitas estão cheios disto. Significa exatamente o que diz: uso pessoal. Um folheto da tua empresa, um menu de restaurante ou um cartaz de um evento pago já são uso comercial — e a licença comercial costuma ser paga ao autor.
- **Fontes do sistema:** as que vêm com o Windows ou o macOS estão licenciadas para uso naquele sistema operativo. Usá-las nos teus documentos é normal; copiar os ficheiros para outra máquina, para um servidor ou para embutir numa app já é outra conversa.
- **Adobe Fonts:** com a subscrição ativa, podes usar as fontes em impressos e PDF — a própria Adobe permite até usá-las em artigos para venda, como t-shirts ou embalagens, o que mostra que merchandise nem sempre é licença à parte: depende de cada licença. Mas há um limite que toca diretamente as gráficas: **não podes passar o ficheiro da fonte a outro computador num pacote de trabalho** (nada de «Package» com as fontes lá dentro para a gráfica). O que se envia é o **PDF com as fontes incorporadas**; se a gráfica tiver de editar o texto, precisa da sua própria subscrição ou licença. E se cancelares a subscrição, perdes o direito de usar as fontes em trabalhos novos.
- **Ferramentas online (Canva e afins):** as fontes da biblioteca estão licenciadas dentro da plataforma e para os usos que ela define. Exportar o PDF para imprimir costuma estar coberto; extrair a fonte ou usá-la fora da plataforma, não.

<div class="tech-box">
<div class="tech-label">Logótipos: confirma antes de desenhar</div>
<p>É o caso que mais dói descobrir tarde: desenhas a marca com uma fonte desktop, o cliente regista a marca e começa a vender merchandise — e a licença daquela fundição excluía logótipos ou produtos para revenda. Muitas licenças permitem; algumas não. Se a fonte vai ser a cara de uma marca, lê esse ponto da licença <strong>antes</strong> da primeira apresentação, e guarda o recibo junto do manual de marca.</p>
</div>

## Checklist antes de imprimir

1. **Lista as fontes do trabalho** e confirma, para cada uma, quem tem licença e para que uso. Junta isto à tua [checklist de pré-impressão](/artigos/checklist-de-pre-impressao/).
2. **Guarda os recibos e as licenças** com o processo do trabalho. Daqui a três anos, ninguém se lembra de onde veio aquela fonte.
3. **Incorpora as fontes no PDF** (com subset) em vez de enviares ficheiros de fonte soltos. Se a incorporação for recusada, trata disso antes da véspera.
4. **No manual de marca, regista as fontes e as licenças** — é parte do [kit de preparação da marca](/artigos/preparar-marca-para-grafica/), ao mesmo nível das cores e do logótipo em vetor.
5. **Fonte nova para um cliente?** Propõe desde logo fontes com licença clara (comprada ou aberta) e diz-lhe o custo, se houver. É mais fácil aprovar 40 € de licença no orçamento do que explicar um problema depois.

## Confusões comuns

**«A fonte veio no computador, posso fazer tudo com ela.»**
Podes usá-la nos teus documentos nesse sistema. Não podes distribuir os ficheiros, embuti-la numa app ou servi-la num site só por ela lá estar.

**«Converti em curvas, está resolvido.»**
Tecnicamente, a gráfica já não precisa da fonte. Legalmente, continuas a usar o desenho dela. Curvas não são uma licença.

**«O cliente enviou-me a fonte, a responsabilidade é dele.»**
Em parte — mas quem instala e usa sem licença também entra na cadeia. Regista por escrito quem forneceu o quê e, se puderes, trabalha a partir do PDF gerado por ele.

**«É só um folheto pequeno, ninguém vai saber.»**
As fundições têm meios de deteção e fazem-no regularmente, sobretudo em marcas visíveis. E «pequeno» não é uma categoria de licença.

## Em resumo

Uma fonte é **software licenciado**, não um ficheiro teu: a licença define quem pode instalar, em quantos computadores e para que usos — desktop, web e app costumam ser licenças diferentes, e logótipo e merchandise há fundições que os cobram à parte e outras que os incluem. Para imprimir, a licença desktop normalmente cobre a **incorporação no PDF** para a gráfica produzir, mas não a reutilização da fonte. **Converter em curvas não substitui a licença**, e fonte enviada pelo cliente não é fonte licenciada para ti. A defesa é simples e barata: confirma a licença concreta de cada fonte, guarda os recibos com o trabalho e, na dúvida, escolhe fontes com licença clara. É o mesmo cuidado que tens com a [anatomia da letra](/artigos/anatomia-de-uma-letra/) — só que aplicado à papelada que a acompanha.
