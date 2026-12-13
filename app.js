// ======================
// AGX Gym V5
// ======================

let pesoActual = 25;
let repsActual = 10;

let ejercicioActual = "";
let series = [];

const dias = {

    empuje:[
        "Press Inclinado Mancuernas",
        "Press Plano Mancuernas",
        "Pec Deck",
        "Press Militar",
        "Elevaciones Laterales",
        "Tríceps Polea"
    ],

    pierna:[
        "Prensa",
        "Gemelos",
        "Extensión Cuádriceps",
        "Curl Femoral",
        "Peso Muerto Rumano"
    ],

    espalda:[
        "Jalón",
        "Remo Máquina",
        "Face Pull",
        "Curl Bíceps",
        "Curl Martillo",
        "Pull Over"
    ],

    superseries:[
        "Press Inclinado",
        "Jalón",
        "Cruces Polea",
        "Remo Mancuernas",
        "Tríceps Cuerda",
        "Curl Polea"
    ]

};

const objetivos = {

    "Press Inclinado Mancuernas":{
        peso:25,
        reps:10,
        objetivo:[
            "25 x 10",
            "25 x 10",
            "25 x 10"
        ]
    },

    "Press Plano Mancuernas":{
        peso:25,
        reps:10,
        objetivo:[
            "25 x 10",
            "25 x 10",
            "25 x 10"
        ]
    },

    "Pec Deck":{
        peso:0,
        reps:12,
        objetivo:[
            "3 x 12"
        ]
    },

    "Press Militar":{
        peso:17.5,
        reps:10,
        objetivo:[
            "17.5 x 10",
            "17.5 x 10",
            "17.5 x 10"
        ]
    },

    "Elevaciones Laterales":{
        peso:10,
        reps:12,
        objetivo:[
            "10 x 12",
            "10 x 12",
            "10 x 12"
        ]
    },

    "Tríceps Polea":{
        peso:17.5,
        reps:12,
        objetivo:[
            "17.5 x 12",
            "17.5 x 12",
            "17.5 x 12"
        ]
    },

    "Prensa":{
        peso:130,
        reps:12,
        objetivo:[
            "130 x 12",
            "130 x 12",
            "130 x 12",
            "130 x 12"
        ]
    },

    "Gemelos":{
        peso:130,
        reps:15,
        objetivo:[
            "130 x 15",
            "130 x 15",
            "130 x 15"
        ]
    },

    "Extensión Cuádriceps":{
        peso:50,
        reps:12,
        objetivo:[
            "50 x 12",
            "50 x 12",
            "50 x 12"
        ]
    },

    "Curl Femoral":{
        peso:40,
        reps:12,
        objetivo:[
            "40 x 12",
            "40 x 12",
            "40 x 12"
        ]
    },

    "Peso Muerto Rumano":{
        peso:60,
        reps:10,
        objetivo:[
            "60 x 10",
            "60 x 10",
            "60 x 10"
        ]
    },

    "Jalón":{
        peso:50,
        reps:10,
        objetivo:[
            "50 x 10",
            "50 x 10",
            "50 x 10",
            "50 x 10"
        ]
    },

    "Remo Máquina":{
        peso:50,
        reps:12,
        objetivo:[
            "50 x 12",
            "50 x 12",
            "50 x 12"
        ]
    },

    "Face Pull":{
        peso:17.5,
        reps:15,
        objetivo:[
            "17.5 x 15",
            "17.5 x 15",
            "17.5 x 15"
        ]
    },

    "Curl Bíceps":{
        peso:10,
        reps:12,
        objetivo:[
            "10 x 12",
            "10 x 12",
            "10 x 12"
        ]
    },

    "Curl Martillo":{
        peso:10,
        reps:12,
        objetivo:[
            "10 x 12",
            "10 x 12",
            "10 x 12"
        ]
    },

    "Pull Over":{
        peso:20,
        reps:12,
        objetivo:[
            "20 x 12",
            "20 x 12",
            "20 x 12"
        ]
    },

    "Press Inclinado":{
        peso:22.5,
        reps:10,
        objetivo:[
            "22.5 x 10",
            "22.5 x 10",
            "22.5 x 10"
        ]
    },

    "Cruces Polea":{
        peso:15,
        reps:12,
        objetivo:[
            "15 x 12",
            "15 x 12",
            "15 x 12"
        ]
    },

    "Remo Mancuernas":{
        peso:16,
        reps:12,
        objetivo:[
            "16 x 12",
            "16 x 12",
            "16 x 12"
        ]
    },

    "Tríceps Cuerda":{
        peso:20,
        reps:12,
        objetivo:[
            "20 x 12",
            "20 x 12",
            "20 x 12"
        ]
    },

    "Curl Polea":{
        peso:20,
        reps:12,
        objetivo:[
            "20 x 12",
            "20 x 12",
            "20 x 12"
        ]
    }

};

