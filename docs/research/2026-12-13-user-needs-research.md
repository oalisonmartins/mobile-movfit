# Pesquisa de necessidades dos usuários — Movfit

Data: 2026-12-13. Escopo: fluxos novos, aprimoramentos e remoções. Composição corporal e Atividade/passos ficaram de fora (outras frentes cuidam deles).

## Como foi feito

- **O que o app já tem:** levantado nas rotas de `src/app`, em `src/presentation/screens`, em `docs/API_MAP.md` e nos nomes dos frames do canvas.
- **Pesquisa externa:** fóruns de produto (Fitbit, MyFitnessPal, Cronometer, Garmin), páginas de ajuda dos apps, lojas de apps e um estudo revisado por pares (BJHP 2025).
- **Limite das fontes:** muitos resultados sobre "o que o Reddit acha" vêm de blogs de concorrentes. Esses foram usados só como sinal fraco. Os sinais fortes são as threads de pedidos com votos, a documentação oficial e o estudo.

## O que o Movfit já tem (resumo)

| Área | O que existe |
| --- | --- |
| Conta | Cadastro, login (inclusive social), recuperar e alterar senha, exportar dados, excluir conta |
| Hoje | Metas de comer, beber e treinar, próxima ação, agenda, resumo semanal |
| Hidratação | Meta com clima e gestação, histórico do dia, gráfico de 7 dias, lembretes, desfazer |
| Dieta | Dieta ativa, refeições, busca de alimentos, código de barras, recentes (últimos 8, só no aparelho), receitas, histórico de dietas, editor com "Calcular para mim", prévia de porções, "Registrar tudo" do plano |
| Metas | Meta de macros com dia de treino e descanso, sugestões de evolução para aceitar ou recusar |
| Treino | Planos e pastas, editor, execução com tipos de série, RIR, notas e descanso, progressão dupla, resumo da sessão com recordes, compartilhar, histórico, sequência, radar muscular |
| Progresso | Peso com gráfico e lembrete, medidas corporais em 6 passos |
| Perfil | Preferências, perfil de saúde, precisão das metas, assinatura (mock), idioma, unidades, fuso |

Lacunas de API que afetam a experiência (de `docs/API_MAP.md`): não dá para **editar nem excluir** um alimento registrado, não dá para **excluir** um peso, não há favoritos no servidor, nome e e-mail são somente leitura, a assinatura é mockada e não há registro de push token.

---

## A. Fluxos novos (prioridade em ordem)

### A1. Repetir refeição ou dia ("Repetir ontem")

