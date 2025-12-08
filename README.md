Farmácia Alto Custo – Front-End

Interface web para busca de medicamentos de alto custo, login de usuário/farmácia, administração e integração com Google Maps.

1. Tecnologias Utilizadas

HTML5

CSS3 | Bootstrap 5

JavaScript (ES6+)

Fetch API

Google Maps JavaScript API

Integração REST com o back-end Spring Boot

2. Estrutura do Projeto
farmacia-frontend-safe/
│
├── index.html
├── login.html
├── admin.html
│
├── css/
│   └── style.css
│
└── js/
    ├── app.js
    ├── login.js
    ├── admin.js
    ├── enderecosUsuario.js
    └── config.js   ← NÃO vai para o GitHub (chave da API)

3. Telas do Sistema
index.html — Tela de Busca

Funcionalidades:

Busca farmácias próximas que possuem o medicamento informado.

Usuário insere:

Nome do medicamento

CEP / localização

Raio em km

Mapa do Google Maps marca todas as farmácias encontradas.

Lista lateral mostra nome, endereço e distância.

Quando o usuário está logado:

Exibe nome e e-mail

Exibe lista de endereços cadastrados

Permite adicionar novos endereços (via API)

login.html — Login de Usuário/Farmácia

O usuário escolhe:

Login como Usuário

Envia { email, senha }

Endpoint: /api/v1/usuarios/login

Login como Farmácia

Envia { email, senhaHash }

Endpoint: /api/v1/farmacias/login

Após sucesso:

Usuário → index.html

Farmácia → admin.html

Todos os dados retornados ficam salvos em
localStorage.usuarioLogado.

admin.html — Painel Administrativo

Disponível somente após login da farmácia.

Exibe no topo:

Farmácia logada: Nome Fantasia (email)

Abas disponíveis:

Cadastro de Farmácia

Nome fantasia

Razão social

CNPJ

E-mail

Telefone

Senha

Endereço completo

Envia POST para:
/api/v1/farmacias

Cadastro de Usuário

Nome

CPF

E-mail

Senha

Envia POST para:
/api/v1/usuarios

4. Arquivos JavaScript
app.js

Responsável por:

Integrar o formulário de busca ao backend

Fazer requisição:

GET /api/v1/farmacias/proximas-por-medicamento?cep=...&raio=...&medicamento=...


Renderizar marcadores no Google Maps

Renderizar lista lateral de farmácias

login.js

Determina se o login é de usuário ou farmácia

Monta o body corretamente:

{email, senha}

{email, senhaHash}

Salva usuarioLogado no localStorage

Redireciona para a tela correta

admin.js

Após o login:

Mostra no painel qual farmácia/usuário está logado

Envia cadastro de farmácia

Envia cadastro de usuário

Mostra mensagens de sucesso/erro


enderecosUsuario.js

Quando um usuário está logado:

Lista os endereços vinculados ao usuário

Envia novos endereços para:

POST /api/v1/usuarios/{id}/enderecos


Permite deletar endereços

config.js (arquivo local, não versionado)

Deve conter:

const GOOGLE_API_KEY = "SUA_CHAVE_AQUI";


Esse arquivo é ignorado no GitHub por segurança.

5. Como Rodar o Front-End
Clonar o repositório
git clone https://github.com/nathaliacz/farmacia-frontend-safe.git
cd farmacia-frontend-safe

Criar o arquivo obrigatório js/config.js

(não vem no GitHub por segurança da API)

Crie o arquivo:

js/config.js


E coloque:

const GOOGLE_API_KEY = "SUA_CHAVE_REAL_AQUI";

Rodar o back-end

O front depende da API rodando em:

http://localhost:8080


Certifique-se que o servidor está ativo antes de abrir o front.

Abrir o site

Abra o arquivo:

index.html


Ou use um Live Server.

6. Comunicação com o Back-End (REST API)

O front consome endpoints como:

Busca de farmácias:
GET /api/v1/farmacias/proximas-por-medicamento

Login de usuário:
POST /api/v1/usuarios/login

Login de farmácia:
POST /api/v1/farmacias/login

Endereços do usuário:
GET /api/v1/usuarios/{id}/enderecos
POST /api/v1/usuarios/{id}/enderecos
DELETE /api/v1/enderecos/{id}

Estoque:
GET /api/v1/estoque/por-farmacia/{id}
POST /api/v1/estoque?farmaciaId=X&medicamentoId=Y&quantidade=Z

7. Fluxo Completo do Sistema

Usuário abre index.html.

Pode:

Pesquisar medicamento sem login

Cadastrar endereço (se logado)

Farmácia abre login.html, faz login.

É redirecionada para admin.html.

Pode cadastrar:

Nova farmácia

Novo usuário

Farmácia pode gerenciar estoque (futuro).

8. Observações Importantes

A API do Google Maps deve estar habilitada no console da Google Cloud.

O arquivo config.js é fundamental para o mapa funcionar.

O projeto segue arquitetura REST, comunicação JSON e navegação 100% client-side.
