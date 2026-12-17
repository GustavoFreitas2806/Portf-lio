// ==========================================================
// 4.0 MENU: ESTADO "ROLADO" + BARRA DE PROGRESSO DA ROLAGEM
// ==========================================================
(function () {
    const header = document.querySelector('header');
    if (!header) return;

    let ticking = false;

    function update() {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        header.style.setProperty('--scroll-progress', progress.toFixed(4));
        header.classList.toggle('scrolled', window.scrollY > 20);
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
})();


