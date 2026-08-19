document.getElementById('buscar').addEventListener('click', async () => {
  const inputUsuario = document.getElementById('usuario');
  const divPerfil = document.getElementById('perfil');
  const nome = inputUsuario.value.trim();

  if (!nome) {
    divPerfil.innerHTML = '<p>Digite um nome de usuário!</p>';
    return;
  }

  divPerfil.innerHTML = '<p>Buscando usuário...</p>';

  try {
    const resposta = await fetch(`https://api.github.com/users/${encodeURIComponent(nome)}`);

    if (!resposta.ok) {
      if (resposta.status === 404) {
        throw new Error('Usuário não encontrado!');
      }
      throw new Error('Erro ao buscar dados do GitHub. Tente novamente.');
    }

    const dados = await resposta.json();

    const avatar = dados.avatar_url;
    const nomeCompleto = dados.name ?? 'Sem nome cadastrado';
    const bio = dados.bio ?? 'Sem biografia cadastrada';

    divPerfil.innerHTML = `
      <img src="${avatar}" alt="Foto de ${nome}" width="150" style="border-radius: 50%;">
      <h3>${escapeHtml(nomeCompleto)}</h3>
      <p>${escapeHtml(bio)}</p>
    `;
  } catch (erro) {
    divPerfil.innerHTML = `<p style="color: red;">${erro.message}</p>`;
  }
});

function escapeHtml(texto) {
  const div = document.createElement('div');
  div.innerText = texto;
  return div.innerHTML;
}