// ==========================================================
// 5. JORNADA: LINHA QUE LIGA "SOBRE MIM" À "TRAJETÓRIA"
// Sai do card "Atual" (QA), desce pelo corredor ao lado dos cards,
// passa pelo ponto "Ver minha trajetória" e termina na etiqueta da
// Trajetória. Ela se preenche conforme a rolagem.
// ==========================================================
(function () {
    const journey = document.querySelector('.journey');
    if (!journey) return;

    const svg = journey.querySelector('.jl-svg');
    const grad = svg && svg.querySelector('#jlGrad');
    const base = svg && svg.querySelector('.jl-path-base');
    const glow = svg && svg.querySelector('.jl-path-glow');
    const start = svg && svg.querySelector('.jl-start');
    const spark = svg && svg.querySelector('.jl-spark');
    const startCard = journey.querySelector('#projects .role-card.is-current');
    const rolesGrid = journey.querySelector('#projects .roles-grid');
    const profile = journey.querySelector('#projects .profile-card');
    const node = journey.querySelector('.jl-node');
    const target = journey.querySelector('#trajetoria .traj-eyebrow');
    if (!svg || !glow || !startCard || !rolesGrid || !profile || !node || !target) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    let length = 0;
    let pathTop = 0;     // y (na página) do início da linha
    let pathBottom = 0;  // y (na página) do fim da linha
    let nodeCenter = 0;  // y (relativo ao .journey) do centro do ponto
    let journeyTop = 0;
    let ticking = false;

    // Posição de layout relativa ao .journey (ignora animações de translate)
    function pos(el) {
        let x = 0, y = 0, e = el;
        while (e && e !== journey) {
            x += e.offsetLeft;
            y += e.offsetTop;
            e = e.offsetParent;
        }
        return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    }

    // Caminho com cantos arredondados a partir de pontos (segmentos retos)
    function roundedPath(points, radius) {
        const pts = points.filter((p, i) => i === 0 ||
            Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) > 1);
        let d = `M ${pts[0][0]} ${pts[0][1]}`;
        for (let i = 1; i < pts.length - 1; i++) {
            const [px, py] = pts[i - 1], [cx, cy] = pts[i], [nx, ny] = pts[i + 1];
            const d1 = Math.hypot(cx - px, cy - py);
            const d2 = Math.hypot(nx - cx, ny - cy);
            const r = Math.min(radius, d1 / 2, d2 / 2);
            const ax = cx - (cx - px) / d1 * r, ay = cy - (cy - py) / d1 * r;
            const bx = cx + (nx - cx) / d2 * r, by = cy + (ny - cy) / d2 * r;
            d += ` L ${ax} ${ay} Q ${cx} ${cy} ${bx} ${by}`;
        }
        const last = pts[pts.length - 1];
        return d + ` L ${last[0]} ${last[1]}`;
    }

    function build() {
        const card = pos(startCard);
        const grid = pos(rolesGrid);
        const prof = pos(profile);
        const n = pos(node);
        const t = pos(target);

        // Corredor: entre o perfil e os cards (desktop) ou à esquerda dos cards (celular)
        const sideBySide = prof.x + prof.w < card.x - 8;
        const laneX = sideBySide ? (prof.x + prof.w + card.x) / 2 : Math.max(6, card.x - 14);

        const startX = card.x;
        const startY = card.y + Math.min(56, card.h / 3);
        const centerX = n.x + n.w / 2;
        const turnY = Math.max(grid.y + grid.h + 32, n.y - 48);
        const endY = t.y;

        const d = roundedPath([
            [startX, startY],
            [laneX, startY],
            [laneX, turnY],
            [centerX, turnY],
            [centerX, endY]
        ], 18);

        svg.setAttribute('width', journey.offsetWidth);
        svg.setAttribute('height', journey.offsetHeight);
        base.setAttribute('d', d);
        glow.setAttribute('d', d);
        grad.setAttribute('y1', startY);
        grad.setAttribute('y2', endY);
        start.setAttribute('cx', startX);
        start.setAttribute('cy', startY);

        length = glow.getTotalLength();
        glow.style.strokeDasharray = `${length}`;

        journeyTop = journey.getBoundingClientRect().top + window.scrollY;
        pathTop = journeyTop + startY;
        pathBottom = journeyTop + endY;
        nodeCenter = n.y + n.h / 2;

        update();
    }

    function update() {
        ticking = false;
        if (!length) return;

        let progress = 1;
        if (!reduceMotion.matches) {
            // A "ponta" da linha acompanha 65% da altura da tela
            const tip = window.scrollY + window.innerHeight * 0.65;
            progress = (tip - pathTop) / (pathBottom - pathTop);
            progress = Math.min(1, Math.max(0, progress));
        }

        glow.style.strokeDashoffset = `${length * (1 - progress)}`;

        const point = glow.getPointAtLength(length * progress);
        spark.setAttribute('cx', point.x);
        spark.setAttribute('cy', point.y);
        spark.style.opacity = progress > 0.01 && progress < 0.99 ? '1' : '0';

        node.classList.toggle('is-lit', progress >= 1 || point.y >= nodeCenter - 8);
        target.classList.toggle('is-lit', progress >= 0.99);
    }

    function requestUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', build);
    window.addEventListener('load', build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);

    // Recalcula quando a altura do conteúdo muda (ex.: troca de idioma)
    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => requestAnimationFrame(build));
        ro.observe(journey);
        ro.observe(rolesGrid);
    }

    build();
})();