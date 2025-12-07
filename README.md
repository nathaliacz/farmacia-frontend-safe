# Front-end – Farmácia de Alto Custo  
Interface web desenvolvida para permitir que usuários encontrem farmácias de alto custo próximas, filtrando por CEP, raio e medicamento desejado.

Projeto desenvolvido por: **Nathalia Aparecida Costa Zaguini**  
Tecnologias: **HTML, CSS, JavaScript, Bootstrap, Google Maps API**

---

## Funcionalidades Principais

✔ Busca de farmácias por CEP  
✔ Filtro por raio (5, 10 ou 20 km)  
✔ Busca por medicamento em estoque  
✔ Exibição no Google Maps  
✔ Marcadores dinâmicos e interativos  
✔ Lista de resultados sincronizada com o mapa  
✔ Consumo da API REST do back-end

---

## Estrutura do Projeto

```
farmacia-frontend/
│── index.html
│── css/
│     └── style.css
│── js/
      └── app.js
```

---

## Comunicação com o Back-end

### Endpoint consumido:
```
GET http://localhost:8080/api/v1/farmacias/proximas-por-medicamento
```

Parâmetros enviados:
- `cep`
- `raio`
- `medicamento`

---

## Google Maps API

O front usa:
- Maps JavaScript API  
- Marcadores  
- InfoWindow  
- FitBounds para zoom automático  

Trecho importante no HTML:
```html
<script src="https://maps.googleapis.com/maps/api/js?key=SUA_CHAVE&callback=initMap&v=weekly" async defer></script>
```

---

## Como Rodar o Front-end

### Baixe ou clone o repositório:
```
git clone https://github.com/nathaliaacz/farmacia-frontend
```

### Abra o projeto no navegador:
Abra o arquivo:
```
index.html
```

### Insira sua API Key do Google
Substitua `SUA_CHAVE` no script.

### Certifique-se de que o back-end está rodando:
```
http://localhost:8080
```

---

## Interface
- Formulário simples e funcional  
- Mapa responsivo  
- Lista lateral de farmácias  
- UX intuitiva  

---

## Status: 100% funcional 
