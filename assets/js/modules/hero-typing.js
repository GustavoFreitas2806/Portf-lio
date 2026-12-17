// ==========================================================
// 4.1 INICIAL: TEXTO DIGITADO ("Sou ...") EM PT E EN
// ==========================================================
(function () {
    const el = document.querySelector('.hero-typed');
    if (!el) return;

    const words = {
        pt: ['Analista de Testes Automatizados (QA)', 'Desenvolvedor', 'Entusiasta por Tecnologia', 'Estudante de ADS'],
        en: ['an Automated Test Analyst (QA)', 'a Developer', 'a Tech Enthusiast', 'a Systems Analysis Student']
    };
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let lang = 'pt';
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer;

    function tick() {
        const list = words[lang];
        const word = list[wordIndex % list.length];

        // Sem animação: troca a palavra inteira a cada 3 segundos
        if (reduceMotion.matches) {
            el.textContent = word;
            wordIndex++;
            timer = setTimeout(tick, 3000);
            return;
        }

        charIndex += deleting ? -1 : 1;
        el.textContent = word.slice(0, charIndex);

        let delay = deleting ? 35 : 80;
        if (!deleting && charIndex === word.length) {
            deleting = true;
            delay = 1800;           // pausa com a palavra completa
        } else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex++;
            delay = 350;            // pausa antes da próxima palavra
        }
        timer = setTimeout(tick, delay);
    }

    document.addEventListener('languagechanged', (e) => {
        lang = e.detail === 'en' ? 'en' : 'pt';
        clearTimeout(timer);
        wordIndex = 0;
        charIndex = 0;
        deleting = false;
        tick();
    });

    // Começa apagando a palavra inicial que já vem no HTML
    charIndex = el.textContent.length;
    deleting = !reduceMotion.matches;
    timer = setTimeout(tick, reduceMotion.matches ? 3000 : 1800);
})();


