# nerd de aluguel — landing page

Landing page estática, mobile-first e acessível para apresentar os serviços do Nerd de Aluguel. O projeto foi criado para funcionar diretamente no GitHub Pages, sem servidor, banco de dados ou dependência de framework.

## arquivos

- `index.html`: página completa, com HTML semântico, CSS local e JavaScript mínimo.
- `suporte.html`: página completa de suporte remoto, alinhada visualmente à `index.html` e com downloads oficiais do RustDesk para Windows, macOS, Android e iOS.
- `assets/`: imagens, favicon, áudios e vídeos autorizados.
- `assets/favicon.svg`: ícone da aba e atalho do site, usando a paleta petróleo/amarelo da marca. O site foi mantido sem logotipo nesta versão.
- `CNAME`: domínio personalizado planejado: `cuidadosdigitais.com.br`.

## contato

- E-mail: `ramires@cuidadosdigitais.com.br`
- WhatsApp: [+55 21 97722-9377](https://wa.me/5521977229377)

O site apresenta suporte tecnológico, aulas e orientação, organização digital e pequenos projetos para pessoas, profissionais autônomos, coletivos e negócios locais. Tabela oficial de janeiro de 2027: Diagnóstico Digital R$30/30 min; Informática Expressa R$50/30 min (uma tarefa); Cuidados Digitais R$100/1h (uma prioridade); projetos sob orçamento e presencial com deslocamento acordado. O escopo final é combinado antes de cada atendimento.

Depoimentos, fotos, áudios e vídeos só devem ser publicados com autorização. A seção de depoimentos está temporariamente oculta e todo áudio ou vídeo futuro deve ter transcrição ou descrição equivalente. Não inserir senhas, códigos, documentos pessoais ou outros dados sensíveis.

## decisões de estilo

- **linguagem:** minúsculas predominantes, direta, acolhedora e concreta; a página fala com a pessoa e não usa jargão para criar distância.
- **paleta:** petróleo `#173b3f` para estrutura e legibilidade; creme `#fffaf0` e areia `#f2e7d5` para acolhimento; terracota `#c65d43` para ação; amarelo `#f3b544` para destaque; verde `#52745f` para apoio.
- **layout:** uma coluna no celular, grades fluidas em telas maiores, bastante espaço em branco e tabela com rolagem horizontal controlada.
- **conteúdo:** a jornada segue problema concreto → serviços → valores → processo → confiança → contato.
- **decisão de honestidade:** não há depoimentos, clientes ou resultados inventados. Placeholders indicam exatamente o que precisa ser substituído.
- **temas:** `index.html` alterna entre modo dia (`☀`), modo tarde (`🌇`) e modo noite (`☾`), com escolha restaurada pelo `localStorage`.
- **suporte:** `suporte.html` usa o mesmo sistema visual, tokens de cor, navegação, acessibilidade e comportamento mobile-first da página principal. A identificação automática do sistema apenas destaca o card recomendado e não esconde as outras opções.
- **depoimentos:** a seção de depoimentos permanece oculta até existirem materiais reais e autorização de uso.
- **dependências:** nenhuma dependência externa nova foi adicionada; o site continua sendo HTML, CSS e JavaScript locais, compatível com GitHub Pages.

## acessibilidade

A página usa idioma declarado, um único `h1`, títulos hierárquicos, landmarks semânticos, link para pular ao conteúdo, foco visível, contraste alto, navegação por teclado, `caption` e escopos na tabela, FAQ com `details`, áreas de toque confortáveis e suporte a `prefers-reduced-motion`. Áudio e vídeo futuros precisam de controles, transcrição e descrição.

O texto evita prometer autonomia completa ou resultados garantidos. O orçamento final depende do escopo confirmado, do tempo total, do deslocamento e de custos diretos aprovados.

## Catálogo de janeiro de 2027

- `servicos/diagnostico-digital/index.html`, `servicos/informatica-expressa/index.html` e `servicos/cuidados-digitais/index.html`: páginas pesquisáveis e independentes, com metadados, valores, limites, contato e agendamento.
- `assets/catalogo.css` e `assets/catalogo.js`: layout responsivo e busca local por termos normalizados, sem envio de dados. Com JavaScript desativado todo o catálogo permanece legível.
- `sitemap.xml`: URLs das páginas de serviços.
- O autodiagnóstico automatizado é uma etapa futura, separada da sessão humana de Diagnóstico Digital.

## Contato contextual e agendamento

- Cada tarefa do catálogo possui links estáticos WhatsApp e E-mail com assunto e texto previamente preenchidos; a pessoa revisa, completa e envia quando quiser. Nenhuma mensagem é enviada pelo site; não há coleta/armazenamento de dados do cliente.
- `agendamento/index.html`: tutorial do Google Agenda, link direto oficial e auxílio pelo WhatsApp/E-mail. A agenda oferece slots de 30 min; alinhar sessões de 1h ou maiores antes de reservar. Nenhuma configuração do Google Agenda foi alterada.

## SEO e busca por IA

- Os títulos, meta descriptions, Open Graph e Twitter Card identificam cada página individualmente; JSON-LD conecta WebSite, Organization, WebPage, serviços/ofertas e caminhos de navegação.
- `robots.txt` permite OAI-SearchBot, Googlebot e Bingbot e mantém GPTBot bloqueado, separando busca de treinamento (https://developers.openai.com/api/docs/bots).
- `llms.txt` é um resumo opcional e público do catálogo, sem dados internos; não é garantia de inclusão no ChatGPT. As páginas HTML e sitemap são as fontes principais. Atualize preços, escopos e links em conjunto conforme tabela oficial vigente.
- Google Search Central: https://developers.google.com/search/docs/fundamentals/seo-starter-guide e https://developers.google.com/search/docs/appearance/structured-data/sd-policies. Sem prometer posições, resultados enriquecidos ou inclusão imediata nos índices.

## Ícones de contato

WhatsApp, e-mail e agenda têm ícones locais em `assets/contact-icons.svg` e `assets/contact-icons.css` (Tabler Icons, licença MIT em `assets/contact-icons.LICENSE.txt`). Rótulos de texto e nomes acessíveis continuam presentes; a imagem não é a única indicação do canal. Nenhum link ou fluxo de envio/agenda foi alterado.

## Hierarquia dos canais

WhatsApp é a primeira ação e usa verde constante nos temas dia, tarde e noite. Agendamento é alternativa secundária, apontando para o passo a passo; Google direto fica como atalho ou segunda ação dentro do guia. E-mail segue disponível. Página de agendamento oferece WhatsApp imediatamente se a pessoa preferir falar primeiro. Os contatos de cada tarefa mantêm rótulos e texto próprio.

As mensagens de WhatsApp e e-mail são curtas, identificam apenas a tarefa ou serviço escolhido e não pedem aparelho, descrição escrita ou horário de preferência. O usuário pode explicar por texto ou áudio no WhatsApp, sem enviar nada automaticamente.
