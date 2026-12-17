// ==========================================================
// 4. LIGHTBOX (IMAGEM EM TELA CHEIA - MODAIS/GALERIA)
// ==========================================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const lightboxClose = document.querySelector('.lightbox-close');

// Pega todas as imagens que estão dentro das galerias dos modais
const galleryImages = document.querySelectorAll('.modal-gallery img');

galleryImages.forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src; // Copia a imagem exata que foi clicada
        lightbox.classList.add('active'); // Mostra a tela cheia
    });
});

// Fechar ao clicar no "X"
if(lightboxClose) {
    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
    });
}

// Fechar ao clicar no fundo escuro (fora da imagem) - Excelente UX!
if(lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.classList.remove('active');
        }
    });
}


