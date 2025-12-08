console.log("admin.js carregado");

// Mostrar info da farmácia logada (se veio do login de farmácia)
document.addEventListener("DOMContentLoaded", () => {
    const infoSpan = document.getElementById("infoFarmaciaLogada");
    const usuarioJson = localStorage.getItem("usuarioLogado");

    if (!infoSpan) return;

    if (usuarioJson) {
        try {
            const obj = JSON.parse(usuarioJson);
            if (obj.nomeFantasia) {
                infoSpan.innerText = `Farmácia logada: ${obj.nomeFantasia} (${obj.email})`;
            } else if (obj.nome) {
                infoSpan.innerText = `Usuário logado: ${obj.nome} (${obj.email})`;
            } else {
                infoSpan.innerText = "";
            }
        } catch (e) {
            console.error("Erro ao ler usuarioLogado no admin:", e);
        }
    }
});

// ==========================
// CADASTRO DE FARMÁCIA
// ==========================

const formFarmacia = document.getElementById("formFarmacia");
const msgFarmacia = document.getElementById("mensagemFarmacia");

if (formFarmacia) {
    formFarmacia.addEventListener("submit", async (event) => {
        event.preventDefault();

        msgFarmacia.innerText = "";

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
            msgFarmacia.innerText = "Preencha todos os campos obrigatórios.";
            msgFarmacia.style.color = "red";
            return;
        }

        if (senha !== senha2) {
            msgFarmacia.innerText = "As senhas não conferem.";
            msgFarmacia.style.color = "red";
            return;
        }

        const body = {
            nomeFantasia,
            razaoSocial,
            cnpj,
            email,
            telefone,
            senhaHash: senha, // senha pura, backend faz hash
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
            const resp = await fetch("http://localhost:8080/api/v1/farmacias", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(body)
            });

            const texto = await resp.text();

            if (!resp.ok) {
                msgFarmacia.innerText = texto || "Erro ao salvar farmácia.";
                msgFarmacia.style.color = "red";
                return;
            }

            msgFarmacia.innerText = "Farmácia cadastrada com sucesso!";
            msgFarmacia.style.color = "green";

            formFarmacia.reset();

        } catch (erro) {
            console.error(erro);
            msgFarmacia.innerText = "Erro ao salvar farmácia.";
            msgFarmacia.style.color = "red";
        }
    });
}

// ==========================
// CADASTRO DE USUÁRIO
// ==========================

const formUsuario = document.getElementById("formUsuario");
const msgUsuario = document.getElementById("mensagemUsuario");

if (formUsuario) {
    formUsuario.addEventListener("submit", async (event) => {
        event.preventDefault();

        msgUsuario.innerText = "";

        const nome = document.getElementById("nomeUsuarioCad").value;
        const cpf = document.getElementById("cpfUsuarioCad").value;
        const email = document.getElementById("emailUsuarioCad").value;
        const senha = document.getElementById("senhaUsuarioCad").value;
        const senha2 = document.getElementById("senhaUsuarioCad2").value;

        if (!nome || !cpf || !email || !senha || !senha2) {
            msgUsuario.innerText = "Preencha todos os campos.";
            msgUsuario.style.color = "red";
            return;
        }

        if (senha !== senha2) {
            msgUsuario.innerText = "As senhas não conferem.";
            msgUsuario.style.color = "red";
            return;
        }

        const body = {
            nome,
            cpf,
            email,
            senhaHash: senha // backend aplica hash
        };

        try {
            const resp = await fetch("http://localhost:8080/api/v1/usuarios", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(body)
            });

            const texto = await resp.text();

            if (!resp.ok) {
                msgUsuario.innerText = texto || "Erro ao salvar usuário.";
                msgUsuario.style.color = "red";
                return;
            }

            msgUsuario.innerText = "Usuário cadastrado com sucesso!";
            msgUsuario.style.color = "green";

            formUsuario.reset();

        } catch (erro) {
            console.error(erro);
            msgUsuario.innerText = "Erro ao salvar usuário.";
            msgUsuario.style.color = "red";
        }
    });
}
