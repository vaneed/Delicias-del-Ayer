let datos;


const productos = document.getElementById("contenedor-productos")

async function obtenerDatosSheets(gid){
    const url=`https://docs.google.com/spreadsheets/d/1e1rGkP2SfqaDEjRqPxUTM41hWOkDZggHwVsEBMpwCCg/gviz/tq?tqx=out.json&gid=${gid}`;

    const res= await fetch(url);
    const text= await res.text()

    const jsonString= text.replace("/*O_o*/", "")
    .replace("google.visualization.Query.setResponse(","")
    .slice(0, -2);

    const json= JSON.parse(jsonString);
    
    return json.table.rows.map(row =>{
        const obj={};

        row.c.forEach((cell, i) => {
           obj[json.table.cols[i].label] = cell ? cell.v: null; 
        });
        return obj;
    })

}

async function main() {
    try {
        datos=await obtenerDatosSheets(0);
        console.clear();
        console.log(datos);
        render(datos);
    } catch (err) {
        console.log("EXISTE UN ERROR", err)
    }
}
setInterval(main, 5000)
main();


function render(infor_postres) {
    productos.innerHTML = `
     <style>
           .productos{
                text-align:center;
                display:grid;
                grid-template-columns:
                repeat(auto-fit,minmax(280px,1fr));

                gap:30px;
            }

            .card{

                background:white;

                border-radius:20px;

                overflow:hidden;

                box-shadow:var(--shadow);

                transition:.4s;
            }

            .card:hover{
                transform:translateY(-10px);
            }

            .card img{
                width:100%;
                height:230px;
                object-fit:cover;
            }

            .card-info{
                padding:20px;
            }

            .card-info h3{
                color:var(--brown);
                margin-bottom:10px;
            }

            .card-info p{
                margin-bottom:15px;
            }

            .badge{
                display:inline-block;

                background:var(--gold);

                color:white;

                padding:5px 12px;

                border-radius:20px;

                font-size:.8rem;

                margin-bottom:15px;
            }
        </style>
    `;
    infor_postres.forEach(element => {
        productos.innerHTML += `  
             <div class="card">
                <img src="${element.IMAGEN}" alt="${element.NOMBRE}">
                <h3>${element.NAME}</h3>
                <p>${element.ETIQUETA}</p>
                <p>${element.DESCRIPCION}</p>
                <p>${element.SABOR}</p>
            </div>
        `;
    });
}

/* ==========================
   CARRUSEL
========================== */

const imagenesCarrusel = [

"https://images.unsplash.com/photo-1559622214-f8a9850965bb?w=1600",

"https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1600",

"https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1600",

"https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1600"

];

let indice = 0;

const imagenSlider =
document.getElementById("imagen-slider");

const btnAnterior =
document.getElementById("anterior");

const btnSiguiente =
document.getElementById("siguiente");

function mostrarImagen(){

    imagenSlider.src =
    imagenesCarrusel[indice];

}

mostrarImagen();

btnSiguiente.addEventListener("click", () => {

    indice++;

    if(indice >= imagenesCarrusel.length){

        indice = 0;

    }

    mostrarImagen();

});

btnAnterior.addEventListener("click", () => {

    indice--;

    if(indice < 0){

        indice =
        imagenesCarrusel.length - 1;

    }

    mostrarImagen();

});

setInterval(() => {

    indice++;

    if(indice >= imagenesCarrusel.length){

        indice = 0;

    }

    mostrarImagen();

}, 5000);

/* ==========================
   HORARIO
========================== */

const estado =
document.getElementById("estado");

const horaActual =
new Date().getHours();

if(horaActual >= 8 && horaActual < 18){

    estado.innerHTML =
    "🟢 Estamos Abiertos";

    estado.style.color =
    "#8fff8f";

}else{

    estado.innerHTML =
    "🔴 Estamos Cerrados";

    estado.style.color =
    "#ffb3b3";

}

/* ==========================
   TESTIMONIOS
========================== */

const formulario =
document.getElementById("formulario");

const listaTestimonios =
document.getElementById("lista-testimonios");

let testimonios =
JSON.parse(
localStorage.getItem("testimonios")
) || [];

/* ==========================
   MOSTRAR TESTIMONIOS
========================== */

function renderizarTestimonios(){

    listaTestimonios.innerHTML = "";

    testimonios.forEach(testimonio => {

        const tarjeta =
        document.createElement("div");

        tarjeta.classList.add(
            "testimonio"
        );

        tarjeta.innerHTML = `
            <div class="estrellas">
                ⭐⭐⭐⭐⭐
            </div>

            <h4>
                ${testimonio.nombre}
            </h4>

            <p>
                ${testimonio.opinion}
            </p>
        `;

        listaTestimonios.appendChild(
            tarjeta
        );

    });

}

renderizarTestimonios();

/* ==========================
   GUARDAR TESTIMONIOS
========================== */

formulario.addEventListener(
"submit",
function(event){

    event.preventDefault();

    const nombre =
    document
    .getElementById("nombre")
    .value
    .trim();

    const opinion =
    document
    .getElementById("opinion")
    .value
    .trim();

    if(nombre === "" || opinion === ""){

        return;

    }

    testimonios.unshift({

        nombre,
        opinion

    });

    localStorage.setItem(
        "testimonios",
        JSON.stringify(testimonios)
    );

    renderizarTestimonios();

    formulario.reset();

}
);

/* ==========================
   MENSAJE DE BIENVENIDA
========================== */

window.addEventListener("load", () => {

    console.log(
        "Bienvenido a Delicias del Ayer 🍰"
    );

});