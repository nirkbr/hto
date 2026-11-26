const quartoss = document.getElementById("quartos");
const quarto = document.querySelectorAll("#quartos img");

let idx = 0;

function carrosel() {
    idx++;

    if (idx > quarto.length - 2){
        idx = 0;
    }

    quartoss.style.transform = `translateX(${-idx * 100}%)`;

}

setInterval(carrosel, 1800);

