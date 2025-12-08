console.log("admin.js carregado");

const API_BASE = "http://localhost:8080/api/v1";

let farmaciaLogada = null;

// INICIALIZAÇÃO: VER SE TEM FARMÁCIA LOGADA
document.addEventListener("DOMContentLoaded", () => {
    const infoSpan = document.getElementById("infoFarmaciaLogada");
    const painelFarmacia = document.getElementById("painelFarmacia");

    const usuarioJson = localStorage.getItem("usuarioLogado");

    if (!usuarioJson) {
        if (infoSpan) infoSpan.innerText = "Nenhum login ativo.";
        if (painelFarmacia) painelFarmacia.style.display = "none";
        return;
    }

    try {
        const obj = JSON.parse(usuarioJson);

        // Se tiver nomeFantasia e CNPJ, assumimos que é farmácia
        if (obj && obj.cnpj) {
            farmaciaLogada = obj;

            if (infoSpan) {
                infoSpan.innerText = `Farmácia logada: ${obj.nomeFantasia} (${obj.email})`;
            }
            if (painelFarmacia) {
                painelFarmacia.style.display = "block";
            }

            preencherDadosFarmacia();
            carregarEstoque();
        } else if (obj && obj.nome) {
            if (infoSpan) {
                infoSpan.innerText = `Usuário logado: ${obj.nome} (${obj.email})`;
            }
            if (painelFarmacia) painelFarmacia.style.display = "none";
        }

    } catch (e) {
        console.error("Erro ao ler usuarioLogado no admin:", e);
        if (infoSpan) infoSpan.innerText = "";
        if (painelFarmacia) painelFarmacia.style.display = "none";
    }
});

// PREENCHER DADOS DA FARMÁCIA NO PAINEL
function preencherDadosFarmacia() {
    if (!farmaciaLogada) return;

    const f = farmaciaLogada;

    const nomeSpan = document.getElementById("nomeFarmaciaPainel");
    const razaoSpan = document.getElementById("razaoSocialPainel");
    const cnpjSpan = document.getElementById("cnpjFarmaciaPainel");
    const emailSpan = document.getElementById("emailFarmaciaPainel");
    const telSpan = document.getElementById("telefoneFarmaciaPainel");
    const endSpan = document.getElementById("enderecoFarmaciaPainel");

    if (nomeSpan) nomeSpan.innerText = f.nomeFantasia || "";
    if (razaoSpan) razaoSpan.innerText = f.razaoSocial || "";
    if (cnpjSpan) cnpjSpan.innerText = f.cnpj || "";
    if (emailSpan) emailSpan.innerText = f.email || "";
    if (telSpan) telSpan.innerText = f.telefone || "";

    if (endSpan) {
        if (f.enderecoFarmacia) {
            const e = f.enderecoFarmacia;
            const enderecoStr = `${e.logradouro}, ${e.numero} - ${e.bairro}, ${e.cidade} - ${e.estado}, CEP ${e.cep}`;
            endSpan.innerText = enderecoStr;
        } else {
            endSpan.innerText = "Não informado";
        }
    }
}

// LOGOUT DA FARMÁCIA
function logoutFarmacia() {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "login.html";
}

