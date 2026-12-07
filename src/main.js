import 'bootstrap/dist/css/bootstrap.min.css';

let games = []

const init = async () => {
  document.getElementById("hozzaadasForm").addEventListener("submit", adatFelvetel)

  await loadData();
  kiiratas();
}

const loadData = async () => {
  const valasz = await fetch("http://localhost:3000/games");
  games = await valasz.json();
}

const adatFelvetel = async (event) => {
  event.preventDefault();
  let cim = document.getElementById("inputCim").value;
  let ar = parseInt(document.getElementById("inputAr").value); 
  let telepitve = document.getElementById("inputTelepitve").checked;
  let tobbjatekos = document.getElementById("inputTobbjatekos").checked;
  let platform = document.getElementById("inputPlatform").value;

  let ujJatek = {
    cim: cim,
    ar: ar,
    telepitve: telepitve,
    platform: platform,
    tobbjatekos: tobbjatekos
  }

  const valasz = await fetch("http://localhost:3000/games", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(ujJatek),

    
  });

  
  document.getElementById("hozzaadasForm").reset();

  await loadData();
  kiiratas();
}

function kiiratas() {
  let tableBody = document.getElementById("tableBody")

  tableBody.replaceChildren();

  for (let game of games) {
    let tableRow = document.createElement("tr");
    let tableCol1 = document.createElement("td");
    tableCol1.textContent = game.cim;

    let tableCol2 = document.createElement("td");
    tableCol2.textContent = game.ar;

    let tableCol3 = document.createElement("td");
    tableCol3.textContent = game.telepitve? "Telepítve" : "Még nincs telepítve";

    let tableCol4 = document.createElement("td");
    tableCol4.textContent = game.platform;

    let tableCol5 = document.createElement("td");
    tableCol5.textContent = game.tobbjatekos? "Többjátékos" : "Egyjátékos";

    tableRow.appendChild(tableCol1);
    tableRow.appendChild(tableCol2);
    tableRow.appendChild(tableCol3);
    tableRow.appendChild(tableCol4);
    tableRow.appendChild(tableCol5);

    tableBody.appendChild(tableRow);
  }
}

document.addEventListener("DOMContentLoaded", init);