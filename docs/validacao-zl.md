# ZL Podologia · Validação local

Base original c8c4cde. O clone de trabalho fica em work/site. Confira a branch feat/zl-experiencia-local. A versão anterior está em work/antes, um worktree separado. Nenhuma configuração externa é necessária para validar o site.

## Iniciar novamente no PowerShell

Na pasta do clone, execute os comandos abaixo. Use npm.cmd ci somente se as dependências ainda não estiverem instaladas. Não rode outro servidor na mesma porta.

    npm.cmd ci
    npm.cmd run build
    npm.cmd run start -- --hostname 127.0.0.1 --port 3271

O endereço da versão nova é http://127.0.0.1:3271/ e o da anterior é http://127.0.0.1:3261/. Para reiniciar a antiga, use o comando de start em work/antes com a porta 3261.

## Conferência da clínica

- Em telas de 320 px, confira o texto completo na barra de agendamento. Deslize a foto inicial e percorra as cinco etapas de /#storyteller-encravada. Em /#equipe, confira os dois perfis.

- Em /#ambiente, navegue pelas três fotos por toque, deslize ou teclado. Em /#quiz, confira a troca de foco em cada pergunta e o reinício. Repita com movimento reduzido.

- Confira o ramo em Three.js na primeira foto, a alternativa estática com movimento reduzido e os atalhos para os três serviços. As seções originais aparecem na sequência da página. O mapa do Google só carrega ao tocar no botão do rodapé.

- Na primeira tela, confira a foto de Zucarina, a grafia de Jannié e os horários. O número de avaliações é uma fotografia do Maps de 26/12/2026, atualizado na constante ZL_GOOGLE_REVIEW_COUNT.
- Em /#precos confira as faixas da unha encravada, o valor por unha e por sessão para fungos, o cartão de R$ 105 informado na página de podoprofilaxia e o combinado de R$ 180. Confirmar com a responsável antes da publicação. A inclusão de retorno depende do caso e precisa de confirmação.
- Confira as páginas de bem-estar, o quiz em /#quiz, os links de mapa por bairro, o WhatsApp e a política de imagens. Os botões externos são reais. Para revisar o texto, não é necessário enviar a mensagem.
- A clínica continua tendo uma unidade na Parquelândia. As rotas de bairro usam o centro aproximado de cada bairro como origem e as coordenadas existentes da clínica como destino.
- A prévia não carrega Google Analytics nem Vercel Analytics. O rastreamento do navegador depende de consentimento. Confirmar consentimento e eventos no domínio oficial depois de um deploy autorizado. Cliques e visitas não são agendamentos.
- A agenda em docs/agenda-zl.html fica fora das rotas públicas. Use uma única cópia, no mesmo navegador. Registre apenas totais e exporte cada revisão. O preenchimento é manual, sem sincronização com o WhatsApp ou com o GA4.

## Testes

    npm.cmd run typecheck
    npm.cmd run lint
    npm.cmd run test:seo
    npm.cmd run seo:check
    npm.cmd run test:seo:http
    npm.cmd run check:image-policy
    npm.cmd run check:sacred-catalog
    npx.cmd playwright test tests/zl-mobile.spec.ts tests/zl-seo-public.spec.ts

O teste HTTP pressupõe build pronto e porta 3017 livre. O Playwright padrão do repositório usa a porta 3001 e Chromium. Para a aferição local de produção foi usado Chrome com um arquivo de configuração externo apontando à porta 3271.

## Depois da aprovação

1. Publicar somente com autorização. Conferir o domínio principal, a disponibilidade dos links antigos e a resposta 404 em caminhos inexistentes. Manter o sitemap sem datas artificiais.
2. Revisar Maps, Loqal e Senior Bemestar com a clínica. Não anunciar acessibilidade, domicílio, condições especiais ou vagas sem confirmação. Preservar a origem ig / social do Instagram.
3. Registrar a linha de base de comparecimentos. Repetir as perguntas de busca do plano em D28 e D49. Em D60, comparar janelas iguais de 28 dias por canal, considerando capacidade e feriados. Priorizar consultas realizadas e receita recebida.