// CARREGAR ESTOQUE DA FARMÁCIA LOGADA
async function carregarEstoque() {
    const msg = document.getElementById("msgEstoque");
    const tbody = document.getElementById("tabelaEstoque");

    if (!farmaciaLogada || !farmaciaLogada.id) {
        if (msg) msg.innerText = "Nenhuma farmácia logada.";
        return;
    }

    if (msg) msg.innerText = "Carregando estoque...";
    if (tbody) tbody.innerHTML = "";

    try {
        const url = `${API_BASE}/estoque/por-farmacia/${farmaciaLogada.id}`;
        const resp = await fetch(url);

        if (!resp.ok) {
            if (msg) msg.innerText = "Não foi possível carregar o estoque.";
            return;
        }

        const lista = await resp.json();

        if (!lista || lista.length === 0) {
            if (msg) msg.innerText = "Nenhum medicamento cadastrado no estoque.";
            return;
        }

        if (msg) msg.innerText = `Total de itens em estoque: ${lista.length}`;

        lista.forEach(e => {
            const med = e.medicamento || {};
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${med.nome || "-"}</td>
                <td>${med.fabricante || "-"}</td>
                <td>${med.tarja || "-"}</td>
                <td>${med.principioAtivo || "-"}</td>
                <td class="text-end">${e.quantidade ?? "-"}</td>
            `;

            if (tbody) tbody.appendChild(tr);
        });

    } catch (error) {
        console.error("Erro ao carregar estoque:", error);
        if (msg) msg.innerText = "Erro ao carregar o estoque.";
    }
}

// SALVAR NOVO MEDICAMENTO NO ESTOQUE
async function salvarMedicamento() {
    const inputMedId = document.getElementById("medId");
    const inputQtd = document.getElementById("medQuantidade");
    const msgModal = document.getElementById("msgModal");

    if (msgModal) {
        msgModal.innerText = "";
        msgModal.style.color = "red";
    }

    if (!farmaciaLogada || !farmaciaLogada.id) {
        if (msgModal) msgModal.innerText = "Nenhuma farmácia logada.";
        return;
    }

    if (!inputMedId || !inputQtd) {
        if (msgModal) msgModal.innerText = "Campos não encontrados na tela.";
        return;
    }

    const medicamentoId = parseInt(inputMedId.value, 10);
    const quantidade = parseInt(inputQtd.value, 10);

    if (!medicamentoId || !quantidade || quantidade <= 0) {
        if (msgModal) msgModal.innerText = "Preencha ID do medicamento e uma quantidade válida.";
        return;
    }

    try {
        const url = `${API_BASE}/estoque?farmaciaId=${farmaciaLogada.id}&medicamentoId=${medicamentoId}&quantidade=${quantidade}`;

        const resp = await fetch(url, {
            method: "POST"
        });

        if (!resp.ok) {
            if (msgModal) msgModal.innerText = "Erro ao salvar medicamento no estoque.";
            return;
        }

        if (msgModal) {
            msgModal.innerText = "Medicamento salvo com sucesso!";
            msgModal.style.color = "green";
        }

        // Atualiza a tabela com o novo estoque
        await carregarEstoque();

    } catch (error) {
        console.error("Erro ao salvar medicamento:", error);
        if (msgModal) msgModal.innerText = "Erro inesperado ao salvar.";
    }
}

// CADASTRO DE FARMÁCIA 
const formFarmacia = document.getElementById("formFarmacia");
const msgFarmacia = document.getElementById("mensagemFarmacia");

if (formFarmacia) {
    formFarmacia.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (msgFarmacia) msgFarmacia.innerText = "";

        const nomeFantasia = document.getElementById("nomeFantasia").value;
        const razaoSocial = document.getElementById("razaoSocial").value;
        const cnpj = document.getElementById("cnpjFarmacia").value;
        const email = document.getElementById("emailFarmacia").value;
        const telefone = document.getElementById("telefoneFarmacia").value;
        const senha = document.getElementById("senhaFarmacia").value;
        const senha2 = document.getElementById("senhaFarmacia2").value;

        const cep = document.getElementById("cepFarmacia").value;
        const logradouro = document.getElementById("logradouroFarmacia").value;
        const numero = document.getElementById("numeroFarmacia").value;
        const bairro = document.getElementById("bairroFarmacia").value;
        const cidade = document.getElementById("cidadeFarmacia").value;
        const estado = document.getElementById("estadoFarmacia").value;

        if (!nomeFantasia || !razaoSocial || !cnpj || !email || !senha || !senha2 ||
            !cep || !logradouro || !numero || !bairro || !cidade || !estado) {
            if (msgFarmacia) {
                msgFarmacia.innerText = "Preencha todos os campos obrigatórios.";
                msgFarmacia.style.color = "red";
            }
            return;
        }

        if (senha !== senha2) {
            if (msgFarmacia) {
                msgFarmacia.innerText = "As senhas não conferem.";
                msgFarmacia.style.color = "red";
            }
            return;
        }

        const body = {
            nomeFantasia,
            razaoSocial,
            cnpj,
            email,
            telefone,
            senhaHash: senha, // senha pura, o backend faz hash
            enderecoFarmacia: {
                cep,
                logradouro,
                numero,
                bairro,
                cidade,
                estado
            }
        };

        try {
            const resp = await fetch(`${API_BASE}/farmacias`, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(body)
            });

            const texto = await resp.text();

            if (!resp.ok) {
                if (msgFarmacia) {
                    msgFarmacia.innerText = texto || "Erro ao salvar farmácia.";
                    msgFarmacia.style.color = "red";
                }
                return;
            }

            if (msgFarmacia) {
                msgFarmacia.innerText = "Farmácia cadastrada com sucesso!";
                msgFarmacia.style.color = "green";
            }

            formFarmacia.reset();

        } catch (erro) {
            console.error(erro);
            if (msgFarmacia) {
                msgFarmacia.innerText = "Erro ao salvar farmácia.";
                msgFarmacia.style.color = "red";
            }
        }
    });
}

// CADASTRO DE USUÁRIO 
const formUsuario = document.getElementById("formUsuario");
const msgUsuario = document.getElementById("mensagemUsuario");

if (formUsuario) {
    formUsuario.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (msgUsuario) msgUsuario.innerText = "";

        const nome = document.getElementById("nomeUsuarioCad").value;
        const cpf = document.getElementById("cpfUsuarioCad").value;
        const email = document.getElementById("emailUsuarioCad").value;
        const senha = document.getElementById("senhaUsuarioCad").value;
        const senha2 = document.getElementById("senhaUsuarioCad2").value;

        if (!nome || !cpf || !email || !senha || !senha2) {
            if (msgUsuario) {
                msgUsuario.innerText = "Preencha todos os campos.";
                msgUsuario.style.color = "red";
            }
            return;
        }

        if (senha !== senha2) {
            if (msgUsuario) {
                msgUsuario.innerText = "As senhas não conferem.";
                msgUsuario.style.color = "red";
            }
            return;
        }

        const body = {
            nome,
            cpf,
            email,
            senhaHash: senha // backend aplica hash
        };

        try {
            const resp = await fetch(`${API_BASE}/usuarios`, {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(body)
            });

            const texto = await resp.text();

            if (!resp.ok) {
                if (msgUsuario) {
                    msgUsuario.innerText = texto || "Erro ao salvar usuário.";
                    msgUsuario.style.color = "red";
                }
                return;
            }

            if (msgUsuario) {
                msgUsuario.innerText = "Usuário cadastrado com sucesso!";
                msgUsuario.style.color = "green";
            }

            formUsuario.reset();

        } catch (erro) {
            console.error(erro);
            if (msgUsuario) {
                msgUsuario.innerText = "Erro ao salvar usuário.";
                msgUsuario.style.color = "red";
            }
        }
    });
}
