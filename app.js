let salud = parseInt(localStorage.getItem("salud")) || 100;
let energia = parseInt(localStorage.getItem("energia")) || 100;
let hidratacion = parseInt(localStorage.getItem("hidratacion")) || 50;

function guardarDia() {
  const horas = parseInt(document.getElementById("horasSueno").value) || 0;
  const vasosAgua = parseInt(document.getElementById("vasosAgua").value) || 0;
  const comida = document.getElementById("tipoComida").value;
  const ejercicio = document.getElementById("ejercicio").value;

  // Sueño
  if (horas >= 7) {
    energia += 20;
  } else if (horas >= 5) {
    energia -= 5;
  } else {
    energia -= 20;
  }

  // Agua
  hidratacion += vasosAgua * 5;

  // Comida
  if (comida === "saludable") {
    salud += 15;
    energia += 5;
  } else if (comida === "normal") {
    salud += 0;
  } else if (comida === "mala") {
    salud -= 20;
    energia -= 10;
  }

  // Ejercicio
  if (ejercicio === "si") {
    salud += 10;
    energia -= 5;
  }

  limitarStats();
  guardarDatos();
  actualizarBarras();
  actualizarAvatar();
}

function limitarStats() {
  if (salud > 100) salud = 100;
  if (energia > 100) energia = 100;
  if (hidratacion > 100) hidratacion = 100;

  if (salud < 0) salud = 0;
  if (energia < 0) energia = 0;
  if (hidratacion < 0) hidratacion = 0;
}

function guardarDatos() {
  localStorage.setItem("salud", salud);
  localStorage.setItem("energia", energia);
  localStorage.setItem("hidratacion", hidratacion);
}

function actualizarBarras() {
  actualizarBarra("barraSalud", salud);
  actualizarBarra("barraEnergia", energia);
  actualizarBarra("barraHidratacion", hidratacion);
}

function actualizarBarra(id, valor) {
  const barra = document.getElementById(id);

  barra.style.width = valor + "%";

  if (valor >= 70) {
    barra.style.background = "#4CAF50";
  } else if (valor >= 40) {
    barra.style.background = "#FFC107";
  } else {
    barra.style.background = "#F44336";
  }
}

function actualizarAvatar() {
  const cara = document.getElementById("cara");
  const estado = document.getElementById("estado");

  if (salud <= 40) {
    cara.textContent = "😵";
    estado.textContent = "Estado: Salud baja";
    return;
  }

  if (energia <= 40) {
    cara.textContent = "🥱";
    estado.textContent = "Estado: Cansado";
    return;
  }

  if (hidratacion <= 30) {
    cara.textContent = "🥵";
    estado.textContent = "Estado: Deshidratado";
    return;
  }

  if (hidratacion >= 80 && salud >= 70 && energia >= 60) {
    cara.textContent = "😄";
    estado.textContent = "Estado: Saludable y con energía";
    return;
  }

  cara.textContent = "🙂";
  estado.textContent = "Estado: Normal";
}

actualizarBarras();
actualizarAvatar();