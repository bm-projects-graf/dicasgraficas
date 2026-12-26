---
title: "Metamerismo e luz de prova D50: porque a cor muda conforme a luz"
description: "Duas cores podem coincidir no escritório e divergir à luz do dia: é o metamerismo. O que é, porque acontece entre CMYK, Pantone e provas, e porque as artes gráficas aprovam cor numa cabine de luz D50."
pubDate: 2026-12-26
category: "Ciência da cor"
keywords: "metamerismo, luz de prova, D50, cabine de luz, ISO 3664, temperatura de cor, aprovar prova de cor, cor muda com a luz"
readingTime: "9 min"
featured: false
---

Aprovas a prova no escritório: a cor da marca está perfeita. Depois a embalagem chega à montra, à luz do dia, e o azul está… diferente. Nem a gráfica trocou a tinta, nem tu viste mal. Mudou a **luz** — e com ela, a cor. Este fenómeno tem nome, **metamerismo**, e é a razão de existir um sítio muito específico para aprovar cor nas artes gráficas: a **cabine de luz D50**.

## A cor não está no objeto. Está no encontro de três coisas

Uma cor impressa não é uma propriedade fixa da folha, como o peso. É o resultado de três fatores ao mesmo tempo:

1. **A luz** que incide — a sua composição espectral, ou seja, que comprimentos de onda traz e em que quantidade.
2. **O objeto** — pigmentos, tintas e papel absorvem parte dessa luz e refletem o resto.
3. **O observador** — os teus olhos (e cérebro) interpretam o que chega.

Muda qualquer um dos três e a cor percebida muda. Como o observador és tu e o objeto é a folha, o fator que mais escapa ao controlo é a luz. E as luzes do dia a dia são muito diferentes entre si:

- **Luz do dia:** espectro largo e contínuo, a referência «natural». Mas varia com a hora, a estação e o céu — o meio-dia de verão não é o fim de tarde de inverno.
- **Tungsténio/incandescente:** luz quente, rica em vermelhos e pobre em azuis (cerca de 2700 K). Tudo fica mais amarelado.
- **Fluorescente e LED de escritório:** espectro irregular, com picos e vales. Dois LED com a mesma temperatura de cor nominal podem render as cores de forma bem diferente — é para isso que serve o índice de restituição de cor (IRC, ou CRI): quanto mais perto de 100, mais fielmente a fonte mostra as cores.

A **temperatura de cor**, em kelvin (K), descreve se a luz é «quente» (valores baixos, avermelhada) ou «fria» (valores altos, azulada). Mas atenção: a temperatura sozinha não conta a história toda. Duas fontes a 4000 K com espectros diferentes podem fazer a mesma folha parecer duas cores.

## O que é o metamerismo

**Metamerismo** é isto: duas amostras de cor **coincidem sob uma luz e divergem sob outra**.

Acontece porque as duas amostras não são feitas dos mesmos materiais. Cada uma reflete a luz com uma «assinatura» espectral própria. Sob uma determinada luz, as duas assinaturas produzem a mesma resposta nos teus olhos — parecem iguais. Sob outra luz, as respostas separam-se — e a diferença aparece.

Nas artes gráficas, os pares metaméricos clássicos são:

- **A cor da marca em Pantone vs a mesma cor construída em CMYK.** O pigmento da cor direta e a mistura das quatro tintas são materiais diferentes. Podem coincidir na cabine e afastar-se na montra, como explicámos em [Pantone vs CMYK](/artigos/pantone-vs-cmyk-cores-diretas/).
- **A prova digital vs a folha de máquina.** A prova inkjet usa pigmentos diferentes dos da tinta offset. Uma prova bem feita prevê a tiragem **sob a luz normalizada**; fora dela, prova e tiragem podem separar-se.
- **O mesmo trabalho em dois papéis**, ou a reimpressão com outra tinta. Muda o material, muda a assinatura espectral.

Repara no ponto essencial: nenhuma das amostras está «errada». São duas receitas diferentes para a mesma aparência **naquelas condições**. O problema só nasce quando a aprovação foi feita sob uma luz e o produto vai viver sob outra — a cor aprovada no escritório, sob LED quente, que na montra à luz do dia parece outra.

