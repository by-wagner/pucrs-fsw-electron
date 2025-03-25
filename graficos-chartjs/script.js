const { ipcRenderer } = require('electron');
const fs = require('fs');
const path = require('path');

let chart;
let dadosClima = {};

function voltar() {
    ipcRenderer.send('navegar', 'index.html');
}

function ajuda() {
    alert("Clique nos botões para visualizar ou salvar dados climáticos reais das últimas horas.");
}

async function plotTemperatura() {
    const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=-30.03&longitude=-51.23&hourly=temperature_2m&timezone=auto');
    const data = await response.json();

    const horas = data.hourly.time.slice(0, 12).map(t => t.split('T')[1]);
    const temperaturas = data.hourly.temperature_2m.slice(0, 12);

    dadosClima['poa_temperatura'] = { horas, temperaturas };

    plotar({
        type: 'line',
        data: {
            labels: horas,
            datasets: [{
                label: 'Temperatura POA (°C)',
                data: temperaturas,
                borderColor: 'rgba(75, 192, 192, 1)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

async function plotComparativoTemperatura() {
    const hoje = new Date();
    const seteDiasAtras = new Date();
    seteDiasAtras.setDate(hoje.getDate() - 6);

    const dataInicial = seteDiasAtras.toISOString().split('T')[0];
    const dataFinal = hoje.toISOString().split('T')[0];

    const urls = {
        poa: `https://api.open-meteo.com/v1/forecast?latitude=-30.03&longitude=-51.23&daily=temperature_2m_max&timezone=auto&start_date=${dataInicial}&end_date=${dataFinal}`,
        sp: `https://api.open-meteo.com/v1/forecast?latitude=-23.55&longitude=-46.63&daily=temperature_2m_max&timezone=auto&start_date=${dataInicial}&end_date=${dataFinal}`
    };

    const [resPoa, resSp] = await Promise.all([fetch(urls.poa), fetch(urls.sp)]);
    const [dataPoa, dataSp] = await Promise.all([resPoa.json(), resSp.json()]);

    const dias = dataPoa.daily.time.map(d => {
        const [ano, mes, dia] = d.split('-');
        return `${dia}/${mes}`;
    });

    const tempPoa = dataPoa.daily.temperature_2m_max;
    const tempSp = dataSp.daily.temperature_2m_max;

    dadosClima['comparativo_temperatura'] = { dias, tempPoa, tempSp };

    plotar({
        type: 'bar',
        data: {
            labels: dias,
            datasets: [
                {
                    label: 'POA (°C)',
                    data: tempPoa,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)'
                },
                {
                    label: 'SP (°C)',
                    data: tempSp,
                    backgroundColor: 'rgba(255, 99, 132, 0.6)'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false
                }
            }
        }
    });
}

function salvarDados() {
    const caminho = path.join(__dirname, 'dados_clima.json');
    fs.writeFileSync(caminho, JSON.stringify(dadosClima, null, 2));
    alert('Dados salvos com sucesso.');
}

function plotar(config) {
    const ctx = document.getElementById('grafico').getContext('2d');
    if (chart) chart.destroy();
    chart = new Chart(ctx, config);
}