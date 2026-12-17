// ==========================================================
// MURAL → QA LAB: cabo de dados entre as duas seções
// O cabo nasce num ponto centralizado abaixo do mural, passa por
// "Da teoria à prática" e desce pela lateral até a porta do monitor.
// Tudo se preenche conforme a rolagem; quando o cabo
// chega ao monitor ele "pluga" e dispara o evento "labpower", que liga
// o computador do QA Lab (ver qa-lab.js).
// ==========================================================
(function () {
    const wrap = document.querySelector('.mural-lab');
    if (!wrap) return;

    const NS = 'http://www.w3.org/2000/svg';
    const svg = wrap.querySelector('.ml-svg');
    const grad = svg && svg.querySelector('#mlGrad');
    const branchGroup = svg && svg.querySelector('.ml-branches');
    const trunkBase = svg && svg.querySelector('.ml-base');
    const trunk = svg && svg.querySelector('.ml-trunk');
    const spark = svg && svg.querySelector('.ml-spark');
    const grid = wrap.querySelector('.cert-grid');
    const hint = wrap.querySelector('.mural-hint');
    const node = wrap.querySelector('.ml-node');
    const labGrid = wrap.querySelector('#qa-lab .lab-grid');
    const labHeader = wrap.querySelector('#qa-lab .traj-header');
    const port = wrap.querySelector('.pc-port');
    const stage = wrap.querySelector('#qa-lab .lab-stage');
    const pc = stage && stage.querySelector('.pc');
    const start = svg && svg.querySelector('.ml-start');
    const startRing = svg && svg.querySelector('.ml-start-ring');
    if (!svg || !trunk || !start || !grid || !node || !labGrid || !labHeader || !port || !stage) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Cada cabo: { glow, len, y0, y1, card? } (y em coordenadas da página)
    let cables = [];
    let trunkCable = null;
    let trunkHead = null;
    let nodeY = 0;
    let plugged = false;
    let ticking = false;

    // Posição de layout relativa ao .mural-lab (ignora transformações/animações)
    function pos(el) {
        let x = 0, y = 0, e = el;
        while (e && e !== wrap) {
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

    function makePath(cls) {
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('class', cls);
        return p;
    }

    // Posição da porta como ela aparece na tela (já com a inclinação 3D do
    // monitor), convertida para as coordenadas do .mural-lab. A medida é feita
    // em relação ao .lab-stage (que não gira), para não sofrer com os efeitos
    // de rolagem aplicados às seções.
    function portPoint() {
        const st = pos(stage);
        const sr = stage.getBoundingClientRect();
        const pr = port.getBoundingClientRect();
        const scale = sr.width / (stage.offsetWidth || sr.width) || 1;
        return [
            st.x + (pr.left - sr.left) / scale + 2,
            st.y + (pr.top + pr.height / 2 - sr.top) / scale,
        ];
    }

    // Desenha (ou redesenha) o cabo principal até a posição atual da porta
    function drawTrunk() {
        if (!trunkHead) return;
        const { pillX, y0, turnY, laneX } = trunkHead;
        const [px, py] = portPoint();
        const td = roundedPath([[pillX, y0], [pillX, turnY], [laneX, turnY], [laneX, py], [px, py]], 20);
        trunkBase.setAttribute('d', td);
        trunk.setAttribute('d', td);
        trunkCable.len = trunk.getTotalLength();
        trunk.style.strokeDasharray = `${trunkCable.len}`;
    }

    // Enquanto o monitor se inclina (mouse + transição de 0.7s), o fim do
    // cabo acompanha a porta quadro a quadro
    let followUntil = 0;
    let following = false;
    function followLoop() {
        drawTrunk();
        update();
        if (performance.now() < followUntil) requestAnimationFrame(followLoop);
        else following = false;
    }
    function follow() {
        followUntil = performance.now() + 900;
        if (!following) {
            following = true;
            requestAnimationFrame(followLoop);
        }
    }

    function build() {
        const wrapTop = wrap.getBoundingClientRect().top + window.scrollY;
        const g = pos(grid);
        const n = pos(node);
        const lg = pos(labGrid);
        const lh = pos(labHeader);
        const pt = pos(port);
        const pillX = n.x + n.w / 2;
        const carousel = getComputedStyle(grid).display === 'flex';

        branchGroup.innerHTML = '';
        cables = [];

        // --- Início do cabo: ponto centralizado logo abaixo do mural
        //     (no celular, abaixo da dica "Arraste para o lado")
        const from = carousel && hint && hint.offsetParent ? pos(hint) : g;
        const startY = from.y + from.h + 26;
        [start, startRing].forEach((c) => {
            if (!c) return;
            c.setAttribute('cx', pillX);
            c.setAttribute('cy', startY);
        });
        const branches = [{ pts: [[pillX, startY], [pillX, n.y]], card: null }];

        branches.forEach(({ pts, card }) => {
            const d = roundedPath(pts, 16);
            const base = makePath('ml-base');
            const glow = makePath('ml-glow');
            base.setAttribute('d', d);
            glow.setAttribute('d', d);
            branchGroup.append(base, glow);
            const len = glow.getTotalLength();
            glow.style.strokeDasharray = `${len}`;
            cables.push({ glow, len, y0: wrapTop + pts[0][1], y1: wrapTop + n.y, card });
        });

        // --- Cabo principal: do ponto até a porta do monitor, pela lateral esquerda
        const laneX = Math.max(8, lg.x - 34);
        const turnY = lh.y - 30;
        const portY = pt.y + pt.h / 2;
        trunkHead = { pillX, y0: n.y + n.h, turnY, laneX };
        trunkCable = { glow: trunk, len: 0, y0: wrapTop + n.y + n.h, y1: wrapTop + portY };
        drawTrunk();

        nodeY = wrapTop + n.y + n.h / 2;

        svg.setAttribute('width', wrap.offsetWidth);
        svg.setAttribute('height', wrap.offsetHeight);
        grad.setAttribute('y1', startY);
        grad.setAttribute('y2', portY);

        update();
    }

    function progressOf(cable, tip) {
        if (reduceMotion.matches) return 1;
        return Math.min(1, Math.max(0, (tip - cable.y0) / (cable.y1 - cable.y0)));
    }

    function update() {
        ticking = false;
        if (!trunkCable) return;

        // A "ponta" do cabo acompanha 62% da altura da tela
        const tip = window.scrollY + window.innerHeight * 0.62;
        let sparkPoint = null;

        cables.forEach((c) => {
            const p = progressOf(c, tip);
            c.glow.style.strokeDashoffset = `${c.len * (1 - p)}`;
            if (p > 0 && p < 1 && !sparkPoint) sparkPoint = c.glow.getPointAtLength(c.len * p);
        });
        const startOn = reduceMotion.matches || tip >= cables[0].y0;
        start.classList.toggle('is-on', startOn);
        if (startRing) startRing.classList.toggle('is-on', startOn);

        const tp = progressOf(trunkCable, tip);
        trunk.style.strokeDashoffset = `${trunkCable.len * (1 - tp)}`;
        if (tp > 0 && tp < 1) sparkPoint = trunk.getPointAtLength(trunkCable.len * tp);

        if (sparkPoint && !reduceMotion.matches) {
            spark.setAttribute('cx', sparkPoint.x);
            spark.setAttribute('cy', sparkPoint.y);
            spark.style.opacity = '1';
        } else {
            spark.style.opacity = '0';
        }

        node.classList.toggle('is-lit', reduceMotion.matches || tip >= nodeY);

        const isPlugged = tp >= 1;
        wrap.classList.toggle('is-plugged', isPlugged);

        // Conectou pela primeira vez: liga o computador
        if (isPlugged && !plugged) {
            plugged = true;
            document.dispatchEvent(new CustomEvent('labpower'));
        }
    }

    function requestUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(update);
        }
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });

    // O monitor inclina com o mouse: o cabo acompanha
    stage.addEventListener('pointermove', follow, { passive: true });
    stage.addEventListener('pointerleave', follow);
    if (pc) pc.addEventListener('transitionrun', follow);
    window.addEventListener('resize', build);
    window.addEventListener('load', build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);

    // Recalcula se a altura mudar (troca de idioma, carrossel do celular etc.)
    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(() => requestAnimationFrame(build));
        ro.observe(wrap);
        ro.observe(grid);
    }

    build();

    // Permite recalcular pelo console: muralLink.build() / muralLink.update()
    window.muralLink = { build, update, follow };
})();
