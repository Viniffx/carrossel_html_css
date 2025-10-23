const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const carousselContent = document.getElementById("caroussel-content");

const colorClasses = ['bg-tomato', 'bg-aqua', 'imgRosas',];
const listaImagens = ['imgRosas', 'imgLirios', 'imgMargaridas'];   

let currentIndex = 0; // contador para lista de colorClasses

function updateCaroussel() {
    carousselContent.classList.remove(...listaImagens); //... spread sintax, descompõe o array em elementos individuais
    carousselContent.classList.add(listaImagens[currentIndex]);
}

nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= listaImagens.length) {
        currentIndex = 0;
    }

    updateCaroussel();
});

prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = listaImagens.length-1;
    }

    updateCaroussel();
});
updateCaroussel();  