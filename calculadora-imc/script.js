function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = document.getElementById('resultado');

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultado.textContent = "Por favor, insira valores válidos.";
        resultado.classList.add("text-danger");
        return;
    }

    const imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) classificacao = "Baixo peso";
    else if (imc < 25) classificacao = "Normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else classificacao = "Obesidade";

    resultado.textContent = `O IMC é ${imc.toFixed(2)} - ${classificacao}`;
    resultado.classList.remove("text-danger");
}

function ajuda() {
    alert("Informe seu peso (em kg) e altura (em metros) para calcular o IMC.\n\nExemplo: peso 70, altura 1.75");
}

const { ipcRenderer } = require('electron');

function voltar() {
    ipcRenderer.send('navegar', 'index.html');
}