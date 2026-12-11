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

  if (!isNaN(ar) && ar >= 0) {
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

async function telepitveModositas (game) {

  let modositottJatek = {
      cim: game.cim,
      ar: game.ar,
      telepitve: !game.telepitve,
      platform: game.platform,
      tobbjatekos: game.tobbjatekos
    }

  const valasz = await fetch(`http://localhost:3000/games/${game.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(modositottJatek),

  });

  await loadData();
  kiiratas();
}

async function tobbjatekosModositas (game) {

  let modositottJatek = {
      cim: game.cim,
      ar: game.ar,
      telepitve: game.telepitve,
      platform: game.platform,
      tobbjatekos: !game.tobbjatekos
    }

  const valasz = await fetch(`http://localhost:3000/games/${game.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(modositottJatek),

  });

  await loadData();
  kiiratas();
}

async function arHozzaad (game) {

  let modositottJatek = {
    cim: game.cim,
    ar: game.ar+1,
    telepitve: game.telepitve,
    platform: game.platform,
    tobbjatekos: game.tobbjatekos
  }

  const valasz = await fetch(`http://localhost:3000/games/${game.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(modositottJatek),

  });

  await loadData();
  kiiratas();
}

async function arKivon (game) {

  if (game.ar > 0) {
    let modositottJatek = {
      cim: game.cim,
      ar: game.ar-1,
      telepitve: game.telepitve,
      platform: game.platform,
      tobbjatekos: game.tobbjatekos
    }

  const valasz = await fetch(`http://localhost:3000/games/${game.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(modositottJatek),

  });

  await loadData();
  kiiratas();
  }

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

    let tableCol1_5 = document.createElement("td");
    let minuszGomb = document.createElement("button");
    minuszGomb.addEventListener("click", () => arKivon(game))
    minuszGomb.textContent = "-"
    minuszGomb.className = "btn btn-danger"
    minuszGomb.disabled = game.ar > 0 ? false : true;
    tableCol1_5.appendChild(minuszGomb)

    let tableCol2 = document.createElement("td");
    tableCol2.textContent = game.ar + " Ft";

    let tableCol2_5 = document.createElement("td");
    let pluszGomb = document.createElement("button");
    pluszGomb.addEventListener("click", () => arHozzaad(game));
    pluszGomb.textContent = "+"
    pluszGomb.className = "btn btn-success"
    tableCol2_5.appendChild(pluszGomb);


    let tableCol3 = document.createElement("td");
    tableCol3.textContent = game.telepitve? "Igen\t" : "Nem\t";
    let telepitveGomb = document.createElement("button");
    telepitveGomb.addEventListener("click", () => telepitveModositas(game))
    telepitveGomb.textContent = "Módosítás";
    telepitveGomb.className = "btn btn-warning";
    tableCol3.appendChild(telepitveGomb);

    let tableCol4 = document.createElement("td");
    tableCol4.textContent = game.platform;

    let tableCol5 = document.createElement("td");
    tableCol5.textContent = game.tobbjatekos? "Igen\t" : "Nem\t";
    let tobbjatekosGomb = document.createElement("button");
    tobbjatekosGomb.addEventListener("click", () => tobbjatekosModositas(game))
    tobbjatekosGomb.textContent = "Módosítás";
    tobbjatekosGomb.className = "btn btn-warning";
    tableCol5.appendChild(tobbjatekosGomb);

    let tableCol6 = document.createElement("td");
    let torlesGomb = document.createElement("button");
    torlesGomb.addEventListener("click", () => torles(game.id));
    torlesGomb.textContent = "Törlés";
    torlesGomb.className = "btn btn-danger";
    tableCol6.appendChild(torlesGomb);


    tableRow.appendChild(tableCol1);
    tableRow.appendChild(tableCol1_5);
    tableRow.appendChild(tableCol2);
    tableRow.appendChild(tableCol2_5);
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