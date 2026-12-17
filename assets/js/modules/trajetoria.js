// ==========================================================
// 4.2 TRAJETÓRIA: "VER MAIS" NAS DESCRIÇÕES (SÓ NO CELULAR)
// No celular as descrições mostram 3 linhas; o botão expande o texto.
// ==========================================================
(function () {
    const descs = document.querySelectorAll('#trajetoria .xp-card .xp-desc');
    if (!descs.length) return;

    const labels = { pt: ['Ver mais', 'Ver menos'], en: ['Read more', 'Show less'] };
    let lang = 'pt';
    const items = [];

    function setLabel(btn, open) {
        btn.querySelector('span').textContent = labels[lang][open ? 1 : 0];
    }

    descs.forEach((desc) => {
        const card = desc.closest('.xp-card');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'xp-more';
        btn.setAttribute('aria-expanded', 'false');
        btn.innerHTML = '<span></span> <i class="fas fa-chevron-down" aria-hidden="true"></i>';
        desc.insertAdjacentElement('afterend', btn);

        btn.addEventListener('click', () => {
            const open = card.classList.toggle('is-open');
            btn.setAttribute('aria-expanded', String(open));
            setLabel(btn, open);
        });

        items.push({ desc, card, btn });
    });

    // Mostra o botão só quando o texto realmente foi cortado
    function refresh() {
        items.forEach(({ desc, card, btn }) => {
            const open = card.classList.contains('is-open');
            setLabel(btn, open);
            btn.hidden = !open && desc.scrollHeight <= desc.clientHeight + 2;
        });
    }

    let pending = false;
    function requestRefresh() {
        if (!pending) {
            pending = true;
            requestAnimationFrame(() => { pending = false; refresh(); });
        }
    }

    window.addEventListener('resize', requestRefresh);
    window.addEventListener('load', requestRefresh);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(requestRefresh);
    document.addEventListener('languagechanged', (e) => {
        lang = e.detail === 'en' ? 'en' : 'pt';
        requestRefresh();
    });

    refresh();
})();


