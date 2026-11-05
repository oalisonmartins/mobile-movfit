# Movfit — relatório de acessibilidade de cor

Auditoria dos **80 pares de cor de uso real** do app (os que `buildColors()` monta em `src/constants/theme.ts`), nos dois modos, antes e depois da nova paleta.

Cada par foi medido em **contraste WCAG 2.1** e em **APCA (Lc)**, o modelo do rascunho WCAG 3 que leva em conta a polaridade do texto. As cinco séries de gráfico passaram ainda por simulação de **protanopia, deuteranopia e tritanopia**.

## Critérios aplicados

| Papel | O que é | Mínimo | Base |
| --- | --- | --- | --- |
| texto | qualquer texto até 18,66 px, placeholder incluído | 4,5:1 | WCAG 1.4.3 (AA) |
| controle/gráfico | borda de campo, switch, seleção, foco, ícone, série | 3:1 | WCAG 1.4.11 |
| contorno | divisória e borda de painel | 1,5:1 | perceptibilidade (não é exigência) |
| superfície | degrau tonal (trilho, tinta, painel em destaque) | 1,2:1 | perceptibilidade |

> Placeholder **é texto**: a isenção de 1.4.3 vale para texto decorativo e logotipos, não para o rótulo que explica o campo. Por isso ele entra no critério de 4,5:1.

## Resultado

| Modo | Pares | Reprovados antes | Reprovados depois |
| --- | --- | --- | --- |
| claro | 83 | **13** | **0** |
| escuro | 83 | **13** | **0** |

Os três pares a mais por modo são os tokens de estado dos botões, que não existiam
antes: `dangerHover` (destrutivo pressionado), `ink` sobre `track` (outline
pressionado) e `muted2` sobre `track` (rótulo inerte). Ver "Botões" abaixo.

## O que estava reprovado

