async function realizarLogin() {

    const tipo = document.getElementById("tipoLogin").value;
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    const mensagem = document.getElementById("mensagem");
    if (mensagem) {
        mensagem.innerText = "";
    }

    if (!email || !senha) {
        if (mensagem) {
            mensagem.innerText = "Preencha todos os campos!";
            mensagem.style.color = "red";
        }
        return;
    }

    // endpoint correto baseado no tipo escolhido
    const endpoint = tipo === "usuario"
        ? "http://localhost:8080/api/v1/usuarios/login"
        : "http://localhost:8080/api/v1/farmacias/login";

    // AGORA OS DOIS (usuário e farmácia) usam o mesmo DTO: { email, senha }
    const body = {
        email: email,
        senha: senha   // senha pura, backend faz o hash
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
            let msg = raw;
            try {
                const parsed = JSON.parse(raw);
                msg = parsed.message || raw;
            } catch (e) {
                // se não for JSON, usa o texto mesmo
            }

            if (mensagem) {
                mensagem.innerText = msg || "Falha no login.";
                mensagem.style.color = "red";
            }
            return;
        }

        // sucesso (200) – tenta interpretar como JSON (usuário ou farmácia)
        let data = {};
        try {
            data = raw ? JSON.parse(raw) : {};
        } catch (e) {
            data = {};
        }

        if (mensagem) {
            mensagem.innerText = "Login realizado com sucesso!";
            mensagem.style.color = "green";
        }

        // salva login no navegador
        localStorage.setItem("usuarioLogado", JSON.stringify(data));

        // redireciona para o painel
        if (tipo === "farmacia") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "index.html";
        }

    } catch (error) {
        console.error(error);
        if (mensagem) {
            mensagem.innerText = "Erro na requisição.";
            mensagem.style.color = "red";
        }
    }
}
