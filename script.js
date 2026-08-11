// ================================
// BOTONES Y ELEMENTOS
// ================================

const boton = document.querySelector("button");
const mensaje = document.getElementById("mensaje");
const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btnMusica");

const sobre = document.querySelector(".sobre");
const tapa = document.querySelector(".tapa");
const carta = document.querySelector(".carta");

let sorpresaAbierta = false;


// ================================
// ABRIR SORPRESA
// ================================

function mostrarSorpresa(){

    if(sorpresaAbierta) return;

    sorpresaAbierta = true;

    mensaje.innerHTML =
    "Gracias por ser mi amiguita racista :) JAJAJA";

    // Abrir la tapa
    tapa.style.transform = "rotateX(180deg)";

    // Sacar la carta
    carta.style.bottom = "35px";

    // Reproducir música
    musica.play();

    btnMusica.innerHTML = "⏸ Pausar música";

}



// ================================
// BOTÓN DE MÚSICA
// ================================

btnMusica.addEventListener("click",function(){

    if(musica.paused){

        musica.play();

        btnMusica.innerHTML = "⏸ Pausar música";

    }else{

        musica.pause();

        btnMusica.innerHTML = "▶ Reproducir música";

    }

});


// ================================
// GIRASOLES FLOTANTES
// ================================

function crearFlor(){

    const contenedor = document.getElementById("flores");

    const flor = document.createElement("div");

    flor.innerHTML = "🌻";
flor.classList.add("flor-flotante");
    flor.style.position = "absolute";

    flor.style.left = Math.random()*100 + "%";

    flor.style.bottom = "-50px";

    flor.style.fontSize =
    (20 + Math.random()*20) + "px";

    flor.style.animation =
    "subirFlor 7s linear forwards";

    contenedor.appendChild(flor);

    setTimeout(function(){

        flor.remove();

    },7000);}

// Empiezan cuando se abre la sorpresa

function iniciarFlores()
   {setInterval(crearFlor,500);}