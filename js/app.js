// A base da URL para a sua API Spring Boot 
const API_BASE_URL = 'http://localhost:8080/api/v1/farmacias';

let map;
let markers = []; // Array para guardar os marcadores e poder limpá-los

// 1. Função de inicialização do Google Maps
// Esta função é chamada automaticamente quando a API do Google Maps carrega
// O nome dela precisa ser global (window.initMap) para que o script do Google Maps funcione.
window.initMap = function () {
    // Centraliza na região de Suzano / Alto Tietê
    const initialCoords = { lat: -23.54, lng: -46.31 };

    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 11,
        center: initialCoords,
        mapTypeControl: false
    });
};

// 2. Event Listener para o Formulário de Busca
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form-busca');
    if (!form) return;

    form.addEventListener('submit', function (event) {
        event.preventDefault(); // Impede o recarregamento da página

        const medicamento = document.getElementById('input-medicamento').value.trim();
        const localizacao = document.getElementById('input-localizacao').value.trim();
        const raio = document.getElementById('select-raio').value;

        if (!medicamento || !localizacao || !raio) {
            atualizarListaResultadosMensagem('Preencha medicamento, localização e raio.', 'warning');
            return;
        }

        buscarFarmacias(medicamento, localizacao, raio);
    });
});

// Helper: limpar marcadores do mapa
function limparMarcadores() {
    markers.forEach(marker => marker.setMap(null));
    markers = [];
}

// Helper: mostrar mensagem na área de resultados
function atualizarListaResultadosMensagem(mensagem, tipoBootstrap) {
    const listaResultados = document.getElementById('lista-resultados');
    if (!listaResultados) return;

    listaResultados.innerHTML =
        `<div class="alert alert-${tipoBootstrap} m-3 text-center">${mensagem}</div>`;
}

// 3. Função principal de busca de dados no backend
async function buscarFarmacias(medicamento, localizacao, raio) {
    // Limpar marcadores e resultados anteriores
    limparMarcadores();
    atualizarListaResultadosMensagem('Buscando...', 'info');

    try {
        // Montar a URL usando os parâmetros do formulário
        // Usando 'localizacao' como o parâmetro 'cep' que o backend espera
        const url =
            `${API_BASE_URL}/proximas-por-medicamento` +
            `?cep=${encodeURIComponent(localizacao)}` +
            `&raio=${encodeURIComponent(raio)}` +
            `&medicamento=${encodeURIComponent(medicamento)}`;

        const response = await fetch(url);

        if (!response.ok) {
            // Se o backend retornou um erro 500 ou 404
            throw new Error(`Erro ${response.status}: ${response.statusText}. Verifique o console do backend.`);
        }

        const farmacias = await response.json();
        console.log('Resposta da API:', farmacias);

        const listaResultados = document.getElementById('lista-resultados');
        if (!listaResultados) return;

        listaResultados.innerHTML = ''; // Limpar "Buscando..."

        // Se vier vazio
        if (!Array.isArray(farmacias) || farmacias.length === 0) {
            atualizarListaResultadosMensagem('Nenhuma farmácia encontrada.', 'warning');
            return;
        }

        // Mostrar quantidade
        listaResultados.innerHTML =
            `<div class="alert alert-success m-3 text-center">${farmacias.length} farmácia(s) encontrada(s).</div>`;

        const bounds = new google.maps.LatLngBounds();
        let temMarcador = false;

        // 4. Loop para adicionar farmácias ao mapa e à lista
        farmacias.forEach(farmacia => {
            // ATENÇÃO: o back devolve latitude/longitude DIRETO no objeto
            const lat = farmacia.latitude;
            const lng = farmacia.longitude;

            if (lat == null || lng == null) {
                console.warn('Farmácia sem coordenadas, ignorando:', farmacia);
                return;
            }

            const coords = { lat: lat, lng: lng };

            // Adicionar Marcador no Mapa
            const marker = new google.maps.Marker({
                position: coords,
                map: map,
                // backend devolve nomeFantasia
                title: farmacia.nomeFantasia,
                icon: {
                    url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
                }
            });

            // Conteúdo da Janela de Informação
            const infoWindow = new google.maps.InfoWindow({
                content: `
                    <div>
                        <h5>${farmacia.nomeFantasia}</h5>
                        <p><strong>Distância:</strong> ${farmacia.distanciaKm.toFixed(2)} km</p>
                        <p><strong>Telefone:</strong> ${farmacia.telefone || 'Não informado'}</p>
                        <p><strong>Email:</strong> ${farmacia.email || 'Não informado'}</p>
                    </div>
                `
            });

            marker.addListener('click', () => {
                infoWindow.open(map, marker);
            });

            markers.push(marker);
            bounds.extend(coords);
            temMarcador = true;

            // Adicionar à Lista de Resultados (interação com o mapa)
            const listItem = document.createElement('a');
            listItem.href = '#';
            listItem.className = 'list-group-item list-group-item-action';
            listItem.innerHTML = `
                <strong>${farmacia.nomeFantasia}</strong><br>
                <small>Distância: ${farmacia.distanciaKm.toFixed(2)} km</small><br>
                <small>Telefone: ${farmacia.telefone || 'Não informado'}</small>
            `;

            listItem.addEventListener('click', () => {
                map.panTo(coords);
                map.setZoom(14);
                infoWindow.open(map, marker);
            });

            listaResultados.appendChild(listItem);
        });

        // Ajustar o mapa para mostrar todas as farmácias encontradas
        if (temMarcador) {
            map.fitBounds(bounds);
        } else {
            atualizarListaResultadosMensagem(
                'Nenhuma farmácia com coordenadas válidas foi encontrada.',
                'warning'
            );
        }

    } catch (error) {
        console.error('Erro na busca:', error);
        atualizarListaResultadosMensagem(`Erro de conexão: ${error.message}`, 'danger');
    }
}
