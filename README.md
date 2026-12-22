Esse projeto está sendo desenvolvido para ser o portfólio profissional meu.

Site estático (HTML, CSS e JavaScript puros, sem etapa de build). Para rodar, abra o
`index.html` no navegador ou use o Live Server do VS Code (porta 5501).

## Estrutura

```
index.html                  Página única do site (todas as seções e modais)
assets/
├── css/                    Um arquivo por seção, carregados nesta ordem pelo index.html
│   ├── 01-base.css         Reset, PALETA DO TEMA (--t-*) e estilos globais
│   ├── 02-header.css       Menu (navbar) e seletor de idioma
│   ├── 03-inicial.css      Seção Inicial (hero)
│   ├── 04-sobre.css        Seção Sobre mim
│   ├── 05-modais.css       Pop-ups "Saiba mais" e "Ver projeto"
│   ├── 06-trajetoria.css   Trajetória + componentes compartilhados (ver abaixo)
│   ├── 07-jornada.css      Fundo contínuo e linha que liga Sobre mim → Trajetória
│   ├── 08-mural.css        Seção Mural (certificações e cursos)
│   ├── 09-destaque.css     Seção Destaque (galeria + projeto)
│   ├── 10-footer.css       Rodapé
│   ├── 11-lightbox.css     Imagem em tela cheia
│   ├── 13-qa-lab.css       QA Lab (computador com o teste animado, no modal de Analista de QA)
│   ├── 14-dev-lab.css      Dev Lab (editor, terminal e carrinho, no modal de Desenvolvedor)
│   ├── 15-edu-lab.css      Edu Lab (formação como rota de GPS do Técnico ao Tecnólogo, no modal de Estudante)
│   ├── 16-hd-lab.css       HD Lab (atendimento de um chamado no chat, no modal de HelpDesk)
│   └── 12-responsivo.css   Ajustes gerais para tablet e celular (carregado por último)
├── js/
│   ├── i18n/
│   │   └── translations.js Todos os textos em PT e EN (carregar antes dos módulos)
│   └── modules/
│       ├── language.js     Troca de idioma (PT/EN)
│       ├── ui.js           Menu do celular, aba ativa ao rolar e modais
│       ├── carousel.js     Carrossel de fotos do Destaque
│       ├── lightbox.js     Imagem em tela cheia
│       ├── navbar.js       Barra de progresso e estado "rolado" do menu
│       ├── hero-typing.js  Texto digitado do Inicial
│       ├── trajetoria.js   Botão "Ver mais" da Trajetória (celular)
│       ├── journey.js      Linha animada entre Sobre mim e Trajetória
│       ├── qa-lab.js       Roteiro da animação do QA Lab (textos PT/EN ficam neste arquivo)
│       ├── dev-lab.js      Roteiro da animação do Dev Lab (textos PT/EN ficam neste arquivo)
│       ├── edu-lab.js      Roteiro da animação do Edu Lab (textos PT/EN ficam neste arquivo)
│       ├── hd-lab.js       Roteiro da animação do HD Lab (textos PT/EN ficam neste arquivo)
│       └── mural-link.js   Cabo de dados que liga o Mural à galeria do Destaque
├── img/
│   ├── perfil/             Fotos e avatar (gustavo.jpg, eu-ios.png)
│   ├── icones/             Ícones dos cards do Sobre mim
│   └── projetos/
│       └── techfour/       Fotos do hackathon e telas do projeto
└── docs/                   Currículo e materiais para download
    └── techfour/
_arquivo/                   Fora do site: backups, foto original e imagens não usadas
```

## Como fazer mudanças comuns

- **Trocar as cores do site:** altere as variáveis `--t-*` no início de `assets/css/01-base.css`.
- **Editar um texto:** mude no `index.html` **e** em `assets/js/i18n/translations.js`
  (nos blocos `pt` e `en`). O texto da tela vem do arquivo de traduções quando o idioma é trocado,
  então se mudar só o HTML, o texto antigo volta ao trocar de idioma.
- **Adicionar um texto traduzível:** coloque `data-lang="minha_chave"` no elemento e crie
  `"minha_chave"` nos blocos `pt` e `en` do `translations.js`.
- **Novo projeto:** crie `assets/img/projetos/nome-do-projeto/` para as imagens e
  `assets/docs/nome-do-projeto/` para os arquivos de download.
- **Nova seção:** crie um arquivo CSS novo em `assets/css/` (ex.: `13-contato.css`) e adicione
  o `<link>` no `index.html` antes do `12-responsivo.css`. Se precisar de JS, crie um arquivo
  em `assets/js/modules/` e adicione o `<script>` no fim do `index.html`.

## Componentes compartilhados

Estes estilos ficam em `06-trajetoria.css`, mas são usados em várias seções:

| Classe | Para que serve |
|---|---|
| `.traj-bg`, `.traj-orb` | Fundo com luzes coloridas em movimento |
| `.traj-header`, `.traj-eyebrow`, `.traj-title`, `.traj-sub` | Cabeçalho padrão de seção |
| `.traj-group-title` | Título de grupo em azul com ícone |
| `.xp-card` | Card escuro com borda que vira gradiente no hover |
| `.xp-tags`, `.xp-badge` | Tags em pílula e selo "Atual" |
| `.hero-btn.primary` / `.hero-btn.ghost` | Botões (definidos em `03-inicial.css`) |

## Nomes de arquivos

Use letras minúsculas, sem acento e sem espaço, separando palavras com hífen
(ex.: `tela-dashboard.png`). Nomes com espaço ou acento podem quebrar em alguns servidores.
