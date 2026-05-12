const form = document.getElementById('login-form');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const username = document.getElementById('username').value;

    const password = document.getElementById('password').value;

    const mensagem = document.getElementById('mensagem');

    try {

        const response = await fetch('http://localhost:3000/login', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                username,
                password
            })

        });

        const data = await response.json();

        if (data.auth) {

            // salva token
            localStorage.setItem('token', data.token);

            // redireciona
            window.location.href = 'grupo.html';

        } else {

            mensagem.textContent = data.message;

        }

    } catch (error) {

        mensagem.textContent = 'Erro no servidor';

    }

});