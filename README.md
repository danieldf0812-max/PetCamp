# PetVida Clínica Veterinária

Protótipo navegável e responsivo de uma clínica veterinária fictícia em Sena Madureira – AC. O projeto usa HTML semântico, CSS e JavaScript puro; não precisa de build, cadastro ou dependências instaladas.

## Como abrir

Abra `index.html` diretamente em um navegador atualizado. O fluxo de navegação e o formulário funcionam localmente. Para as fotografias e fontes carregarem, é necessária uma conexão com a internet.

## Estrutura

- `index.html`: estrutura semântica da página e do fluxo de solicitação.
- `css/tokens.css`: cores, tipografia, espaçamentos e identidade visual.
- `css/styles.css`: componentes, foco, estados e layout responsivo.
- `js/data.js`: nome, endereço, telefone, horários, serviços, horários sugeridos e perguntas frequentes.
- `js/app.js`: renderização, validação, resumo editável e link de solicitação pelo WhatsApp.
- `assets/img/`: marca de patinha com coração e ícones vetoriais próprios para banho, tosa, vacinação e consulta. As fotografias do protótipo são carregadas do Unsplash por URL.

## Fluxo de solicitação

O formulário reúne cinco dados: nome do tutor, nome do pet, serviço, data e horário desejados, telefone/WhatsApp. A data e os horários são sugestões para solicitar; este protótipo não acessa uma agenda real. A confirmação mostra o resumo e abre uma mensagem pré-preenchida para o número fictício `5568999999999` no WhatsApp. A equipe ainda precisa confirmar o horário.

O projeto não envia dados a um servidor, não armazena dados pessoais em `localStorage` e não cria uma reserva. Caso o WhatsApp não abra, a tela final oferece novamente o link de envio.

## Dados de demonstração

Edite os dados de negócio e conteúdo em `js/data.js`. As imagens e Google Fonts são recursos externos e podem não aparecer em uma conexão instável ou sem internet.

## Identidade visual

A interface usa off-white `#FFF9F6`, rosa claro `#F8E9EC`, rosé `#E8C3CC`, rosa queimado `#C98798`, rosa escuro `#A85F75` e marrom ameixa `#514047`. O rosa escuro nos botões com texto branco tem contraste de 4,61:1; links em `#A2576C` sobre off-white têm 4,89:1; marrom ameixa sobre off-white tem 9,26:1. O rosa queimado fica reservado a detalhes decorativos.

A marca usa uma patinha com coração vazado e ícones vetoriais desenhados para os quatro serviços. O hero combina retratos fotográficos de cão e gato; os cartões têm imagens e ícones próprios. As fotografias são servidas pelo Unsplash, então precisam de conexão com a internet.
