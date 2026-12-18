# My Life Calendar

🌐 [English](README.md) · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [Español](README.es.md) · [हिन्दी](README.hi.md) · [العربية](README.ar.md) · [Português](README.pt.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Italiano](README.it.md) · [Türkçe](README.tr.md) · [Tiếng Việt](README.vi.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Bahasa Indonesia](README.id.md) · [Nederlands](README.nl.md)

Uma visão da vida em semanas para o Obsidian: sua vida inteira como uma grade de células em forma de coração (52 colunas = semanas do ano, cada linha = um ano), com diário integrado, eventos e backup em JSON (importação/exportação) compatível com o aplicativo Android **Life Calendar**.

> Baseado na ideia de [Life in Weeks](https://waitbutwhy.com/2014/05/life-weeks.html) do WaitButWhy. O estilo visual corresponde: as semanas já vividas são corações vermelhos ♥, as semanas futuras são corações cinza ♡, as semanas de aniversário são verdes, os eventos são corações com cor própria e as semanas que têm entradas no diário recebem um ponto amarelo.

## Instalação

### Pelo catálogo de plugins da comunidade

1. No Obsidian: **Settings → Community plugins → Browse**.
2. Procure por **My Life Calendar** — o plugin está listado no catálogo do Obsidian com esse nome, e não apenas como Life Calendar — e instale-o.
3. Ative o plugin e desative o **Restricted mode** se for solicitado.

> Instalação manual (se o plugin ainda não estiver visível no catálogo — por exemplo, enquanto o envio está em análise):
>
> 1. Baixe a versão mais recente ou compile a partir do código-fonte (veja abaixo).
> 2. Copie a pasta com `main.js`, `manifest.json`, `styles.css` para o seu vault:
>    `<YourVault>/.obsidian/plugins/my-life-calendar/`
> 3. No Obsidian: **Settings → Community plugins → Reload plugins** (ou reinicie o Obsidian) e ative o **My Life Calendar**.

## Primeira execução (onboarding)

Ao ativar o plugin pela primeira vez, ele pede a sua **data de nascimento** (obrigatória — a grade começa a partir dela). Depois de salvar, o plugin cria suas próprias pastas para que nunca entrem em conflito com as suas outras notas:

- `Life Calendar/Journal/` — entradas diárias do diário, um arquivo por dia (`DD.MM.YYYY.md`);
- `Life Calendar/Events.md` — eventos em YAML-frontmatter (`date`, `color`, `title`);
- `Life Calendar/backup.json` — arquivo de backup em JSON (importação/exportação).

Todos os caminhos podem ser configurados nas configurações do plugin.

## Recursos

- **Grade da vida**: corações para cada semana desde a sua data de nascimento por toda a duração da vida (padrão de 100 anos, configurável de 50 a 120).
- **Legenda**: data de nascimento, hoje, idade (anos + semanas), número de semanas com entradas.
- **Tooltips**: passe o mouse sobre um coração para ver as entradas da semana. Para semanas com entradas aparece um tooltip interativo com uma paleta de cores (8 cores) e uma paleta de anéis (8 cores de anel) — clique em uma amostra para recolorir o coração, clique novamente (ou no botão ✕) para restaurar. As configurações ficam salvas e são aplicadas na hora.
- **Clique em uma semana**: abre a janela da semana com as entradas do diário e os eventos daquela semana. Cada entrada tem **📄 Open note** para abrir o arquivo do dia.
- **Planos e resultados do ano**: clique na idade à esquerda para editar o plano do ano, ou no ano à direita para escrever os resultados. As notas são arquivos Markdown `YYYY-plan.md` e `YYYY-summary.md` em `Life Calendar/Years/`, e um ponto ao lado do rótulo indica uma nota preenchida.
- **🗓 Modo grade de anos**: o botão **🗓 Years** na barra de ferramentas alterna a grade de semanas para uma grade com uma célula por ano (10 colunas, 5 em telas estreitas), colorida pelas zonas de vida (com transições diagonais de cor quando as zonas mudam dentro de um ano), mostrando o ano e o rótulo da zona atual, além de pontos marcadores para planos, resultados, entradas do diário e eventos. **📅 Weeks** volta para a grade padrão de corações. Clique em qualquer ano para abrir a visualização detalhada dele: plano e resultados com botões de edição, zonas de vida, entradas do diário (Markdown renderizado, com chips de tags e um botão para abrir a nota do dia) e eventos.
- **➕ Add journal entry**: data + texto → acrescenta ao arquivo do dia em `Life Calendar/Journal/`.
- **Eventos**: adicionar / editar / excluir (data, título, cor) pela janela de eventos ou pela paleta de comandos. Os eventos aparecem como corações coloridos na grade.
- **🎨 Zonas de vida**: marque períodos da vida (por exemplo, escola, faculdade, carreira) com um fundo pastel nas semanas que eles abrangem. Abra pelo botão **Zones** na barra de ferramentas ou pela paleta de comandos: adicione um título, as datas de início e fim e escolha uma cor pastel. Quando as zonas se sobrepõem, é exibida a cor da zona mais recente; o tooltip lista todas as zonas sobrepostas. As zonas são armazenadas nas configurações e incluídas no backup.
- **📤 Export backup**: monta `Life Calendar/backup.json` com todos os dados do plugin: `version`, `birthDate`, `lifespanYears`, `entries`, `events` (o formato JSON exato que o BackupManager do aplicativo Android importa), além de chaves extras que o aplicativo Android ignora (`ignoreUnknownKeys`): `zones`, `yearNotes` (planos e resultados do ano), `custom` (cores e anéis por semana) e `settings` (pastas, caminhos dos arquivos de eventos/exportação, idioma). Importe o arquivo no aplicativo Android (Profile → backup) ou em outro vault do Obsidian.
- **📥 Import backup**: restaura o backup como um snapshot completo do vault de origem — data de nascimento e duração da vida, configurações (pastas, caminhos de arquivos, idioma), entradas do diário, eventos, planos e resultados do ano, zonas e cores/anéis das semanas são todos reproduzidos a partir do arquivo; dias de diário, eventos, notas de ano, zonas e estilos personalizados de semanas existentes são substituídos. Backups mais antigos, sem as chaves extras mais recentes (`zones`, `yearNotes`, `custom`, `settings`), continuam sendo suportados: essas seções permanecem intactas, enquanto entradas, eventos e data de nascimento/duração da vida são restaurados. Use isso para levar o seu calendário para uma nova conta do Obsidian ou para restaurar a partir de uma exportação do Android.
- **📜 Feed**: o diário inteiro em uma única lista — o botão **Feed** da barra de ferramentas abre uma janela com todas as entradas agrupadas por ano, mês e dia. Busca por texto, filtro por intervalo de datas, filtro "only with images", alternância de ordenação (mais recentes primeiro / mais antigas primeiro), além de abrir a nota do dia (**📄**), editar, excluir e reordenar as entradas direto da lista.
- **Comandos** (paleta de comandos):
  - `My Life Calendar: Open Life Calendar`
  - `My Life Calendar: Add entry to journal`
  - `My Life Calendar: Events (add / edit / delete)`
  - `My Life Calendar: Zones (add / edit / delete)`
  - `My Life Calendar: Export backup (JSON)`
  - `My Life Calendar: Import from backup (JSON)`

## Zonas de vida (períodos da vida)

As Zonas de vida permitem marcar períodos da vida — escola, faculdade, trabalho, casamento etc. — com uma faixa pastel contínua nas semanas que eles abrangem, para que você veja de relance a qual etapa da vida cada semana pertenceu.

### Como criar uma zona

1. Abra a visualização **Life Calendar**.
2. Clique no botão **🎨 Zones** na barra de ferramentas ou execute o comando `My Life Calendar: Zones (add / edit / delete)`.
3. Na janela **Zones**, clique em **➕** (Add).
4. Preencha o formulário:
   - **Name** — por exemplo, "University" (obrigatório);
   - **Start date** — o dia em que o período começou;
   - **End date** — o dia em que o período terminou (não pode ser anterior ao início);
   - **Color** — escolha uma das 8 cores pastel da paleta.
5. Clique em **Save**. A zona é pintada na grade como uma faixa sólida que começa na semana que contém a data de início e termina na semana que contém a data de fim.

### Edição e exclusão

- **Editar**: abra a janela Zones e clique na linha da zona — o formulário de edição abre com os mesmos campos.
- **Excluir**: na janela Zones, clique em **🗑** ao lado da zona.

### Como fica

- A faixa é um **preenchimento contínuo** atrás dos corações: sem lacunas entre as células de coração nem entre os anos.
- O preenchimento fica na **camada mais baixa** — mudar a cor ou o anel de um coração nunca esconde a zona por trás dele.
- **Zonas sobrepostas**: quando duas zonas cobrem as mesmas semanas, a cor da zona com a **data de início mais recente** é exibida por cima; passar o mouse sobre uma semana assim lista **todas** as zonas sobrepostas no tooltip (com seus intervalos de datas).
- A faixa da zona é apenas um marcador visual: ela não cria notas nem eventos.

### Onde as zonas ficam armazenadas

As zonas são salvas nas configurações do plugin. Ao **📤 exportar** um backup, as zonas são gravadas em `backup.json` na chave `zones` (cor em ARGB, como os eventos). A **📥 importação** substitui as zonas do vault pelas zonas do backup. O aplicativo Android ignora a chave `zones`, então o arquivo continua compatível.

## 📜 Feed de entradas

O Feed é uma única lista cronológica de todas as entradas do diário de `Life Calendar/Journal/`. Ele é útil para navegar por todo o histórico de uma vez, encontrar uma entrada por texto ou imagens e editá-la sem abrir arquivos manualmente.

### Como abrir

1. Abra a visualização **Life Calendar**.
2. Clique no botão **📜 Feed** na barra de ferramentas.

### O que ele pode fazer

- **Agrupamento**: as entradas são agrupadas por ano → mês → dia; o cabeçalho de cada dia mostra a data e o dia da semana.
- **Busca por texto**: o campo de busca filtra as entradas pelo conteúdo (wiki links e legendas de imagens são incluídos).
- **Filtro por intervalo de datas**: os campos **From** / **To** limitam o intervalo visível.
- **Only with images**: uma caixa de seleção mantém apenas as entradas que contêm `![[images]]`.
- **Ordenação**: o botão ⬇/⬆ alterna entre mais recentes primeiro e mais antigas primeiro.
- **Ações da entrada** (no canto superior direito de cada cartão):
  - **📄** — abrir a nota do dia (o arquivo `DD.MM.YYYY.md`);
  - **▲ / ▼** — mover a entrada para cima/baixo dentro do dia (reordena os blocos no arquivo do dia);
  - **✏️** — editar a data e o texto (wiki links e imagens são preservados);
  - **🗑** — excluir a entrada (com confirmação).

As entradas são renderizadas como Markdown ao vivo: os wiki links são clicáveis e as imagens aparecem direto na lista.

## Configurações

- Birth date
- Lifespan (50–120 anos)
- Language: auto (idioma do Obsidian) / Russian / English
- Journal folder, events file, export file paths
- Zonas de vida (adicionar / editar / excluir pela janela Zones)
- Reset heart colors/rings

## Desenvolvimento

Requisitos: Node.js ≥ 18.

```
npm install
npm run dev     # watch mode
npm run build   # production build -> main.js
```

## Apoie o projeto

O aplicativo é gratuito e sem anúncios, desenvolvido no meu tempo livre. Você pode apoiá-lo:

- ⭐ dando uma estrela no repositório;
- contando aos seus amigos sobre o projeto;
- relatando bugs e ideias nas Issues.

**Apoio financeiro:**

- ☕ **Boosty** — https://boosty.to/pws/donate
- 🍩 **DonationAlerts** — https://www.donationalerts.com/r/photowithoutstudio

**Criptomoedas:**

- USDT (TRC20): `TRcWS42MhyFRGdGSc6LqTH8CdTy6pLUMn6`
- USDT (BEP20): `0x0905134db34d8d54abf5b60a55406821ed7b8de0`
- BTC: `17hDrZL62DBpTjK6xNCGFFG682jN9PiVF1`
- TON: `UQCzoPJlYLHSoFGmRyh_-_ox1nOMCzx3LwG79xPR5pbjs3Aq`

## Contatos

- **Telegram:** [GraphiCoreOne](https://t.me/GraphiCoreOne) — dúvidas, feedback e ideias.

## Licença

MIT
