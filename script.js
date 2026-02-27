const imagens = document.querySelectorAll("img");

imagens.forEach(img => {
    const original = img.src;     // imagem normal
    const gif = img.dataset.gif;  // pega o valor do data-gif

    if (gif) {
        img.addEventListener("mouseenter", () => {
            img.src = gif; // troca para o gif
        });

        img.addEventListener("mouseleave", () => {
            img.src = original; // volta para a imagem original
        });
    }
});

function mudarCor(){
    document.body.style.backgroundColor = "#000000"
    document.body.color = "black";
    //alert("Modo Neon Ativado")
}