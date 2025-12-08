// ================================
// CONTROLE DE LOGIN NO INDEX
// ================================

let usuarioLogado = null; // vai ser preenchido depois

console.log("enderecosUsuario.js carregado");

// roda só depois do HTML estar pronto
document.addEventListener("DOMContentLoaded", () => {
    const usuarioJson = localStorage.getItem("usuarioLogado");
    console.log("usuarioLogado no localStorage:", usuarioJson);

    if (usuarioJson) {
        try {
            usuarioLogado = JSON.parse(usuarioJson);
        } catch (e) {
            console.error("Erro ao fazer parse do usuarioLogado:", e);
            usuarioLogado = null;
        }
    }

    const areaLogin = document.getElementById("areaLogin");
    const areaUsuario = document.getElementById("areaUsuario");
    const nomeUsuarioSpan = document.getElementById("nomeUsuario");

    if (!usuarioLogado) {
        // Não está logado → mostra botão de login e esconde área do usuário
        if (areaLogin) areaLogin.style.display = "block";
        if (areaUsuario) areaUsuario.style.display = "none";
        console.log("Nenhum usuário logado. Mostrando botão de login.");
    } else {
        // Está logado → esconde botão login e mostra área do usuário
        if (areaLogin) areaLogin.style.display = "none";
        if (areaUsuario) areaUsuario.style.display = "block";

        if (nomeUsuarioSpan) {
            nomeUsuarioSpan.innerText = `Olá, ${usuarioLogado.nome || "usuário"}`;
        }

        console.log("Usuário logado detectado:", usuarioLogado);
        carregarEnderecos();
    }
});

// ================================
// FUNÇÃO DE LOGOUT (GLOBAL)
// ================================
window.logout = function () {
    localStorage.removeItem("usuarioLogado");
    window.location.href = "index.html";
};

// ================================
// LISTAR ENDEREÇOS
// ================================
async function carregarEnderecos() {
    if (!usuarioLogado) return;

    const listaDiv = document.getElementById("listaEnderecos");
    const msg = document.getElementById("msgEnderecos");

    if (!listaDiv || !msg) return;

    msg.innerText = "Carregando...";
    msg.style.color = "black";

    try {
        const resp = await fetch(
            `http://localhost:8080/api/v1/usuarios/${usuarioLogado.id}/enderecos`
        );
        const data = await resp.json();

        if (!resp.ok) {
            msg.innerText = "Erro ao carregar endereços.";
            msg.style.color = "red";
            return;
        }

        if (data.length === 0) {
            listaDiv.innerHTML = `<p class="text-muted">Nenhum endereço cadastrado.</p>`;
            msg.innerText = "";
            return;
        }

        let html = "";

        data.forEach((e) => {
            html += `
                <div class="border rounded p-2 mb-2">
                    <strong>${e.apelido}</strong>
                    <br>${e.logradouro}, ${e.numero} - ${e.bairro}
                    <br>${e.cidade} - ${e.estado} | CEP: ${e.cep}
                    <div class="mt-2">
                        <button class="btn btn-primary btn-sm" onclick="usarEndereco('${e.cep}')">Usar CEP</button>
                        <button class="btn btn-danger btn-sm" onclick="excluirEndereco(${e.id})">Excluir</button>
                    </div>
                </div>
            `;
        });

        listaDiv.innerHTML = html;
        msg.innerText = "";
    } catch (erro) {
        console.error(erro);
        msg.innerText = "Erro ao carregar endereços.";
        msg.style.color = "red";
    }
}

// ================================
// SALVAR ENDEREÇO (GLOBAL)
// ================================
window.salvarEndereco = async function () {
    if (!usuarioLogado) {
        alert("Faça login para salvar endereços.");
        return;
    }

    const apelido = document.getElementById("apelidoEndereco").value;
    const cep = document.getElementById("cepEndereco").value;
    const logradouro = document.getElementById("logradouroEndereco").value;
    const numero = document.getElementById("numeroEndereco").value;
    const bairro = document.getElementById("bairroEndereco").value;
    const cidade = document.getElementById("cidadeEndereco").value;
    const estado = document.getElementById("estadoEndereco").value;
    const complemento = document.getElementById("complementoEndereco").value;

    const msg = document.getElementById("msgEnderecos");

    if (!apelido || !cep || !logradouro || !numero || !bairro || !cidade || !estado) {
        msg.innerText = "Preencha os campos obrigatórios.";
        msg.style.color = "red";
        return;
    }

    const body = {
        apelido,
        cep,
        logradouro,
        numero,
        bairro,
        cidade,
        estado,
        complemento,
        principal: false,
    };

    try {
        const resp = await fetch(
            `http://localhost:8080/api/v1/usuarios/${usuarioLogado.id}/enderecos`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            }
        );

        if (!resp.ok) {
            const txt = await resp.text();
            msg.innerText = txt || "Erro ao salvar endereço.";
            msg.style.color = "red";
            return;
        }

        msg.innerText = "Endereço salvo com sucesso!";
        msg.style.color = "green";

        // limpar campos
        document.getElementById("apelidoEndereco").value = "";
        document.getElementById("cepEndereco").value = "";
        document.getElementById("logradouroEndereco").value = "";
        document.getElementById("numeroEndereco").value = "";
        document.getElementById("bairroEndereco").value = "";
        document.getElementById("cidadeEndereco").value = "";
        document.getElementById("estadoEndereco").value = "";
        document.getElementById("complementoEndereco").value = "";

        carregarEnderecos();
    } catch (erro) {
        console.error(erro);
        msg.innerText = "Erro ao salvar endereço.";
        msg.style.color = "red";
    }
};

// ================================
// EXCLUIR ENDEREÇO (GLOBAL)
// ================================
window.excluirEndereco = async function (id) {
    if (!confirm("Deseja excluir este endereço?")) return;

    try {
        const resp = await fetch(`http://localhost:8080/api/v1/enderecos/${id}`, {
            method: "DELETE",
        });

        if (!resp.ok) {
            alert("Erro ao excluir.");
            return;
        }

        carregarEnderecos();
    } catch (erro) {
        console.error(erro);
        alert("Erro ao excluir.");
    }
};

// ================================
// USAR CEP NA BUSCA (GLOBAL)
// ================================
window.usarEndereco = function (cep) {
    const campo = document.getElementById("input-localizacao");
    if (!campo) return;

    campo.value = cep;

    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
};
