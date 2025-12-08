# Farmácia Alto Custo — Front-End

Este repositório contém a interface front-end do projeto **Farmácia Alto Custo**, desenvolvido para consulta de medicamentos de alto custo, localização de farmácias próximas, cadastro de usuários e gestão de estoque para farmácias.

---

## 🚀 Funcionalidades

### 👤 Usuário
- Cadastro de usuário  
- Login de usuário  
- Gestão de endereços  
- Busca por medicamentos  
- Exibição de farmácias próximas  
- Integração com Google Maps API  

### 🏥 Farmácia
- Login de farmácia  
- Cadastro de farmácia  
- Exibir dados cadastrados da farmácia  
- Gerenciamento de estoque (listar, adicionar e visualizar medicamentos disponíveis)  

---

## 🗂 Arquitetura do Projeto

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

## 🔧 Tecnologias Utilizadas

- **HTML5**
- **CSS3 / Bootstrap 5**
- **JavaScript (ES6+)**
- **Fetch API**
- **LocalStorage**
- **Google Maps JavaScript API**

---

## 🌐 Como Executar o Projeto

### 1️⃣ Baixe o repositório

```bash
git clone https://github.com/nathaliacz/farmacia-frontend-safe.git

Abra a pasta do projeto
cd farmacia-frontend-safe

Inicie um servidor local

(opcional — mas recomendado)

No VS Code:
Extensão → Live Server → "Open with Live Server"

Ou use Python:
python -m http.server 5500

Acesse:
http://localhost:5500/

Integração com o Back-End

O front-end consome a API disponível no repositório:

https://github.com/nathaliacz/farmacia-alto-custo-api

Endpoints principais utilizados:

Usuário
POST /api/v1/usuarios
POST /api/v1/usuarios/login
GET  /api/v1/usuarios/{id}

Farmácia
POST /api/v1/farmacias
POST /api/v1/farmacias/login
GET  /api/v1/farmacias/{id}
GET  /api/v1/farmacias/proximas?cep=XXXX&raio=XX

Estoque
POST /api/v1/estoque?farmaciaId=1&medicamentoId=2&quantidade=10
GET  /api/v1/estoque/por-farmacia/{id}
GET  /api/v1/estoque/por-medicamento/{id}

Google Maps API

O arquivo config.js contém a configuração da API:

const GOOGLE_API_KEY = "SUA_CHAVE_AQUI";

Você deve inserir sua própria API Key válida do Google Maps.

🛡 Segurança & Boas Práticas

Senhas nunca são armazenadas no front-end

Login usa LocalStorage apenas para identificação de sessão

Comunicação é feita via HTTPS quando em produção

O front-end não armazena dados sensíveis

Autora
Nathália Aparecida Costa Zaguini
Projeto acadêmico — FATEC

Licença
Este projeto é de uso educacional e não possui fins comerciais.