<div class="tech-box">
<div class="tech-label">O teste da montra</div>
<p>Se uma cor «muda» entre o escritório e a rua, faz o teste: leva as duas amostras (prova e folha, ou Pantone e CMYK) para junto de uma janela, sem sol direto, e compara-as outra vez. Se a relação entre elas mudou — estavam iguais e deixaram de estar, ou o contrário — estás perante <strong>metamerismo</strong>, não perante um erro de impressão. A solução não é «acertar a cor» outra vez: é decidir <strong>sob que luz</strong> a cor tem de estar certa.</p>
</div>

## A resposta da indústria: uma luz combinada, a D50

Se a cor depende da luz, a única forma de duas pessoas — tu e a gráfica — concordarem sobre uma cor é combinarem a luz. Nas artes gráficas, esse acordo chama-se **D50**: um iluminante normalizado que simula a luz do dia com temperatura de cor de cerca de **5000 K**. É a luz das **cabines de prova** (ou cabines de luz) das gráficas e dos estúdios, definidas pela norma **ISO 3664** (cuja quarta edição, de 2025, substitui a de 2009).

Uma cabine D50 a sério não é só «uma lâmpada de 5000 K». A norma define também:

- **Qualidade espectral** da fonte, próxima do iluminante D50 — não basta a temperatura nominal.
- **Intensidade** adequada à comparação crítica de provas (na ordem dos 2000 lux no plano de observação, para avaliação crítica).
- **Envolvente neutra:** paredes e fundo cinzentos neutros, sem cores a contaminar o julgamento. Um fundo colorido ou uma parede amarela enviesa o que vês.
- **Geometria de observação** consistente, sem reflexos diretos na folha.

É também por isso que os valores de cor medidos e os [perfis ICC](/artigos/gestao-de-cor-perfis-icc/) das artes gráficas assumem D50: a [gestão de cor](/artigos/gestao-de-cor-perfis-icc/) inteira — perfis, provas, tolerâncias — foi construída sobre este acordo. Até o [Delta E](/artigos/delta-e-medir-diferenca-de-cor/), o número que mede a diferença entre duas cores, só tem significado com um iluminante e um observador definidos: nas artes gráficas, tipicamente D50 e o observador padrão de 2°. Sem dizer a luz, «ΔE = 2» é meia frase.

E o **D65** (cerca de 6500 K), que talvez conheças dos monitores e da fotografia? É outro iluminante de luz do dia, mais azulado, usado como referência noutras áreas e como branco típico de ecrã. No soft proofing — ver a prova no monitor — há aqui uma tensão conhecida: o ecrã calibrado para D65 e a cabine D50 lado a lado nunca parecem exatamente iguais, porque não são a mesma luz. Quem compara prova de ecrã com folha impressa a sério calibra e ilumina de forma coerente, em vez de culpar o perfil.

## O papel também entra no jogo: branqueadores ópticos

Há um metamerismo escondido no próprio papel. Muitos papéis brancos contêm **branqueadores ópticos** (OBA, *optical brightening agents*): substâncias que absorvem luz ultravioleta, invisível, e a reemitem como luz azul visível. Resultado: sob luz com ultravioleta (luz do dia), o papel parece mais branco e azulado; sob luz de escritório, com pouco UV, parece mais baço e amarelado.

A edição de 2025 da ISO 3664 traz uma novidade que liga diretamente a isto: mantendo o D50 como referência, passa a haver **condições de observação com UV excluído**, pensadas para a iluminação LED dos interiores atuais, que praticamente não emite ultravioleta. Um papel com muito branqueador pode parecer de uma cor na cabine com UV e de outra num escritório com LED — e agora a norma prevê as duas situações.

Isto afeta diretamente a aprovação: a mesma tiragem pode parecer «limpa» na cabine e «suja» no escritório, ou o contrário, sem a tinta ter mudado. É uma das razões para os perfis ICC modernos tratarem a medição com UV de forma controlada (as condições M1 da ISO 13655) — e para a escolha do papel, que vês em [tipos de papel para impressão](/artigos/tipos-de-papel-para-impressao/), fazer parte da conversa sobre cor, não ser um detalhe posterior.

