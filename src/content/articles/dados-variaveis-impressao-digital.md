---
title: "Dados variáveis: quando cada exemplar impresso é diferente"
description: "Nomes, números, códigos QR e imagens que mudam de exemplar para exemplar. Como funciona a impressão de dados variáveis, o que preparar na base de dados e no ficheiro, e quanto custa."
pubDate: 2026-12-26
category: "Processos de impressão"
keywords: "dados variáveis impressão, impressão personalizada, mailing personalizado, numeração digital, QR code único, impressão digital personalizada"
readingTime: "9 min"
featured: false
---

Imagina mil convites em que cada um trata o destinatário pelo nome. Ou mil cartões, cada um com um código QR diferente. Ou dez mil etiquetas, nenhuma igual à outra. Isto é a **impressão de dados variáveis**: uma parte do desenho é fixa e igual em todos os exemplares, outra parte muda de exemplar para exemplar, a partir de uma base de dados.

É uma das coisas que só a impressão digital faz bem, e mudou a forma de pensar o impresso. Já não é preciso imprimir mil cópias da mesma coisa. Pode imprimir-se mil coisas parecidas, cada uma feita para uma pessoa, um produto ou um momento.

## O que pode variar

Quase tudo o que cabe numa página:

- **Texto:** nome, morada, saudação, número de cliente, saldo de pontos, data de validade. É o clássico do mailing personalizado: «Cara Ana» em vez de «Caro cliente».
- **Números e códigos:** numeração sequencial de bilhetes e talões, códigos de barras únicos, códigos QR que levam cada pessoa a uma página própria. Na numeração tradicional, um numerador mecânico avança um número de cada vez; com dados variáveis, o número nasce já no ficheiro.
- **Imagens:** uma fotografia, um mapa ou um gráfico diferente por registo. Uma imobiliária pode mostrar a casa mais perto de cada destinatário; um ginásio, a imagem da modalidade que cada sócio pratica.
- **Regras condicionais:** mostrar ou esconder elementos conforme os dados. Quem já é cliente vê uma oferta, quem não é vê outra. Cada perfil recebe a sua imagem, cada região vê a morada da sua loja.

A combinação destas possibilidades é onde está o valor. Um postal com o nome da pessoa, uma imagem escolhida pelo seu perfil e um QR code único que regista a resposta é um objeto muito diferente de um folheto genérico, e os resultados costumam mostrar isso.

## Porque o offset não faz isto, e o digital faz

No [offset](/artigos/como-funciona-impressao-offset/), a imagem está gravada numa chapa fixa. A chapa imprime a mesma coisa mil ou um milhão de vezes, e é exatamente essa repetição que torna o offset barato nas grandes tiragens. Mas mudar uma palavra obriga a fazer uma chapa nova. Dados variáveis em offset, exemplar a exemplar, não são viáveis.

Na impressão digital, não há chapa. Cada folha é gerada a partir de um ficheiro, e o ficheiro pode ser diferente de folha para folha sem acertos entre elas. Para a máquina, imprimir mil vezes o mesmo postal ou mil postais diferentes é quase igual. A diferença está antes, no processamento dos ficheiros, que pode demorar mais quando há muitas imagens a mudar. É por isso que os dados variáveis são território natural do digital, como se vê na comparação entre [impressão digital e offset](/artigos/impressao-digital-vs-offset/).

<div class="tech-box">
<div class="tech-label">O híbrido: base em offset, variável em digital</div>
<p>Há uma terceira via para tiragens grandes. Imprime-se a parte fixa em offset, por exemplo o fundo, as fotografias e o texto comum de um catálogo ou de uma fatura, e depois passa-se a folha numa máquina digital só para acrescentar a parte variável: nome, morada, número, código. Junta-se o custo baixo do offset na parte comum com a flexibilidade do digital onde ela é precisa. É assim que se fazem muitos extratos, faturas e mailings de grande volume. A folha saída do offset tem de estar bem seca e plana antes de entrar no digital, senão encrava e o registo da parte variável sofre.</p>
</div>

## Como se prepara: modelo mais dados

Um trabalho de dados variáveis tem duas peças, e as duas têm de estar certas.

**O ficheiro modelo** é o desenho com «buracos» marcados: onde entra o nome, onde entra o código, que imagem muda. Prepara-se como qualquer ficheiro para impressão, com bleed, margens e fontes incorporadas, mas com campos variáveis assinalados e espaço pensado para o pior caso. Um nome curto cabe em todo o lado; o problema é o nome comprido, a morada com duas linhas, o apelido que empurra tudo para fora da caixa. O desenho tem de prever o registo mais extenso, não o mais bonito.

Para juntar o modelo aos dados usa-se o Data Merge do InDesign, nos trabalhos mais simples, ou programas dedicados, quando há regras e imagens condicionais. O resultado pode seguir para a máquina em PDF ou em **PDF/VT**, uma variante do PDF feita para dados variáveis, que evita processar mil vezes os elementos que se repetem.

**A base de dados** é normalmente uma folha de Excel ou um ficheiro CSV, com uma linha por exemplar e uma coluna por campo: nome, apelido, morada, código postal, número, e o que mais for preciso. Parece simples, e é aqui que nascem quase todos os erros:

- Nomes em maiúsculas aos gritos, porque a base de dados foi escrita assim: «CARO BRUNO MOLURAS» impresso tal e qual.
- Campos trocados, colunas desalinhadas, linhas duplicadas ou em falta.
- Acentos e cedilhas estragados na passagem entre programas, com «João» transformado em «JoÃ£o».
- Zeros à esquerda que desaparecem porque o Excel decidiu que aquilo era um número: o cliente 00452 passa a 452, e o código postal 0010-001 passa a 10-1.
- Registos de teste ou pessoas que já pediram para sair da lista, ainda lá dentro.

