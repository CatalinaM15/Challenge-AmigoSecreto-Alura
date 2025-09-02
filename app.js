// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

function agregarAmigo() {
  let amigoNuevo = document.getElementById("amigo").value; // capturamos el valor del input
  if (amigoNuevo === "") {
    alert("Por favor, inserte un nombre");
  } else {
    amigos.push(amigoNuevo);
    console.log(amigos);
    document.querySelector("#amigo").value = "";
  }
}

function ListaAmigos() {
  let lista = document.querySelector("#listaAmigos").value;
  lista.innerHTML = "";
  for (let i = 0; i < amigos.length; i++) {
    let amigoHTM = document.createElement("li");
    amigoHTM.innerHTML = amigos[i];
    lista.appendChild(amigoHTM);
  }
  console.log(lista);
}

function sortearAmigo() {
  if (amigos.length < 2) {
    alert("Necesitas al menos 2 amigos para sortear");
  } else {
    let indice = Math.floor(Math.random() * amigos.length);
    console.log(indice);
    let amigoSecreto = amigos[indice];
    console.log(amigoSecreto);
    document.getElementById("resultado").innerHTML = amigoSecreto;
  }
}
