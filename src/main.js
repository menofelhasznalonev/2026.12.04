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

  if (!isNaN(ar)) {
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
}

const torles = async (id) => {

  const kitorles = await fetch(`http://localhost:3000/games/${id}`, {
    method: "DELETE"
  });
  
  await loadData();
  kiiratas();
}

function kiiratas() {
  let tableBody = document.getElementById("tableBody")

  let osszAr = 0;
  let telepitveDb = 0;
  let tobbjatekosDb = 0;


  tableBody.replaceChildren();

  for (let game of games) {
    let tableRow = document.createElement("tr");
    let tableCol1 = document.createElement("td");
    tableCol1.textContent = game.cim;

    let tableCol2 = document.createElement("td");
    tableCol2.textContent = game.ar + " Ft";

    let tableCol3 = document.createElement("td");
    tableCol3.textContent = game.telepitve? "Igen" : "Nem";

    let tableCol4 = document.createElement("td");
    tableCol4.textContent = game.platform;

    let tableCol5 = document.createElement("td");
    tableCol5.textContent = game.tobbjatekos? "Igen" : "Nem";

    let tableCol6 = document.createElement("td");
    let torlesGomb = document.createElement("button");
    torlesGomb.addEventListener("click", () => torles(game.id));
    torlesGomb.textContent = "Törlés";
    torlesGomb.className = "btn btn-danger";
    tableCol6.appendChild(torlesGomb);


    tableRow.appendChild(tableCol1);
    tableRow.appendChild(tableCol2);
    tableRow.appendChild(tableCol3);
    tableRow.appendChild(tableCol4);
    tableRow.appendChild(tableCol5);
    tableRow.appendChild(tableCol6);

    tableBody.appendChild(tableRow);

    osszAr += game.ar;
    telepitveDb += game.telepitve? 1 : 0;
    tobbjatekosDb += game.tobbjatekos? 1 : 0;
  }
  document.getElementById("rekordokOssz").textContent = `Össz ár: ${osszAr} Ft`
  document.getElementById("rekordokAtlag").textContent = `Átlag ár: ${Math.round(osszAr/games.length)} Ft`

  document.getElementById("rekordokSzam").textContent = `Játékok száma: ${games.length}`
  document.getElementById("letoltottSzam").textContent = `Letöltött játékok száma: ${telepitveDb}`
  document.getElementById("tobbjatekosSzam").textContent = `Többjátékos játékok száma: ${tobbjatekosDb}`
}

document.addEventListener("DOMContentLoaded", init);