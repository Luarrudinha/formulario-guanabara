function enviar(){
    let nome = window.document.getElementById('nome').value.trim();
    let nascimento = window.document.getElementById('nascimento').value.trim();
    let nacionalidade = window.document.getElementById('nacionalidade').value.trim();
    let cidade = window.document.getElementById('cidade').value.trim();
    let email = window.document.getElementById('email').value.trim();
    let telefone = window.document.getElementById('telefone').value.trim();
    let msg = window.document.getElementById('msg');

    if(
        nome === '' ||
        nascimento === '' ||
        nacionalidade === '' ||
        cidade === '' ||
        email === '' ||
        telefone === ''
    ){
        msg.innerText = 'Preencha todos os campos'
        msg.style.color = 'red'
        return;
    }

    msg.innerText = 'Formulário enviado com sucesso!'
    msg.style.color = 'green'
    
    // ===== MOSTRAR NO PDF =====
    document.getElementById('pdf-nome').innerText = nome;
    document.getElementById('pdf-nascimento').innerText = nascimento;
    document.getElementById('pdf-nacionalidade').innerText = nacionalidade;
    document.getElementById('pdf-cidade').innerText = cidade;
    document.getElementById('pdf-email').innerText = email;
    document.getElementById('pdf-telefone').innerText = telefone;

}