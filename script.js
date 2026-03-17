
async function buscarTempo() {

const nomeCidade = document.getElementById("cidade").value;

const chave = "b0f648f0c84434085a83b9889df1ed68";

const url =`https://api.openweathermap.org/data/2.5/weather?q=${nomeCidade}&appid=${chave}&units=metric&lang=pt_br`;
try {


const resposta = await fetch(url);
const dados = await resposta.json();

if (dados.cod === 200) {
document.getElementById("resultado").innerHTML =
"Município: " + dados.name + "<br>" +
"Temperatura: " + dados.main.temp + "°C <br>" +
"Céu: " + dados.weather[0].description + "<br>" +
"Umidade: " + dados.main.humidity + "%";
} else {
document.getElementById("resultado").innerHTML = "Tá inventando cidade aí?";
}
  
} catch (error) {
  document.getElementById("resultado").innerHTML = "Problemascom o servidor,contactar o suporte.";
}
}