- **Problema:** quem come parecido todo dia precisa registrar tudo de novo. É o pedido de produto mais antigo e votado em vários apps.
- **Evidência:**
  - [Fitbit: copiar o registro de um dia para outro](https://community.fitbit.com/t5/Product-Feedback/Copy-food-log-from-one-day-to-another/idi-p/1312668/page/3), uma thread de vários anos com muitas páginas.
  - [Fitbit: copiar uma refeição para outro dia](https://community.fitbit.com/t5/Healthy-Eating/Easy-way-to-copy-amp-paste-everything-from-one-meal-e-g-breakfast-from/td-p/4977219).
  - [Cronometer: pedido de copiar e colar refeições](https://forums.cronometer.com/discussion/5014/feature-request-scanning-food-labels-to-create-custom-foods-copying-pasting-meals).
  - [Garmin: copiar alimento](https://forums.garmin.com/apps-software/mobile-apps-web/f/garmin-connect-web/429610/copy-food-in-nutrition).
  - [MyFitnessPal: copiar e lembrar refeições](https://blog.myfitnesspal.com/copy-and-remember-meals/), que mostra que o líder já tem isso.
  - [Estudo de caso "Smart Copy" do MFP](https://www.behance.net/gallery/34917723/MyFitnessPal-Smart-Copy): diz que o recurso foi o mais pedido em uma pesquisa com mais de 10 mil usuários (fonte secundária).
- **Hoje no Movfit:** há os recentes (8 itens, um por vez) e o "Registrar tudo", que só vale para a dieta planejada. Não dá para repetir o que foi comido de fato.
- **Fluxo proposto:**
  1. No menu de cada refeição na Dieta, a opção "Repetir de ontem" abre um sheet com os itens de ontem já marcados, cada um com a quantidade editável.
  2. "Registrar" grava os itens marcados e mostra um toast com "Desfazer".
  3. Para o dia inteiro, "Copiar outro dia" abre um seletor de data com a prévia dos totais.
- **Métricas:** tempo médio para registrar o dia, número de dias com registro por semana, uso de "Repetir".
- **Backend:** funciona com o `POST /nutrition-entries/me` atual, uma chamada por item. O ideal é um endpoint em lote. O "Desfazer" depende do DELETE (ver B1).

### A2. Histórico do exercício (detalhe do exercício)

- **Problema:** quem treina quer ver "como fui da última vez" e a curva de força de um exercício específico. Strong e Hevy tratam essa tela como básica.
- **Evidência:**
  - [Comparativo Hevy × Strong](https://setgraph.app/ai-blog/hevy-vs-strong): os dois registram recordes, e a diferença está na velocidade durante a sessão.
  - [Reclamação de recorde que "aparece quando quer" (Gravitus)](https://apps.apple.com/us/app/id965383840): ver os recordes de forma confiável importa.
- **Hoje no Movfit:** os recordes aparecem no resumo da sessão e como contagem no histórico. Não existe uma tela por exercício.
- **Fluxo proposto:** tocar no nome do exercício (na execução, no histórico ou no plano) abre um sheet ou tela com:
  - o recorde por categoria (maior carga, mais repetições, maior volume e 1RM estimado);
  - um gráfico de 1RM estimado ou de carga máxima por sessão;
  - as últimas 5 sessões, série por série;
  - a próxima progressão sugerida (já calculada no app).
- **Métricas:** aberturas por sessão, retenção de quem treina 3 vezes ou mais por semana.
- **Backend:** nenhum. Usa o histórico local mesclado com `GET /workouts/sessions/me`. O servidor só guarda 90 dias por padrão, então dá para pedir intervalos maiores com `from`.

### A3. Check-in semanal guiado

- **Problema:** a meta adaptativa só funciona se a pessoa se pesar e revisar a semana. No MacroFactor, o check-in semanal é o recurso mais elogiado.
- **Evidência:**
  - [Central de ajuda do MacroFactor: check-ins](https://help.macrofactorapp.com/en/articles/247-introduction-to-check-ins-and-coaching-modules).
  - [Como o MacroFactor ajusta a meta](https://help.macrofactorapp.com/en/articles/222-how-does-macrofactor-make-adjustments-for-a-weight-gain-or-weight-loss-goal).
  - [Fórum do Cronometer pedindo TDEE adaptativo](https://forums.cronometer.com/discussion/comment/21763/), onde montar o check-in em planilha é citado como trabalhoso.
- **Hoje no Movfit:** as peças existem, mas soltas: resumo semanal, sugestão de meta (aceitar ou recusar) e registro de peso.
- **Fluxo proposto:** em um dia escolhido (o mesmo do lembrete de pesagem), um card em Hoje abre 3 passos:
  1. Peso da semana.
  2. Como foi a semana: adesão de dieta, água e treino, vindos do resumo semanal.
  3. Ajuste da meta, com a sugestão de `pendingSuggestion` já explicada e as opções "Aceitar" ou "Manter".
  - Pode ser pulado e não gera cobrança.
- **Métricas:** taxa de check-ins concluídos, pesagens por mês, aceite de sugestões.
- **Backend:** nenhum endpoint novo. Talvez um campo de "último check-in", que também pode ficar no aparelho.

### A4. Fotos de progresso com comparação

- **Problema:** quando o peso para de cair, a pessoa desanima, e a foto mostra a mudança que a balança não mostra.
- **Evidência:**
  - [Boostcamp: fotos de progresso com comparação lado a lado](https://www.boostcamp.app/features/progress-photos).
  - [MyFitnessPal: usar fotos de antes e depois](https://blog.myfitnesspal.com/5-ways-to-use-before-and-after-photos-to-motivate/).
  - Vários apps dedicados só a isso, como [Progress Pics](https://apps.apple.com/us/app/-/id6758867697), o que sinaliza demanda.
  - Ressalva: as evidências são em grande parte de marketing.
- **Hoje no Movfit:** não existe.
- **Fluxo proposto:**
  1. Em Progresso, a seção "Fotos" leva a "Nova foto" com o guia de pose (frente, lado, costas) e uma silhueta da foto anterior em transparência.
  2. A galeria mostra as fotos por data.
  3. "Comparar" mostra duas datas lado a lado ou um slider, com o peso de cada data.
  - As fotos são **privadas por padrão** e podem ficar só no aparelho.
- **Métricas:** pessoas com 2 fotos ou mais, retenção em 60 dias de quem usa.
- **Backend:** a versão 1 pode ser só local. Sincronizar exige uma entidade de foto e usa o `POST /uploads/images` atual. Precisa de cuidado com privacidade (dado sensível) e de excluir tudo junto com a conta.

### A5. Lista de compras da dieta

- **Problema:** quem segue uma dieta planejada precisa transformar o plano em compras.
- **Evidência:**
  - [Pedido de planejamento de refeições no Bevel](https://feedback.bevel.health/feature-requests/p/meal-planning).
  - Apps como [Plan to Eat](https://apps.apple.com/us/app/plan-to-eat/id1215348056) e [Meal Planner & Grocery List](https://apps.apple.com/app/id1619509620) têm reviews que pedem: a lista não pode ser zerada ao editar o plano, deve aceitar itens avulsos e deve ter busca.
- **Hoje no Movfit:** a dieta tem refeições com alimentos e quantidades. Não há lista.
- **Fluxo proposto:**
  1. No menu da dieta ativa, "Lista de compras" pede o número de dias (7 por padrão).
  2. A lista soma as quantidades por alimento, com receitas abertas em ingredientes, agrupadas por categoria.
  3. Cada item tem checkbox. Há "Adicionar item" para itens avulsos e um botão de compartilhar em texto.
- **Métricas:** listas geradas, adesão à dieta na semana seguinte.
- **Backend:** nenhum. O cálculo é feito no app e fica salvo no aparelho.

### A6. (menor) Calculadora de anilhas e séries de aquecimento

- **Problema:** durante a série, a pessoa faz conta de cabeça para saber quais anilhas pôr em cada lado e como aquecer até a carga de trabalho.
- **Evidência:** é um recurso padrão em Gym Log, RackMath e [Alpha Progression](https://apps.apple.com/us/app/gym-workout-alpha-progression/id1462277793). Usuários do Strongsplit pedem "contador de anilhas".
- **Hoje no Movfit:** não existe. Os tipos de série já incluem aquecimento.
- **Fluxo proposto:** tocar na carga durante a execução abre um sheet com:
  - as anilhas por lado, com a barra configurável;
  - "Gerar aquecimento", que adiciona 2 a 4 séries de aquecimento (ex.: 40, 60 e 80%) sem contar no volume nem nos recordes.
- **Backend:** nenhum.

---

## B. Aprimoramentos do que já existe

| # | Item | Por quê | Proposta | Backend |
| --- | --- | --- | --- | --- |
| B1 | **Editar e excluir alimento registrado** | Hoje um registro errado fica para sempre e distorce metas e sugestões. É a maior lacuna da Dieta | Deslizar ou tocar no item: editar quantidade, trocar a refeição, excluir com "Desfazer" | **Precisa** de `PATCH`/`DELETE /nutrition-entries/me/:id` |
| B2 | Excluir peso registrado | Um peso digitado errado entra no gráfico e na meta adaptativa | Tocar no ponto ou na linha do histórico e escolher "Excluir" | **Precisa** de `DELETE /weight-logs/me/:id` |
| B3 | Favoritos e refeições salvas | Os recentes são só 8 e ficam no aparelho. O Lose It é elogiado por re-adicionar uma refeição inteira com um toque ([Cronometer](https://forums.cronometer.com/discussion/5014/feature-request-scanning-food-labels-to-create-custom-foods-copying-pasting-meals)) | Estrela no sheet do alimento, aba "Favoritos" em Adicionar alimento, "Salvar esta refeição" | Local na v1, endpoint depois |
| B4 | Tom neutro em metas e excessos | [Estudo BJHP 2025 (UCL)](https://www.ucl.ac.uk/news/2025/oct/emotional-strain-fitness-and-calorie-counting-apps-revealed) com [artigo aberto](https://pmc.ncbi.nlm.nih.gov/articles/PMC12541294/): cerca de 1/4 das queixas fala de vergonha e desmotivação por registrar comida "ruim" e por metas inalcançáveis | Revisar copies e cores: passar da meta não usa vermelho nem palavra de erro, só "acima da meta" com o próximo passo. Isso segue a decisão "Usar mesmo assim" | Não |
| B5 | Sequência com tolerância | Zerar a sequência por um dia perdido leva gente a abandonar o app ([Smashing 2026](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/), [Duolingo](https://blog.duolingo.com/how-duolingo-streak-builds-habit), [Mobbin, 859 streaks](https://mobbin.com/blog/streaks-are-about-losing-a-study-of-859-streak-designs)) | Destacar a `consistencyPercentage`, que a API já devolve, ao lado da sequência. Ao perder um dia, mostrar "Sua melhor sequência: X · consistência Y%" em vez de um zero seco. Dias de descanso planejados nunca quebram a sequência (verificar no backend) | Talvez ("congelar" exigiria regra no servidor) |
| B6 | Sessão sem sinal | Na academia o sinal costuma ser ruim. O envio pendente já existe | Mostrar no histórico o estado "Aguardando envio" e o botão "Tentar agora" | Não |

## C. Remover ou simplificar

| # | Item | Por quê | Proposta |
| --- | --- | --- | --- |
| C1 | Tela de Assinatura com planos mockados e botões "em breve" | Um caminho sem saída frustra e passa a impressão de app inacabado | Esconder a entrada no Perfil até existir checkout. Se precisar manter, trocar por um card "Em breve: Movfit Pro" sem botões |
| C2 | Linhas de nome e e-mail que parecem editáveis | São somente leitura (sem endpoint) | Mostrar como texto, sem chevron, ou liberar a edição de nome quando houver `PATCH` |
| C3 | Arquivar **e** apagar receita | São duas ações destrutivas parecidas no mesmo menu | Deixar "Arquivar" como ação principal e "Apagar" só dentro de Arquivadas |
| C4 | Medidas corporais no onboarding (verificar) | Cada passo a mais no onboarding reduz a conclusão, e medir com fita na hora de instalar é atrito | Garantir que o passo seja pulável e sugerir de novo depois, no check-in (A3) |

---

## Recomendação para o canvas agora

- **Fluxos para desenhar (página "Novos fluxos"):** A1 Repetir refeição/dia, A2 Histórico do exercício, A3 Check-in semanal, A4 Fotos de progresso, A5 Lista de compras. A6 entra se sobrar tempo, como um sheet simples.
- **Aprimoramentos para desenhar nas páginas existentes:**
  - B1, editar e excluir alimento: sheet de ações e estado "Desfazer" (Dieta & Receitas).
  - B5, sequência com consistência: card no Treino e estado "sequência perdida".
  - B4, tom neutro: estado "acima da meta" na Dieta.
  - B2, excluir peso: em Progresso.
- **Remoções para refletir no canvas:** C1 (tirar a Assinatura do Perfil ou mostrar o card "em breve") e C2 (linhas de nome e e-mail sem chevron).
- **Dependências de backend a avisar o time:** `PATCH`/`DELETE` de `nutrition-entries`, `DELETE` de `weight-logs`, endpoint em lote para registrar alimentos e entidade de foto de progresso (opcional).
