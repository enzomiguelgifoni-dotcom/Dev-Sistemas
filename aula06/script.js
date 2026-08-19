document.getElementById('buscar').addEventListener('click', async () => {
    const inputCep = document.getElementById('cep');
    const divResultado = document.getElementById('resultado');
    const cep = inputCep.value.replace(/\D/g, '');

    if (cep.length !== 8) {
        divResultado.innerHTML = "<p>Por favor, digite um CEP válido com 8 dígitos.</p>";
        return;
    }

    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        
        if (!resposta.ok) {
            throw new Error("Erro na rede ou no servidor da API.");
        }

        const dados = await resposta.json();

        if (dados.erro) {
            divResultado.innerHTML = "<p>CEP não encontrado na base de dados.</p>";
            return;
        }

        divResultado.innerHTML = `
            <p><strong>Rua/Avenida:</strong> ${dados.logradouro || 'N/A'}</p>
            <p><strong>Bairro:</strong> ${dados.bairro || 'N/A'}</p>
            <p><strong>Cidade:</strong> ${dados.localidade}/${dados.uf}</p>
        `;
    } catch (erro) {
        divResultado.innerHTML = `<p>Ocorreu um erro: ${erro.message}</p>`;
    }
});