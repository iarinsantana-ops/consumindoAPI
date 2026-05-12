
exibirDolar()

async function buscarPais() {

    let pais = document.getElementById("pais").value;

    const resposta = await fetch(`https://restcountries.com/v3.1/name/${pais}`);

    const dados = await resposta.json();

    document.getElementById("resultado").innerHTML = `
        <h2>${dados[0].name.common}</h2>

        <img src="${dados[0].flags.png}">

        <p>Capital: ${dados[0].capital}</p>

        <p>População: ${dados[0].population}</p>
    `;
}