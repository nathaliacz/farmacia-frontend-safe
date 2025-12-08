async function realizarLogin() {

    const tipo = document.getElementById("tipoLogin").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const mensagem = document.getElementById("mensagem");
    mensagem.innerText = "";

    if (!email || !senha) {
        mensagem.innerText = "Preencha todos os campos!";
        mensagem.style.color = "red";
        return;
    }

    // endpoint correto baseado no tipo escolhido
    const endpoint = tipo === "usuario"
        ? "http://localhost:8080/api/v1/usuarios/login"
        : "http://localhost:8080/api/v1/farmacias/login";

    // agora o corpo bate com o DTO LoginRequest (email + senha)
    const body = {
        email: email,
        senha: senha   // senha pura, o backend faz o hash
    };

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(body)
        });

        // lê a resposta como TEXTO primeiro
        const raw = await response.text();

        if (!response.ok) {
            // se vier um JSON (futuro), tenta parsear; se não, mostra o texto mesmo
            let msg = raw;
            try {
                const parsed = JSON.parse(raw);
                msg = parsed.message || raw;
            } catch (e) {
                // ignora, raw já é a mensagem
            }

            mensagem.innerText = msg || "Falha no login.";
            mensagem.style.color = "red";
            return;
        }

        // se chegou aqui, deu 200 – tenta interpretar como JSON
        let data = {};
        try {
            data = raw ? JSON.parse(raw) : {};
        } catch (e) {
            data = {};
        }

        mensagem.innerText = "Login realizado com sucesso!";
        mensagem.style.color = "green";

        // salva login no navegador (opcional)
        localStorage.setItem("usuarioLogado", JSON.stringify(data));

        // redireciona para o painel
        if (tipo === "farmacia") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "index.html";
        }

    } catch (error) {
        console.error(error);
        mensagem.innerText = "Erro na requisição.";
        mensagem.style.color = "red";
    }
}
