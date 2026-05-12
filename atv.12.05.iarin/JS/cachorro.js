
async function buscarDog() {

    const resposta = await fetch("https://dog.ceo/api/breeds/image/random");

    const dados = await resposta.json();

    document.getElementById("dog").src = dados.message;
}