A regra é simples: a máquina imprime exatamente o que os dados dizem. Não corrige, não interpreta, não perdoa. Uma base de dados limpa vale mais do que qualquer truque de design. Antes de enviar, vale a pena abrir o ficheiro, ordenar pelas colunas, procurar duplicados e ler algumas linhas ao acaso com olhos de quem vai receber aquilo em casa.

## Provas: testar os registos extremos

Num trabalho normal, aprova-se uma prova e imprime-se. Nos dados variáveis, uma prova só não chega, porque ela mostra um registo, e os problemas escondem-se nos outros.

O método certo é pedir provas de vários registos escolhidos a dedo: o nome mais comprido, a morada mais longa, o registo com campos em falta, o primeiro e o último da sequência, um código QR para testar com o telemóvel. Se estes casos extremos estão bem, os registos normais também estão. Muitas gráficas geram um PDF de prova com uma amostra de registos, e é esse PDF que se deve rever com calma antes de dar o «avança».

<div class="tech-box">
<div class="tech-label">O nome mais comprido manda no desenho</div>
<p>Antes de fechar o modelo, procura na base de dados o registo mais comprido de cada campo: o nome com mais letras, a morada com mais linhas, a localidade maior. Desenha as caixas de texto para esse registo, com margem. Se o desenho só foi testado com «Ana Silva», o primeiro «Maria do Carmo Albuquerque e Sousa» vai partir a composição, e vai fazê-lo em papel, já impresso.</p>
</div>

## Códigos QR: testar antes de imprimir

Um código QR errado não se emenda depois de impresso. Imprime-o com pelo menos 2 cm de lado numa peça que se lê na mão, escuro sobre fundo claro, com uma margem branca à volta. Nas provas, lê vários com o telemóvel e confirma que cada um abre a página certa, não apenas que abre uma página. Confirma também que o endereço vai continuar ativo durante o tempo em que a peça andar a circular.

## Depois de imprimir: não baralhar os exemplares

Quando cada folha é única, a ordem e a integridade contam. Uma carta metida no envelope de outra pessoa é pior do que um erro de cor: é mostrar os dados de um cliente a outro. Se há carta e envelope, ou várias peças para o mesmo destinatário, convém que todas levem um código de controlo que permita conferir o emparelhamento. Os envelopes de janela resolvem parte do problema, porque a morada é a da própria carta.

O mesmo vale para os estragos. Se uma folha se perde na dobra ou no corte, tem de se reimprimir exatamente esse registo. Uma referência discreta em cada exemplar permite saber qual foi.

## Privacidade: os dados são pessoais

Nomes e moradas são dados pessoais, e tratá-los tem regras. Ao enviar uma base de dados a uma gráfica, estás a partilhar dados dos teus clientes com um terceiro, e isso deve estar coberto: a gráfica trata-os em teu nome, como subcontratante, e o RGPD exige que essa relação fique regulada por escrito. O acordo deve dizer, entre outras coisas, que os dados só servem para aquele trabalho, como são protegidos e quando são apagados.

Do teu lado, a responsabilidade começa antes: só deves enviar dados de pessoas que podem ser contactadas, com a finalidade certa, e sem colunas desnecessárias. Se o postal só precisa de nome e morada, não envies telefones, emails nem números de contribuinte «porque estavam na folha». Quanto menos dados viajarem, menor o risco.

## Quanto custa

A boa notícia: variar os dados, por si só, acrescenta pouco ao custo de impressão digital, porque a máquina trabalha da mesma maneira. O que se paga é sobretudo a preparação: montar o modelo com os campos, ligar a base de dados, gerar e conferir as provas. Em trabalhos repetidos, com o modelo já feito, o custo por exemplar aproxima-se do de uma impressão digital normal. Conta ainda com o tempo de limpar a base de dados, que muitas vezes é a parte mais demorada.

Onde o preço pode subir é na complexidade: imagens condicionais, muitas regras, várias versões, acabamentos que têm de casar com cada registo. E no híbrido, soma-se a passagem adicional. Mesmo assim, a comparação certa não é «personalizado contra genérico ao mesmo preço», é «quanto vale uma resposta a mais». Um mailing que fala com cada pessoa pelo nome e regista quem respondeu com um QR único mede o seu próprio resultado, coisa que um folheto anónimo nunca fará.

## Confusões comuns

**«Dados variáveis é só pôr o nome.»**
O nome é o começo. Códigos únicos, imagens por perfil, ofertas condicionais e moradas por região são onde a personalização ganha força.

**«A gráfica trata da base de dados.»**
A gráfica pode ajudar a limpar e a formatar, mas quem conhece os dados és tu. Erros de conteúdo, duplicados e nomes mal escritos são responsabilidade de quem envia a lista.

**«Em offset também dá, é só mudar a chapa.»**
Mudar a chapa serve para versões, por exemplo três línguas ou quatro regiões. Não serve para mil exemplares diferentes. Para isso, digital ou híbrido.

**«Se a prova está bem, está tudo bem.»**
A prova mostra um registo. Pede vários, incluindo os extremos, e testa os códigos com o telemóvel antes da tiragem.

## Em resumo

A impressão de **dados variáveis** junta um desenho fixo a uma base de dados, e cada exemplar sai diferente: nome, morada, número, código QR único, imagem ou oferta escolhida por regras. É território da impressão digital, porque não há chapa fixa, e nas grandes tiragens pode combinar-se com uma base impressa em offset. O sucesso depende menos da máquina e mais da preparação: modelo com espaço para os registos compridos, base de dados limpa e conferida, provas dos casos extremos e cuidado com a privacidade dos dados pessoais. Feito isto, cada folha impressa fala com uma pessoa concreta, e isso nota-se.
