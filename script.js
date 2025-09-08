let oscuro = false;

function cambiarTema() {
  if (!oscuro) {
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
    oscuro = true;
  } else {
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    oscuro = false;
  }
}
