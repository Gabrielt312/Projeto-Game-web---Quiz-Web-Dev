let nomeUsuario = '';

function iniciarQuiz() {
    const inputNome = document.getElementById('entradaNome');

    if (!inputNome.value.trim()) return alert('Digite um nome!');

    // Apenas salva o nome na variável
    nomeUsuario = inputNome.value;

    document.getElementById('telaInicio').classList.add('d-none');
    document.getElementById('telaPerguntas').classList.remove('d-none');
}

document.getElementById('formularioQuiz').addEventListener('submit', function (evento) {
    evento.preventDefault();

    const dadosFormulario = new FormData(this);
    let pontuacao = 0;
    let relatorioHTML = '';

    // 1. Pergunta 1
    if (dadosFormulario.get('pergunta1') === 'a') {
        pontuacao += 25;
        relatorioHTML += '<div class="text-success"> P1: Correta</div>';
    } else {
        relatorioHTML += '<div class="text-danger"> P1: Errada</div>';
    }

    // 2. Pergunta 2
    const caixasMarcadas = document.querySelectorAll('input[name="pergunta2"]:checked');
    const valoresMarcados = Array.from(caixasMarcadas).map(caixa => caixa.value);

    if (valoresMarcados.includes('color') && valoresMarcados.includes('font-size') && valoresMarcados.length === 2) {
        pontuacao += 25;
        relatorioHTML += '<div class="text-success"> P2: Correta</div>';
    } else {
        relatorioHTML += '<div class="text-danger"> P2: Errada</div>';
    }

    // 3. Pergunta 3
    if (dadosFormulario.get('pergunta3') === 'alert') {
        pontuacao += 25;
        relatorioHTML += '<div class="text-success"> P3: Correta</div>';
    } else {
        relatorioHTML += '<div class="text-danger"> P3: Errada</div>';
    }

    // 4. Pergunta 4
    const respostaTexto = dadosFormulario.get('pergunta4').toLowerCase().trim();
    if (respostaTexto === 'document object model') {
        pontuacao += 25;
        relatorioHTML += '<div class="text-success"> P4: Correta</div>';
    } else {
        relatorioHTML += '<div class="text-danger"> P4: Errada</div>';
    }

    // Exibir Resultado
    document.getElementById('telaPerguntas').classList.add('d-none');
    document.getElementById('telaResultado').classList.remove('d-none');

    // Injeta o nome apenas aqui no final
    document.getElementById('nomeResultado').innerText = nomeUsuario;
    document.getElementById('notaFinal').innerText = pontuacao + '/100';
    document.getElementById('conteudoResumo').innerHTML = relatorioHTML;
});