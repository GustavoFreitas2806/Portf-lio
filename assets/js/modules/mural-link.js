// ==========================================================
// TRAJETÓRIA → MURAL → DESTAQUE: linha animada entre as seções
// Entrada: nasce abaixo do conteúdo da Trajetória, passa por "Ver minhas
// certificações" e acende a etiqueta do Mural.
// Depois, o cabo nasce num ponto centralizado abaixo do mural, passa por
// "Da teoria à prática" e desce pela lateral até a porta da galeria do
// projeto em destaque. Tudo se preenche conforme a rolagem; quando o
// cabo chega na galeria ela "liga" (classe .is-plugged no contêiner).
// ==========================================================
(function () {
    const wrap = document.querySelector('.mural-feat');
    if (!wrap) return;

    const svg = wrap.querySelector('.ml-svg');
    const grad = svg && svg.querySelector('#mlGrad');
    const startBase = svg && svg.querySelector('#mlStartBase');
    const startCable = svg && svg.querySelector('#mlStart');
    const trunkBase = svg && svg.querySelector('#mlTrunkBase');
    const trunk = svg && svg.querySelector('#mlTrunk');
    const spark = svg && svg.querySelector('.ml-spark');
    const start = svg && svg.querySelector('.ml-main-start');
    const startRing = svg && svg.querySelector('.ml-main-ring');
    // Trecho de entrada: do fim da Trajetória até a etiqueta do Mural
    const entryA = svg && svg.querySelector('#mlEntryA');
    const entryBaseA = svg && svg.querySelector('#mlEntryBaseA');
    const entryB = svg && svg.querySelector('#mlEntryB');
    const entryBaseB = svg && svg.querySelector('#mlEntryBaseB');
    const entryStart = svg && svg.querySelector('.ml-entry-start');
    const entryRing = svg && svg.querySelector('.ml-entry-ring');
    const traj = document.querySelector('#trajetoria');
    const tmNode = wrap.querySelector('.tm-node');
    const muralTarget = wrap.querySelector('#certificacoes .traj-eyebrow');
    const hasEntry = !!(entryA && entryB && entryStart && traj && tmNode && muralTarget);
    const grid = wrap.querySelector('.cert-grid');
    const hint = wrap.querySelector('.mural-hint');
    const node = wrap.querySelector('.ml-node');
    const featGrid = wrap.querySelector('#destaque .feat-grid');
    const featHeader = wrap.querySelector('#destaque .traj-header');
    const port = wrap.querySelector('.feat-port');
    if (!svg || !trunk || !startCable || !start || !grid || !node || !featGrid || !featHeader || !port) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Cada cabo: { glow, len, y0, y1 } (y em coordenadas da página)
    let first = null;
    let main = null;
    let inA = null;
    let inB = null;
    let tmNodeY = 0;
    let nodeY = 0;
    let ticking = false;

    // Posição de layout relativa ao contêiner (ignora transformações/animações)
    function pos(el) {
        let x = 0, y = 0, e = el;
        while (e && e !== wrap) {
            x += e.offsetLeft;
            y += e.offsetTop;
            e = e.offsetParent;
        }
        return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    }

    // Posição de layout de um elemento fora do contêiner (ex.: a Trajetória),
    // relativa a ele. Pode ser negativa: o SVG desenha para cima (overflow visível).
    function pageXY(el) {
        let x = 0, y = 0, e = el;
        while (e) {
            x += e.offsetLeft;
            y += e.offsetTop;
            e = e.offsetParent;
        }
        return { x, y };
    }
    function outside(el) {
        const a = pageXY(el), b = pageXY(wrap);
        return { x: a.x - b.x, y: a.y - b.y, w: el.offsetWidth, h: el.offsetHeight };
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

    function draw(base, glow, pts, radius, y0, y1) {
        const d = roundedPath(pts, radius);
        base.setAttribute('d', d);
        glow.setAttribute('d', d);
        const len = glow.getTotalLength();
        glow.style.strokeDasharray = `${len}`;
        return { glow, len, y0, y1 };
    }

    function build() {
        const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
        const g = pos(grid);
        const n = pos(node);
        const fg = pos(featGrid);
        const fh = pos(featHeader);
        const pt = pos(port);
        const pillX = n.x + n.w / 2;
        const carousel = getComputedStyle(grid).display === 'flex';

        // --- Início: ponto centralizado logo abaixo do mural
        //     (no celular, abaixo da dica "Arraste para o lado")
        const from = carousel && hint && hint.offsetParent ? pos(hint) : g;
        const startY = from.y + from.h + 26;
        [start, startRing].forEach((c) => {
            if (!c) return;
            c.setAttribute('cx', pillX);
            c.setAttribute('cy', startY);
        });
        first = draw(startBase, startCable, [[pillX, startY], [pillX, n.y]], 16,
            wrapTop + startY, wrapTop + n.y);

        // --- Cabo principal: do ponto até a porta da galeria, pela lateral esquerda
        const laneX = Math.max(8, fg.x - 34);
        const turnY = fh.y - 30;
        const portY = pt.y + pt.h / 2;
        main = draw(trunkBase, trunk,
            [[pillX, n.y + n.h], [pillX, turnY], [laneX, turnY], [laneX, portY], [pt.x + 2, portY]], 20,
            wrapTop + n.y + n.h, wrapTop + portY);

        nodeY = wrapTop + n.y + n.h / 2;

        // --- Entrada: nasce logo abaixo do conteúdo da Trajetória, passa por
        //     "Ver minhas certificações" e termina na etiqueta do Mural
        let gradTop = startY;
        if (hasEntry) {
            const tr = outside(traj);
            const tn = pos(tmNode);
            const mt = pos(muralTarget);
            const ex = tn.x + tn.w / 2;
            const contentEnd = tr.y + tr.h - parseFloat(getComputedStyle(traj).paddingBottom);
            const ey = Math.min(contentEnd + 30, tn.y - 40);
            [entryStart, entryRing].forEach((ci) => {
                if (!ci) return;
                ci.setAttribute('cx', ex);
                ci.setAttribute('cy', ey);
            });
            inA = draw(entryBaseA, entryA, [[ex, ey], [ex, tn.y]], 16, wrapTop + ey, wrapTop + tn.y);
            inB = draw(entryBaseB, entryB, [[ex, tn.y + tn.h], [ex, mt.y]], 16, wrapTop + tn.y + tn.h, wrapTop + mt.y);
            tmNodeY = wrapTop + tn.y + tn.h / 2;
            gradTop = ey;
        }

        svg.setAttribute('width', wrap.offsetWidth);
        svg.setAttribute('height', wrap.offsetHeight);
        grad.setAttribute('y1', gradTop);
        grad.setAttribute('y2', portY);

        update();
    }

    function progressOf(cable, tip) {
        if (reduceMotion.matches) return 1;
        return Math.min(1, Math.max(0, (tip - cable.y0) / (cable.y1 - cable.y0)));
    }

    function update() {
        ticking = false;
        if (!main) return;

        // A "ponta" do cabo acompanha 62% da altura da tela
        const tip = window.scrollY + window.innerHeight * 0.62;
        let sparkPoint = null;

        // Entrada (Trajetória → Mural)
        if (inA && inB) {
            [[inA, entryA], [inB, entryB]].forEach(([cable, el]) => {
                const p = progressOf(cable, tip);
                el.style.strokeDashoffset = `${cable.len * (1 - p)}`;
                if (p > 0 && p < 1 && !sparkPoint) sparkPoint = el.getPointAtLength(cable.len * p);
            });
            const entryOn = reduceMotion.matches || tip >= inA.y0;
            entryStart.classList.toggle('is-on', entryOn);
            if (entryRing) entryRing.classList.toggle('is-on', entryOn);
            tmNode.classList.toggle('is-lit', reduceMotion.matches || tip >= tmNodeY);
            muralTarget.classList.toggle('is-lit', progressOf(inB, tip) >= 1);
        }

        const fp = progressOf(first, tip);
        startCable.style.strokeDashoffset = `${first.len * (1 - fp)}`;
        if (fp > 0 && fp < 1) sparkPoint = startCable.getPointAtLength(first.len * fp);

        const startOn = reduceMotion.matches || tip >= first.y0;
        start.classList.toggle('is-on', startOn);
        if (startRing) startRing.classList.toggle('is-on', startOn);

        const tp = progressOf(main, tip);
        trunk.style.strokeDashoffset = `${main.len * (1 - tp)}`;
        if (tp > 0 && tp < 1) sparkPoint = trunk.getPointAtLength(main.len * tp);

        if (sparkPoint && !reduceMotion.matches) {
            spark.setAttribute('cx', sparkPoint.x);
            spark.setAttribute('cy', sparkPoint.y);
            spark.style.opacity = '1';
        } else {
            spark.style.opacity = '0';
        }

        node.classList.toggle('is-lit', reduceMotion.matches || tip >= nodeY);
        wrap.classList.toggle('is-plugged', tp >= 1);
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

    // Recalcula se a altura mudar (troca de idioma, carrossel do celular etc.)
    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => requestAnimationFrame(build));
        ro.observe(wrap);
        ro.observe(grid);
        if (traj) ro.observe(traj); // "Ver mais" da Trajetória no celular muda a altura
    }

    build();

    // Permite recalcular pelo console: muralLink.build() / muralLink.update()
    window.muralLink = { build, update };
})();
