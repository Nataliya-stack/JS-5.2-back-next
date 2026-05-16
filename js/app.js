 // 1. Массив данных
const mensajes = [
  { title: "Si tú sabes lo que vales, ve y consigue lo que mereces.", author: "Rocky Balboa."}, //0
  { title: "Por muy alta que sea una montaña, siempre hay un camino hacia la cima.", author: "Anónimo"}, //1
  { title: "El triunfo verdadero del hombre surge de las cenizas del error.", author: "Pablo Neruda."},  //2
  { title: "Lo único imposible es aquello que no intentas.", author: "Anónimo."},  //3
  { title: "El 80% del éxito se basa simplemente en insistir.", author: "Woody Allen."}, //4
  { title: "Nunca pares, nunca te conformes, hasta que lo bueno sea mejor y lo mejor excelente.", author: "Anónimo."}, //5
  { title: "Cuanto más hacemos, más podemos hacer.", author: "William Hazlitt."}, //6
  { title: "Da siempre lo mejor que tienes. Lo que plantes ahora, lo cosecharás más tarde.", author: "Og Mandino."}, //7
  { title: "La tragedia no es no alcanzar tus objetivos, la tragedia es no tener objetivos que alcanzar.", author: "Benjamin Mays."}, //8
]
const LASTTEXT = document.getElementById("lastText")

let actualIndex = 0;
let falseIndex = false; 

function actualizar() {  
        const actualCita = mensajes[actualIndex];  
        document.getElementById("mensaje").innerText = actualCita.title; 
        document.getElementById("nameAuthor").innerText = actualCita.author;    
        falseIndex = false;   
}

function vaAdelante() {  
        if (falseIndex) {        
        actualizar();
    } 
        else if (actualIndex < mensajes.length - 1) {       
        actualIndex++;
        actualizar();
    } 
        else {
        document.getElementById("mensaje").innerText = "¡Es el ultimo elemento!";
        document.getElementById("nameAuthor").innerText = "";
        falseIndex = true;
    }
        if(LASTTEXT) LASTTEXT.innerText = "";
}
function vaAtras() {
        if (falseIndex) {        
        actualizar();
    }
        else if (actualIndex > 0) {
        actualIndex--;
        actualizar();
    } 
        else {
        document.getElementById("mensaje").innerText = "¡Es el primer elemento!";
        document.getElementById("nameAuthor").innerText = "";
        falseIndex = true;
    }

        if(LASTTEXT) LASTTEXT.innerText = "";
} 
 actualizar();