| Par | Modo | Antes | Depois | Mínimo |
| --- | --- | --- | --- | --- |
| placeholder sobre card | claro | 2,56:1 FALHA | **5,76:1** AA | 4,5:1 |
| placeholder sobre card | escuro | 3,28:1 FALHA | **5,80:1** AA | 4,5:1 |
| placeholder sobre background | claro | 2,40:1 FALHA | **5,40:1** AA | 4,5:1 |
| placeholder sobre background | escuro | 3,53:1 FALHA | **6,29:1** AA | 4,5:1 |
| #fff sobre início do degradê brandGlow | claro | 4,16:1 FALHA | **5,57:1** AA | 4,5:1 |
| #fff sobre início do degradê brandGlow | escuro | 4,16:1 FALHA | **5,57:1** AA | 4,5:1 |
| featuredLine sobre featured | claro | 1,46:1 FRACO | **3,00:1** OK | 1,5:1 |
| featuredLine sobre featured | escuro | 1,41:1 FRACO | **3,01:1** OK | 1,5:1 |
| featured sobre background (borda do painel) | claro | 1,09:1 FRACO | **1,41:1** OK | 1,2:1 |
| featured sobre background (borda do painel) | escuro | 1,09:1 FRACO | **1,68:1** OK | 1,2:1 |
| line (borda do card) sobre card | claro | 1,19:1 FRACO | **1,71:1** OK | 1,5:1 |
| line (borda do card) sobre card | escuro | 1,20:1 FRACO | **1,71:1** OK | 1,5:1 |
| line2 (borda de campo) sobre card | claro | 1,30:1 FALHA | **3,27:1** OK | 3:1 |
| line2 (borda de campo) sobre card | escuro | 1,35:1 FALHA | **3,05:1** OK | 3:1 |
| line2 (borda de campo) sobre background | claro | 1,22:1 FALHA | **3,07:1** OK | 3:1 |
| line2 (borda de campo) sobre background | escuro | 1,46:1 FALHA | **3,31:1** OK | 3:1 |
| track (trilho) sobre card | claro | 1,15:1 FRACO | **1,25:1** OK | 1,2:1 |
| track (trilho) sobre card | escuro | 1,11:1 FRACO | **1,25:1** OK | 1,2:1 |
| trackOff do switch sobre card | claro | 1,30:1 FALHA | **3,27:1** OK | 3:1 |
| trackOff do switch sobre card | escuro | 1,35:1 FALHA | **3,05:1** OK | 3:1 |
| grade do gráfico (line) sobre card | claro | 1,19:1 FRACO | **1,71:1** OK | 1,5:1 |
| grade do gráfico (line) sobre card | escuro | 1,20:1 FRACO | **1,71:1** OK | 1,5:1 |
| check branco sobre success | claro | 3,40:1 FALHA | token trocado | 4,5:1 |
| check branco sobre success | escuro | 1,90:1 FALHA | token trocado | 4,5:1 |
| realce do esqueleto sobre a base | claro | 1,13:1 FRACO | **1,35:1** OK | 1,2:1 |
| onBrand (#fff) sobre brandHover (pressionado) | escuro | 4,04:1 FALHA | **8,24:1** AAA | 4,5:1 |

## Tabela completa — modo claro

| Par | Tipo | Frente / fundo | WCAG | APCA | Mínimo |
| --- | --- | --- | --- | --- | --- |
| ink sobre background | texto | `#2c2b34` / `#f8f7fc` | 13,11:1 AAA | Lc +96 | 4,5:1 |
| ink sobre card | texto | `#2c2b34` / `#ffffff` | 13,98:1 AAA | Lc +101 | 4,5:1 |
| ink2 sobre background | texto | `#46454e` / `#f8f7fc` | 8,87:1 AAA | Lc +87 | 4,5:1 |
| ink2 sobre card | texto | `#46454e` / `#ffffff` | 9,45:1 AAA | Lc +92 | 4,5:1 |
| muted2 (texto auxiliar) sobre background | texto | `#5d5d66` / `#f8f7fc` | 6,11:1 AA | Lc +78 | 4,5:1 |
| muted2 (texto auxiliar) sobre card | texto | `#5d5d66` / `#ffffff` | 6,52:1 AA | Lc +82 | 4,5:1 |
| muted2 sobre track | texto | `#5d5d66` / `#e6e5ed` | 5,21:1 AA | Lc +67 | 4,5:1 |
| placeholder sobre card | texto | `#66656d` / `#ffffff` | 5,76:1 AA | Lc +79 | 4,5:1 |
| placeholder sobre background | texto | `#66656d` / `#f8f7fc` | 5,40:1 AA | Lc +74 | 4,5:1 |
| brandText (link) sobre background | texto | `#6039cf` / `#f8f7fc` | 6,60:1 AA | Lc +79 | 4,5:1 |
| brandText (link) sobre card | texto | `#6039cf` / `#ffffff` | 7,04:1 AAA | Lc +84 | 4,5:1 |
| brandText sobre brandTint | texto | `#6039cf` / `#ebe8fc` | 5,86:1 AA | Lc +71 | 4,5:1 |
| brandText sobre brandSoft | texto | `#6039cf` / `#dad5fe` | 5,00:1 AA | Lc +62 | 4,5:1 |
| brandInk sobre brandSoft | texto | `#451ea6` / `#dad5fe` | 7,50:1 AAA | Lc +71 | 4,5:1 |
| onBrand (#fff) sobre brand (botão primário) | texto | `#ffffff` / `#6a2cf0` | 6,50:1 AA | Lc -86 | 4,5:1 |
| onBrand (#fff) sobre brandHover (pressionado) | texto | `#ffffff` / `#5824cd` | 8,24:1 AAA | Lc -92 | 4,5:1 |
| #fff sobre início do degradê brandGlow | texto | `#ffffff` / `#7240f5` | 5,57:1 AA | Lc -82 | 4,5:1 |
| #fff sobre fim do degradê brandGlowEnd | texto | `#ffffff` / `#5824cd` | 8,24:1 AAA | Lc -92 | 4,5:1 |
| brand (foco/borda ativa) sobre card | controle/gráfico | `#6a2cf0` / `#ffffff` | 6,50:1 ok | Lc +81 | 3:1 |
| brand (foco/borda ativa) sobre background | controle/gráfico | `#6a2cf0` / `#f8f7fc` | 6,10:1 ok | Lc +76 | 3:1 |
| preenchimento de barra/anel sobre track | controle/gráfico | `#6a2cf0` / `#e6e5ed` | 5,20:1 ok | Lc +66 | 3:1 |
| featuredTitle sobre featured | texto | `#2c2b34` / `#d3cdff` | 9,28:1 AAA | Lc +75 | 4,5:1 |
| featuredText sobre featured | texto | `#451ea6` / `#d3cdff` | 7,01:1 AAA | Lc +67 | 4,5:1 |
| featuredAccent sobre featured | controle/gráfico | `#6a2cf0` / `#d3cdff` | 4,32:1 ok | Lc +55 | 3:1 |
| featuredLine sobre featured | contorno | `#7a5fe9` / `#d3cdff` | 3,00:1 ok | Lc +45 | 1,5:1 |
| featured sobre background (borda do painel) | superfície | `#d3cdff` / `#f8f7fc` | 1,41:1 ok | Lc +19 | 1,2:1 |
| line (borda do card) sobre card | contorno | `#c6c5cf` / `#ffffff` | 1,71:1 ok | Lc +31 | 1,5:1 |
| line2 (borda de campo) sobre card | controle/gráfico | `#8e8d98` / `#ffffff` | 3,27:1 ok | Lc +60 | 3:1 |
| line2 (borda de campo) sobre background | controle/gráfico | `#8e8d98` / `#f8f7fc` | 3,07:1 ok | Lc +56 | 3:1 |
| track (trilho) sobre card | superfície | `#e6e5ed` / `#ffffff` | 1,25:1 ok | Lc +12 | 1,2:1 |
| trackOff do switch sobre card | controle/gráfico | `#8e8d98` / `#ffffff` | 3,27:1 ok | Lc +60 | 3:1 |
| success (ícone) sobre card | controle/gráfico | `#0ea053` / `#ffffff` | 3,40:1 ok | Lc +61 | 3:1 |
| successInk sobre card | texto | `#006e35` / `#ffffff` | 6,40:1 AA | Lc +81 | 4,5:1 |
| successInk sobre successSoft | texto | `#006e35` / `#e8f8eb` | 5,81:1 AA | Lc +75 | 4,5:1 |
| success (ícone) sobre successSoft | controle/gráfico | `#0ea053` / `#e8f8eb` | 3,09:1 ok | Lc +54 | 3:1 |
| #fff sobre successStrong | texto | `#ffffff` / `#008542` | 4,74:1 AA | Lc -78 | 4,5:1 |
| warning (ícone) sobre card | controle/gráfico | `#ca8400` / `#ffffff` | 3,08:1 ok | Lc +57 | 3:1 |
| warningInk sobre card | texto | `#7d5000` / `#ffffff` | 6,95:1 AA | Lc +84 | 4,5:1 |
| warningInk sobre warningSoft | texto | `#7d5000` / `#fdf1e2` | 6,25:1 AA | Lc +76 | 4,5:1 |
| info (ícone) sobre card | controle/gráfico | `#0095b7` / `#ffffff` | 3,51:1 ok | Lc +62 | 3:1 |
| infoInk sobre card | texto | `#00657e` / `#ffffff` | 6,64:1 AA | Lc +82 | 4,5:1 |
| infoInk sobre infoSoft | texto | `#00657e` / `#e2f7ff` | 6,00:1 AA | Lc +75 | 4,5:1 |
| pink (ícone) sobre card | controle/gráfico | `#c14f9c` / `#ffffff` | 4,32:1 ok | Lc +69 | 3:1 |
| pinkInk sobre card | texto | `#89386f` / `#ffffff` | 7,35:1 AAA | Lc +85 | 4,5:1 |
| pinkInk sobre pinkSoft | texto | `#89386f` / `#ffedf7` | 6,54:1 AA | Lc +77 | 4,5:1 |
| danger (ícone) sobre card | controle/gráfico | `#c63c3e` / `#ffffff` | 5,10:1 ok | Lc +74 | 3:1 |
| dangerInk sobre card | texto | `#963635` / `#ffffff` | 7,30:1 AAA | Lc +85 | 4,5:1 |
| dangerInk sobre dangerSoft | texto | `#963635` / `#ffeeed` | 6,50:1 AA | Lc +77 | 4,5:1 |
| danger (texto de erro) sobre card | texto | `#c63c3e` / `#ffffff` | 5,10:1 AA | Lc +74 | 4,5:1 |
| danger (texto de erro) sobre background | texto | `#c63c3e` / `#f8f7fc` | 4,79:1 AA | Lc +70 | 4,5:1 |
| #fff sobre dangerStrong (botão destrutivo) | texto | `#ffffff` / `#ba3e3e` | 5,46:1 AA | Lc -82 | 4,5:1 |
| #fff sobre dangerStrong (badge da topbar) | texto | `#ffffff` / `#ba3e3e` | 5,46:1 AA | Lc -82 | 4,5:1 |
| série 1 do gráfico sobre card | controle/gráfico | `#6a2cf0` / `#ffffff` | 6,50:1 ok | Lc +81 | 3:1 |
| série 2 (chartGreen) sobre card | controle/gráfico | `#00aa56` / `#ffffff` | 3,05:1 ok | Lc +57 | 3:1 |
| série 3 (chartBlue) sobre card | controle/gráfico | `#00a0c5` / `#ffffff` | 3,07:1 ok | Lc +57 | 3:1 |
| série 4 (chartOrange) sobre card | controle/gráfico | `#935a00` / `#ffffff` | 5,67:1 ok | Lc +78 | 3:1 |
| série 5 (chartPink) sobre card | controle/gráfico | `#b02a83` / `#ffffff` | 5,99:1 ok | Lc +79 | 3:1 |
| grade do gráfico (line) sobre card | contorno | `#c6c5cf` / `#ffffff` | 1,71:1 ok | Lc +31 | 1,5:1 |
| eixo do gráfico (muted2) sobre card | texto | `#5d5d66` / `#ffffff` | 6,52:1 AA | Lc +82 | 4,5:1 |
| ícone inativo do dock sobre dockSurface | controle/gráfico | `#5d5d66` / `#fbfbfe` | 6,31:1 ok | Lc +80 | 3:1 |
| ícone ativo do dock sobre brandTint | controle/gráfico | `#6039cf` / `#ebe8fc` | 5,86:1 ok | Lc +71 | 3:1 |
| dockSurface sobre background (delimitado por borda + sombra) | informativo | `#fbfbfe` / `#f8f7fc` | 1,03:1 — | Lc +0 | — |
| borda selecionada (brand) sobre card | controle/gráfico | `#6a2cf0` / `#ffffff` | 6,50:1 ok | Lc +81 | 3:1 |
| texto do chip selecionado sobre brandTint | texto | `#6039cf` / `#ebe8fc` | 5,86:1 AA | Lc +71 | 4,5:1 |
| texto do chip outline (ink2) sobre card | texto | `#46454e` / `#ffffff` | 9,45:1 AAA | Lc +92 | 4,5:1 |
| #fff sobre brand (dia selecionado) | texto | `#ffffff` / `#6a2cf0` | 6,50:1 AA | Lc -86 | 4,5:1 |
| tipo de série WARM_UP sobre card | texto | `#7d5000` / `#ffffff` | 6,95:1 AA | Lc +84 | 4,5:1 |
| tipo de série FEEDER sobre card | texto | `#00657e` / `#ffffff` | 6,64:1 AA | Lc +82 | 4,5:1 |
| tipo de série DROP_SET sobre card | texto | `#89386f` / `#ffffff` | 7,35:1 AAA | Lc +85 | 4,5:1 |
| tipo de série FAILURE sobre card | texto | `#963635` / `#ffffff` | 7,30:1 AAA | Lc +85 | 4,5:1 |
| série concluída: successInk sobre successSoft | texto | `#006e35` / `#e8f8eb` | 5,81:1 AA | Lc +75 | 4,5:1 |
| água: infoInk sobre infoSoft | texto | `#00657e` / `#e2f7ff` | 6,00:1 AA | Lc +75 | 4,5:1 |
| água: anel info sobre card | controle/gráfico | `#0095b7` / `#ffffff` | 3,51:1 ok | Lc +62 | 3:1 |
| avatarText sobre avatarBackground | texto | `#6039cf` / `#dad5fe` | 5,00:1 AA | Lc +62 | 4,5:1 |
| iconButton: ink2 sobre card | controle/gráfico | `#46454e` / `#ffffff` | 9,45:1 ok | Lc +92 | 3:1 |
| saudação: brandText sobre background | texto | `#6039cf` / `#f8f7fc` | 6,60:1 AA | Lc +79 | 4,5:1 |
| realce do esqueleto sobre a base | superfície | `#c7c6d0` / `#e6e5ed` | 1,35:1 ok | Lc +15 | 1,2:1 |
| check branco sobre successStrong (série concluída) | texto | `#ffffff` / `#008542` | 4,74:1 AA | Lc -78 | 4,5:1 |
| esqueleto: shimmer sobre o trilho | superfície | `#c7c6d0` / `#e6e5ed` | 1,35:1 ok | Lc +15 | 1,2:1 |
| #fff sobre warningStrong | texto | `#ffffff` / `#976200` | 5,17:1 AA | Lc -81 | 4,5:1 |

## Tabela completa — modo escuro

| Par | Tipo | Frente / fundo | WCAG | APCA | Mínimo |
| --- | --- | --- | --- | --- | --- |
| ink sobre background | texto | `#e0dfea` / `#12111e` | 14,15:1 AAA | Lc -87 | 4,5:1 |
| ink sobre card | texto | `#e0dfea` / `#1a1a26` | 13,05:1 AAA | Lc -86 | 4,5:1 |
| ink2 sobre background | texto | `#bfbfca` / `#12111e` | 10,24:1 AAA | Lc -68 | 4,5:1 |
| ink2 sobre card | texto | `#bfbfca` / `#1a1a26` | 9,45:1 AAA | Lc -67 | 4,5:1 |
| muted2 (texto auxiliar) sobre background | texto | `#9f9ea9` / `#12111e` | 7,06:1 AAA | Lc -50 | 4,5:1 |
| muted2 (texto auxiliar) sobre card | texto | `#9f9ea9` / `#1a1a26` | 6,51:1 AA | Lc -49 | 4,5:1 |
| muted2 sobre track | texto | `#9f9ea9` / `#2c2c39` | 5,20:1 AA | Lc -46 | 4,5:1 |
| placeholder sobre card | texto | `#95959f` / `#1a1a26` | 5,80:1 AA | Lc -44 | 4,5:1 |
| placeholder sobre background | texto | `#95959f` / `#12111e` | 6,29:1 AA | Lc -45 | 4,5:1 |
| brandText (link) sobre background | texto | `#ada0ff` / `#12111e` | 8,22:1 AAA | Lc -57 | 4,5:1 |
| brandText (link) sobre card | texto | `#ada0ff` / `#1a1a26` | 7,58:1 AAA | Lc -56 | 4,5:1 |
| brandText sobre brandTint | texto | `#ada0ff` / `#292451` | 6,31:1 AA | Lc -53 | 4,5:1 |
| brandText sobre brandSoft | texto | `#ada0ff` / `#352b6c` | 5,40:1 AA | Lc -51 | 4,5:1 |
| brandInk sobre brandSoft | texto | `#bcb2ff` / `#352b6c` | 6,39:1 AA | Lc -59 | 4,5:1 |
| onBrand (#fff) sobre brand (botão primário) | texto | `#ffffff` / `#7240f5` | 5,57:1 AA | Lc -82 | 4,5:1 |
| onBrand (#fff) sobre brandHover (pressionado) | texto | `#ffffff` / `#5824cd` | 8,24:1 AAA | Lc -92 | 4,5:1 |
| #fff sobre início do degradê brandGlow | texto | `#ffffff` / `#7240f5` | 5,57:1 AA | Lc -82 | 4,5:1 |
| #fff sobre fim do degradê brandGlowEnd | texto | `#ffffff` / `#451ea6` | 10,56:1 AAA | Lc -97 | 4,5:1 |
| brand (foco/borda ativa) sobre card | controle/gráfico | `#7240f5` / `#1a1a26` | 3,09:1 ok | Lc -23 | 3:1 |
| brand (foco/borda ativa) sobre background | controle/gráfico | `#7240f5` / `#12111e` | 3,35:1 ok | Lc -24 | 3:1 |
| preenchimento de barra/anel sobre track | controle/gráfico | `#8b6fff` / `#2c2c39` | 3,81:1 ok | Lc -34 | 3:1 |
| featuredTitle sobre featured | texto | `#ffffff` / `#3d2c84` | 11,10:1 AAA | Lc -99 | 4,5:1 |
| featuredText sobre featured | texto | `#bcb2ff` / `#3d2c84` | 5,79:1 AA | Lc -57 | 4,5:1 |
| featuredAccent sobre featured | controle/gráfico | `#ada0ff` / `#3d2c84` | 4,89:1 ok | Lc -49 | 3:1 |
| featuredLine sobre featured | contorno | `#857ad1` / `#3d2c84` | 3,01:1 ok | Lc -29 | 1,5:1 |
| featured sobre background (borda do painel) | superfície | `#3d2c84` / `#12111e` | 1,68:1 ok | Lc -7 | 1,2:1 |
| line (borda do card) sobre card | contorno | `#41414c` / `#1a1a26` | 1,71:1 ok | Lc -8 | 1,5:1 |
| line2 (borda de campo) sobre card | controle/gráfico | `#676673` / `#1a1a26` | 3,05:1 ok | Lc -22 | 3:1 |
| line2 (borda de campo) sobre background | controle/gráfico | `#676673` / `#12111e` | 3,31:1 ok | Lc -23 | 3:1 |
| track (trilho) sobre card | superfície | `#2c2c39` / `#1a1a26` | 1,25:1 ok | Lc -1 | 1,2:1 |
| trackOff do switch sobre card | controle/gráfico | `#676673` / `#1a1a26` | 3,05:1 ok | Lc -22 | 3:1 |
| success (ícone) sobre card | controle/gráfico | `#6ed08c` / `#1a1a26` | 9,07:1 ok | Lc -65 | 3:1 |
| successInk sobre card | texto | `#b3e6bf` / `#1a1a26` | 12,29:1 AAA | Lc -83 | 4,5:1 |
| successInk sobre successSoft | texto | `#b3e6bf` / `#122d1a` | 10,58:1 AAA | Lc -81 | 4,5:1 |
| success (ícone) sobre successSoft | controle/gráfico | `#6ed08c` / `#122d1a` | 7,81:1 ok | Lc -63 | 3:1 |
| #fff sobre successStrong | texto | `#ffffff` / `#008542` | 4,74:1 AA | Lc -78 | 4,5:1 |
| warning (ícone) sobre card | controle/gráfico | `#fbb961` / `#1a1a26` | 10,01:1 ok | Lc -70 | 3:1 |
| warningInk sobre card | texto | `#f7d0a1` / `#1a1a26` | 11,88:1 AAA | Lc -80 | 4,5:1 |
| warningInk sobre warningSoft | texto | `#f7d0a1` / `#342208` | 10,51:1 AAA | Lc -79 | 4,5:1 |
| info (ícone) sobre card | controle/gráfico | `#4cc8ee` / `#1a1a26` | 8,86:1 ok | Lc -64 | 3:1 |
| infoInk sobre card | texto | `#a0e3fb` / `#1a1a26` | 12,20:1 AAA | Lc -82 | 4,5:1 |
| infoInk sobre infoSoft | texto | `#a0e3fb` / `#022b37` | 10,60:1 AAA | Lc -80 | 4,5:1 |
| pink (ícone) sobre card | controle/gráfico | `#f293d0` / `#1a1a26` | 8,08:1 ok | Lc -59 | 3:1 |
| pinkInk sobre card | texto | `#fbc5e5` / `#1a1a26` | 11,66:1 AAA | Lc -79 | 4,5:1 |
| pinkInk sobre pinkSoft | texto | `#fbc5e5` / `#361c2c` | 10,46:1 AAA | Lc -78 | 4,5:1 |
| danger (ícone) sobre card | controle/gráfico | `#ff958f` / `#1a1a26` | 8,16:1 ok | Lc -60 | 3:1 |
| dangerInk sobre card | texto | `#ffc8c3` / `#1a1a26` | 11,73:1 AAA | Lc -80 | 4,5:1 |
| dangerInk sobre dangerSoft | texto | `#ffc8c3` / `#3a1c1a` | 10,51:1 AAA | Lc -78 | 4,5:1 |
| danger (texto de erro) sobre card | texto | `#ff958f` / `#1a1a26` | 8,16:1 AAA | Lc -60 | 4,5:1 |
| danger (texto de erro) sobre background | texto | `#ff958f` / `#12111e` | 8,85:1 AAA | Lc -61 | 4,5:1 |
| #fff sobre dangerStrong (botão destrutivo) | texto | `#ffffff` / `#b64242` | 5,46:1 AA | Lc -82 | 4,5:1 |
| #fff sobre dangerStrong (badge da topbar) | texto | `#ffffff` / `#b64242` | 5,46:1 AA | Lc -82 | 4,5:1 |
| série 1 do gráfico sobre card | controle/gráfico | `#8b6fff` / `#1a1a26` | 4,77:1 ok | Lc -37 | 3:1 |
| série 2 (chartGreen) sobre card | controle/gráfico | `#56dc85` / `#1a1a26` | 9,82:1 ok | Lc -70 | 3:1 |
| série 3 (chartBlue) sobre card | controle/gráfico | `#2ecaf5` / `#1a1a26` | 8,92:1 ok | Lc -65 | 3:1 |
| série 4 (chartOrange) sobre card | controle/gráfico | `#bf7600` / `#1a1a26` | 4,76:1 ok | Lc -37 | 3:1 |
| série 5 (chartPink) sobre card | controle/gráfico | `#c64998` / `#1a1a26` | 3,94:1 ok | Lc -31 | 3:1 |
| grade do gráfico (line) sobre card | contorno | `#41414c` / `#1a1a26` | 1,71:1 ok | Lc -8 | 1,5:1 |
| eixo do gráfico (muted2) sobre card | texto | `#9f9ea9` / `#1a1a26` | 6,51:1 AA | Lc -49 | 4,5:1 |
| ícone inativo do dock sobre dockSurface | controle/gráfico | `#9f9ea9` / `#191925` | 6,58:1 ok | Lc -49 | 3:1 |
| ícone ativo do dock sobre brandTint | controle/gráfico | `#ada0ff` / `#292451` | 6,31:1 ok | Lc -53 | 3:1 |
| dockSurface sobre background (delimitado por borda + sombra) | informativo | `#191925` / `#12111e` | 1,07:1 — | Lc +1 | — |
| borda selecionada (brand) sobre card | controle/gráfico | `#7240f5` / `#1a1a26` | 3,09:1 ok | Lc -23 | 3:1 |
| texto do chip selecionado sobre brandTint | texto | `#ada0ff` / `#292451` | 6,31:1 AA | Lc -53 | 4,5:1 |
| texto do chip outline (ink2) sobre card | texto | `#bfbfca` / `#1a1a26` | 9,45:1 AAA | Lc -67 | 4,5:1 |
| #fff sobre brand (dia selecionado) | texto | `#ffffff` / `#7240f5` | 5,57:1 AA | Lc -82 | 4,5:1 |
| tipo de série WARM_UP sobre card | texto | `#f7d0a1` / `#1a1a26` | 11,88:1 AAA | Lc -80 | 4,5:1 |
| tipo de série FEEDER sobre card | texto | `#a0e3fb` / `#1a1a26` | 12,20:1 AAA | Lc -82 | 4,5:1 |
| tipo de série DROP_SET sobre card | texto | `#fbc5e5` / `#1a1a26` | 11,66:1 AAA | Lc -79 | 4,5:1 |
| tipo de série FAILURE sobre card | texto | `#ffc8c3` / `#1a1a26` | 11,73:1 AAA | Lc -80 | 4,5:1 |
| série concluída: successInk sobre successSoft | texto | `#b3e6bf` / `#122d1a` | 10,58:1 AAA | Lc -81 | 4,5:1 |
| água: infoInk sobre infoSoft | texto | `#a0e3fb` / `#022b37` | 10,60:1 AAA | Lc -80 | 4,5:1 |
| água: anel info sobre card | controle/gráfico | `#4cc8ee` / `#1a1a26` | 8,86:1 ok | Lc -64 | 3:1 |
| avatarText sobre avatarBackground | texto | `#ada0ff` / `#352b6c` | 5,40:1 AA | Lc -51 | 4,5:1 |
| iconButton: ink2 sobre card | controle/gráfico | `#bfbfca` / `#1a1a26` | 9,45:1 ok | Lc -67 | 3:1 |
| saudação: brandText sobre background | texto | `#ada0ff` / `#12111e` | 8,22:1 AAA | Lc -57 | 4,5:1 |
| realce do esqueleto sobre a base | superfície | `#41404c` / `#2c2c39` | 1,35:1 ok | Lc -4 | 1,2:1 |
| check branco sobre successStrong (série concluída) | texto | `#ffffff` / `#008542` | 4,74:1 AA | Lc -78 | 4,5:1 |
| esqueleto: shimmer sobre o trilho | superfície | `#41404c` / `#2c2c39` | 1,35:1 ok | Lc -4 | 1,2:1 |
| #fff sobre warningStrong | texto | `#ffffff` / `#976200` | 5,17:1 AA | Lc -81 | 4,5:1 |

## Botões

O estado desativado era `opacity: 0.5` no `Pressable` inteiro. Isso compõe o rótulo
**e** o preenchimento contra o fundo da tela ao mesmo tempo, então o texto branco do
botão principal descia junto com o roxo:

| Par | Modo | Antes (opacidade) | Depois (`colors.disabled`) | Mínimo |
| --- | --- | --- | --- | --- |
| rótulo sobre o preenchimento, botão bloqueado | claro | 2,45:1 FALHA | **5,21:1** AA | 4,5:1 |
| rótulo sobre o preenchimento, botão bloqueado | escuro | 3,13:1 FALHA | **5,20:1** AA | 4,5:1 |
| `#fff` sobre `dangerHover` (destrutivo pressionado) | claro | — | **6,96:1** AA | 4,5:1 |
| `#fff` sobre `dangerHover` (destrutivo pressionado) | escuro | — | **6,94:1** AA | 4,5:1 |
| `ink` sobre `track` (outline pressionado) | claro | — | **11,18:1** AAA | 4,5:1 |
| `ink` sobre `track` (outline pressionado) | escuro | — | **10,42:1** AAA | 4,5:1 |

A WCAG 2.1 **isenta componente inativo** do 1.4.3 (nota do critério: "Texto ou imagem
de texto que faz parte de um componente de interface inativo não tem requisito de
contraste"). Ou seja: isso não era uma reprovação formal, era ilegibilidade. Quem está
diante de um botão desativado ainda precisa ler o que está desativado, e por isso o
estado passou a vir da família neutra — fundo `track`, rótulo e ícone `muted2`, borda
`line` — em vez de transparência.

O preenchimento inerte fica recuado 1,17:1 (claro) e 1,36:1 (escuro) contra o fundo da
tela, e a borda em 1,60:1 e 1,85:1. São valores de superfície, não de controle: a WCAG
1.4.11 também isenta componente desativado, e aqui o que precisa ser visto é o rótulo.

**Carregando usa a mesma aparência de desativado**, porque nos dois casos o toque não
faz nada. A primeira tentativa separou os dois e deixou o botão carregando com a cor
da variante — ficava indistinguível de um botão ativo, convidando ao toque. O que
distingue os estados é o conteúdo (spinner) e `accessibilityState`: `disabled` nos
dois, `busy` só no carregando.

As mesmas três telas que tinham `opacity` fixa para desativado (`WaterButton` 0,5;
`ChipToggle` 0,45; `MetricInput` 0,35 — três valores para o mesmo estado, nenhum do
tema) passaram a ler `colors.disabled`.

## Daltonismo

Séries equiluminantes são harmônicas, mas **colapsam** quando o matiz deixa de ser percebido: sem matiz, só sobra a luminosidade, e se ela é igual as séries viram a mesma cor. A paleta antiga usava um nível único de luminosidade para as cinco séries; a nova as escalona em dois patamares, mantendo todas com 3:1 contra o card.

Distância perceptual (OKLab) do par mais próximo entre as cinco séries:

| Modo | Visão | Antes | Depois |
| --- | --- | --- | --- |
| claro | normal | 0,160 | **0,172** |
| claro | protanopia | 0,106 | **0,165** |
| claro | deuteranopia | 0,045 | **0,125** |
| claro | tritanopia | 0,019 | **0,023** |
| escuro | normal | 0,160 | **0,178** |
| escuro | protanopia | 0,101 | **0,162** |
| escuro | deuteranopia | 0,056 | **0,165** |
| escuro | tritanopia | 0,025 | **0,023** |

A tritanopia (azul–amarelo, cerca de 0,01% das pessoas) continua baixa: verde e azul colapsam um no outro e não há como separá-los só por cor dentro de uma paleta roxa coerente. O app não depende disso — o chip de seleção é a própria legenda e traz o nome da série, o tooltip nomeia cada valor e o marcador rotula o ponto atual.

Os tons de status (`success`, `warning`, `info`, `pink`, `danger`) **continuam equiluminantes de propósito**: eles nunca precisam ser distinguidos entre si — aparecem um de cada vez, sempre com ícone, seta ou rótulo (regra G3.1 das diretrizes). Igualdade de luminosidade aqui é harmonia, não ambiguidade.

## Fora de contraste

O que a auditoria olhou além da cor, no código do app:

- **Escala de fonte do sistema**: nenhum `allowFontScaling={false}` no projeto — o texto acompanha o tamanho definido pela pessoa no aparelho. ✅
- **Movimento**: `reduceMotion` é lido do sistema e zera as durações em `Progress`, `BottomSheet`, `Feedback`, `MoreDock` e nos gráficos. ✅
- **Alvo de toque**: `sizes.minTouch = 44` e `hitSlop` em 22 pontos do código. ✅
- **Semântica**: 192 `accessibilityLabel`, 120 `accessibilityRole`, 34 `accessibilityState` e 3 `accessibilityLiveRegion`. ✅
- **Cor sozinha**: a regra G3.1 já proíbe badge colorido para dado; variação usa seta + número. ✅
- **Estado inerte dos controles**: resolvido. `disabledOpacity: 0.5` saiu do tema e deu lugar a `colors.disabled`. Medido antes: **2,45:1** no claro e **3,13:1** no escuro entre o rótulo branco e o preenchimento do `primary`. Depois: **5,21:1** e **5,20:1**. Ver "Botões" acima. ✅
- **`app.json`**: já atualizado — splash clara em `#f8f7fc`, escura em `#12111e` e fundo do ícone adaptativo em `#6a2cf0`. As pastas `android/` e `ios/` são saída de `expo prebuild` e não são versionadas: as cores só chegam ao aparelho depois de `npx expo prebuild --clean`. ✅

---

Método e regras de uso: [IDENTIDADE.md](./IDENTIDADE.md).
