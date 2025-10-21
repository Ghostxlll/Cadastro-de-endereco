window.addEventListener("DOMContentLoaded", () => {
    const enderecoSalvo = localStorage.getItem("enderecoSalvo");
    if (enderecoSalvo) {
        const dados = JSON.parse(enderecoSalvo);
        document.getElementById("cep").value = dados.cep;
        document.getElementById("logradouro").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.cidade;
        document.getElementById("estado").value = dados.estado;
    }
});
//1. Ouvir o evento de quando o usuario sair do campo de CEP
document.getElementById("cep").addEventListener("blur", (evento) => {
    const elemento = evento.target;
    const cepInformado = elemento.value;
    


    //2. validar o Cep

    if (!(cepInformado.length === 8))
        return;

    //3. Fazer busca no ViaCep
    //3.1 Promessa de que o feth vai retornar esse recurso
    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            //3.2 Processamento dos dados retornados
            if (!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;
                 
            } else {
                alert("CEP não encontrado");
            }

        })
        .catch(error => console.error("Erro ao buscar o CEP:", error));

})

