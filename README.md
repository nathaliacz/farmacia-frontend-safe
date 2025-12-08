---

# Farmácia Alto Custo — Front-End

Este repositório contém a interface front-end do projeto Farmácia Alto Custo, desenvolvida para consulta de medicamentos de alto custo, localização de farmácias próximas, cadastro de usuários e gestão de estoque para farmácias.

---

## Funcionalidades

### Usuário
- Cadastro de usuário  
- Login de usuário  
- Gestão de endereços  
- Busca por medicamentos  
- Exibição de farmácias próximas  
- Integração com Google Maps API  

### Farmácia
- Login de farmácia  
- Cadastro de farmácia  
- Exibição dos dados cadastrados  
- Gerenciamento de estoque (listar, adicionar e visualizar itens)  

---

## Estrutura do Projeto

farmacia-frontend-safe/
│
├── css/
│ └── style.css
│
├── js/
│ ├── login.js
│ ├── admin.js
│ ├── enderecosUsuario.js
│ ├── app.js
│ └── config.js
│
├── index.html
├── login.html
├── admin.html
└── README.md

yaml
Copiar código

---

## Tecnologias Utilizadas

- HTML5  
- CSS3 / Bootstrap 5  
- JavaScript (ES6+)  
- Fetch API  
- LocalStorage  
- Google Maps JavaScript API  

---

## Como Executar o Projeto

### 1. Baixar o repositório

git clone https://github.com/nathaliacz/farmacia-frontend-safe.git

shell
Copiar código

### 2. Acessar a pasta

cd farmacia-frontend-safe

perl
Copiar código

### 3. Iniciar um servidor local (opcional, mas recomendado)

Usando Live Server no VS Code:

- Clique com botão direito no arquivo `index.html`
- Escolha "Open with Live Server"

Ou usando Python:

python -m http.server 5500

makefile
Copiar código

Acesse:

http://localhost:5500/

yaml
Copiar código

---

## Integração com Back-End

O front-end chama a API disponível em:

https://github.com/nathaliacz/farmacia-alto-custo-api

### Endpoints utilizados

#### Usuário
POST /api/v1/usuarios
POST /api/v1/usuarios/login
GET /api/v1/usuarios/{id}

shell
Copiar código

#### Farmácia
POST /api/v1/farmacias
POST /api/v1/farmacias/login
GET /api/v1/farmacias/{id}
GET /api/v1/farmacias/proximas?cep=XXXX&raio=XX

shell
Copiar código

#### Estoque
POST /api/v1/estoque?farmaciaId=1&medicamentoId=2&quantidade=10
GET /api/v1/estoque/por-farmacia/{id}
GET /api/v1/estoque/por-medicamento/{id}

yaml
Copiar código

---

## Google Maps API

O arquivo `js/config.js` inclui:

const GOOGLE_API_KEY = "SUA_CHAVE_AQUI";

yaml
Copiar código

A chave deve ser fornecida por você.

---

## Segurança

- Senhas nunca ficam armazenadas no front-end  
- LocalStorage guarda apenas dados básicos do login  
- Comunicação HTTPS recomendada em produção  
- Nenhum dado sensível é mantido no client  

---

## Autora

Nathália Aparecida Costa Zaguini 
Projeto acadêmico – FATEC  

---

## Licença

Projeto para estudo e demonstração, sem fins comerciais.

---