<div class="tech-box">
<div class="tech-label">Fotografia da prova no telemóvel não aprova cor</div>
<p>Enviar uma foto da folha pelo telemóvel para «ver se a cor está bem» junta todos os problemas: a luz do local, o balanço de brancos automático da câmara e o ecrã de quem recebe. Cada etapa muda a cor. Uma foto serve para confirmar conteúdo, posição e acabamentos — <strong>nunca para aprovar cor</strong>. Cor aprova-se na folha, sob luz combinada, ou contra uma <a href="/artigos/provas-de-cor-antes-da-tiragem/">prova contratual</a> vista em condições controladas.</p>
</div>

## Regras práticas

1. **Aprova provas sob D50.** Se a gráfica tem cabine de luz, é lá que a prova e a folha se comparam. Se aprovas em casa ou no escritório, sabe que estás a aprovar sob outra luz — e aceita a margem que isso implica. E depois de aprovada na cabine, vale a pena ver a peça também na luz onde ela vai viver — por exemplo, na loja ou na montra — para não haver surpresas: a cabine decide se está certo, o local de uso diz como vai ser visto.
2. **Compara sempre as duas amostras sob a mesma luz, ao mesmo tempo.** Prova numa sala e folha noutra não é comparação; é memória, e a memória da cor é péssima.
3. **Diz onde o produto vai viver.** Montra à luz do dia, prateleira sob LED quente, escritório sob fluorescente: se o destino tem uma luz dominante muito diferente da D50, vale a pena ver a cor também sob essa luz antes de fechar.
4. **Cor de marca crítica? Especifica e verifica.** Define a cor em Pantone e/ou valores Lab com iluminante declarado, e confirma a construção CMYK sob D50 e sob a luz do destino. É o par Pantone/CMYK que mais sofre de metamerismo.
5. **Não culpes a tiragem pelo que a luz fez.** Antes de reclamar «a cor mudou», repete a comparação nas condições combinadas. Se na cabine bate certo, a impressão cumpriu; o que falhou foi a expectativa sob outra luz.
6. **Papel muito branco e azulado merece atenção redobrada** — branqueadores ópticos fortes tornam a cor mais sensível à luz. Se a consistência entre ambientes é crítica, fala disso com a gráfica na escolha do papel.

## Confusões comuns

**«A cor está certa, vi no monitor.»**
O monitor emite luz; a folha reflete-a. São físicas diferentes, e o branco do ecrã (muitas vezes D65) não é a luz da cabine (D50). O monitor calibrado prevê bem; não substitui a prova vista em condições normalizadas.

**«Basta comprar uma lâmpada de 5000 K.»**
Não basta. Temperatura de cor não é espectro: uma lâmpada barata «5000 K» pode ter IRC baixo e picos que distorcem as cores. A cabine normalizada controla espectro, intensidade e envolvente — é o conjunto que faz o acordo valer.

**«Se o Delta E é pequeno, está igual em todo o lado.»**
O Delta E é medido sob um iluminante definido. Duas cores metaméricas podem ter ΔE quase zero sob D50 e divergir bem sob luz quente. O número é válido — nas condições em que foi medido.

**«O metamerismo é um defeito da gráfica.»**
Não: é física dos materiais. O defeito é aprovar sem combinar a luz. Com D50 combinada, gráfica e cliente estão a julgar a mesma cor.

## Em resumo

A cor que vês é **luz × objeto × observador**, e mudar a luz muda a cor. O **metamerismo** é o caso traiçoeiro: duas amostras feitas de materiais diferentes coincidem sob uma luz e divergem sob outra — Pantone contra CMYK, prova contra tiragem, papel com branqueadores ópticos entre o escritório e a rua. A defesa das artes gráficas é um acordo simples: **aprovar cor sob luz normalizada D50**, numa cabine conforme a ISO 3664, com envolvente neutra — a mesma luz que os perfis ICC e as medições de Delta E assumem. Combina a luz antes de discutir a cor, e metade das «cores erradas» desaparece.