// ======================
// NAVEGACIÓN
// ======================

function mostrarEntreno(){

    const dia =
    document.getElementById("diaSelect").value;

    document.getElementById("tituloDia")
    .innerText =
    dia.toUpperCase();

    construirListaEjercicios(dia);

    document.getElementById("homeScreen")
    .style.display = "none";

    document.getElementById("workoutScreen")
    .style.display = "block";

}

function volverInicio(){

    document.getElementById("workoutScreen")
    .style.display = "none";

    document.getElementById("homeScreen")
    .style.display = "block";

}

function volverEntreno(){

    document.getElementById("exerciseScreen")
    .style.display = "none";

    document.getElementById("workoutScreen")
    .style.display = "block";

}

// ======================
// LISTA DE EJERCICIOS
// ======================

function construirListaEjercicios(dia){

    const contenedor =
    document.getElementById("exerciseList");

    contenedor.innerHTML = "";

    dias[dia].forEach(ejercicio=>{

        contenedor.innerHTML += `
        <div
        class="exercise-item"
        onclick="abrirEjercicio('${ejercicio}')">

        ⬜ ${ejercicio}

        </div>
        `;

    });

}

// ======================
// EJERCICIO
// ======================

function abrirEjercicio(nombre){

    ejercicioActual = nombre;

    series = [];

    document.getElementById("workoutScreen")
    .style.display = "none";

    document.getElementById("exerciseScreen")
    .style.display = "block";

    rellenarSelector();

    document.getElementById("ejercicioSelect")
    .value = nombre;

    cargarEjercicio(nombre);

}

function rellenarSelector(){

    const selector =
    document.getElementById("ejercicioSelect");

    selector.innerHTML = "";

    Object.keys(objetivos)
    .forEach(ejercicio=>{

        selector.innerHTML += `
        <option value="${ejercicio}">
        ${ejercicio}
        </option>
        `;

    });

}

function cambiarEjercicio(){

    const ejercicio =
    document.getElementById("ejercicioSelect")
    .value;

    cargarEjercicio(ejercicio);

}

function cargarEjercicio(nombre){

    ejercicioActual = nombre;

    series = [];

    const datos = objetivos[nombre];

    pesoActual = datos.peso;
    repsActual = datos.reps;

    document.getElementById("pesoActual")
    .innerText =
    pesoActual.toFixed(1) + " kg";

    document.getElementById("repsActual")
    .innerText =
    repsActual;

    document.getElementById("objetivoEjercicio")
    .innerHTML =
    datos.objetivo.join("<br>");

    pintarSeries();

}

// ======================
// PESO Y REPS
// ======================

function cambiarPeso(valor){

    pesoActual += valor;

    if(pesoActual < 0){
        pesoActual = 0;
    }

    document.getElementById("pesoActual")
    .innerText =
    pesoActual.toFixed(1) + " kg";

}

function cambiarReps(valor){

    repsActual += valor;

    if(repsActual < 1){
        repsActual = 1;
    }

    document.getElementById("repsActual")
    .innerText =
    repsActual;

}

// ======================
// SERIES
// ======================

function guardarSerie(){

    series.push({
        peso:pesoActual.toFixed(1),
        reps:repsActual
    });

    pintarSeries();

}

function borrarSerie(indice){

    series.splice(indice,1);

    pintarSeries();

}

function pintarSeries(){

    const contenedor =
    document.getElementById("seriesRealizadas");

    if(series.length === 0){

        contenedor.innerHTML =
        "No hay series todavía";

        return;

    }

    let html = "";

    series.forEach((serie,index)=>{

        html += `
        <div class="serie-item">

            <span>
            ✅ ${serie.peso} x ${serie.reps}
            </span>

            <button
            class="delete-btn"
            onclick="borrarSerie(${index})">

            ❌

            </button>

        </div>
        `;

    });

    contenedor.innerHTML = html;

}

// ======================
// INICIO
// ======================

document.addEventListener("DOMContentLoaded",()=>{

    document.getElementById("pesoActual")
    .innerText =
    pesoActual.toFixed(1) + " kg";

});