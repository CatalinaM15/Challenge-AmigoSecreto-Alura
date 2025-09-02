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
