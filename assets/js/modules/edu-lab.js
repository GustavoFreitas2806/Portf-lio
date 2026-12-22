// ==========================================================
// EDU LAB: a formação contada como uma rota de GPS
// Roteiro: liga o PC → abre "Mapas" → calcula a rota → parte da ETEC
// (São Vicente, 2022) passando pelas matérias do Técnico → parada no
// diploma de Técnico (2023) → entra em Santos e chega na FATEC (2023) →
// percorre os 6 ciclos passando pelas matérias da grade de ADS → chega ao
// destino: diploma de Tecnólogo em ADS (2026).
// As matérias aparecem ao longo da rota (não estão ligadas a um ciclo
// específico): ao passar por cada uma, ela aparece no aviso do topo, no
// card da parada e entra na lista "Matérias no caminho".
// Fica dentro do modal "Saiba mais" de Estudante de ADS: começa sozinho
// quando o modal abre, reinicia ao fechar e pode ser repetido pelo botão.
// Textos em PT/EN no objeto TEXT abaixo. O mapa é ilustrativo (15-edu-lab.css).
// ==========================================================
(function () {
    const lab = document.querySelector('#edu-lab');
    if (!lab) return;

    const $ = (sel) => lab.querySelector(sel);
    const $$ = (sel) => lab.querySelectorAll(sel);

    const screen = $('.pc-screen');
    const pc = $('.pc');
    const stage = $('.lab-stage');
    const cursor = $('.lab-cursor');
    const mapWin = $('.win-map');
    const map = $('.mp-map');
    const route = $('.mp-route');
    const routeBase = $('.mp-route-base');
    const car = $('.mp-car');
    const banner = $('.mp-banner');
    const bannerText = $('.mp-banner-text');
    const stop = $('.mp-stop');
    const stopIcon = $('.mp-stop-icon i');
    const stopTitle = $('.mp-stop-title');
    const stopSub = $('.mp-stop-sub');
    const chips = $('.mp-chips');
    const yearEl = $('.mp-year');
    const cyclesEl = $('.mp-cycles');
    const hoursEl = $('.mp-hours');
    const arrive = $('.mp-arrive');
    const iconMaps = $('.dk-icon[data-app="maps"]');
    const pins = { etec: $('.mp-pin.etec'), tec: $('.mp-pin.tec'), fatec: $('.mp-pin.fatec'), goal: $('.mp-pin.goal') };
    const etecPois = [...$$('.mp-poi.etec')];
    const fatecSeq = [...$$('.mp-seq')];
    const runBtn = $('.lab-run');
    const runBtnText = $('.lab-run-text');
    const status = $('.lab-status');
    const statusText = $('.lab-status-text');
    const progress = $('.lab-progress');
    const steps = $$('.lab-step');
    const TOTAL_STEPS = steps.length;

    // Rota no mapa (viewBox 600 x 380): São Vicente à esquerda; em Santos ela
    // contorna uma quadra até o destino. As paradas são achadas pelo ponto mais próximo.
    const ROUTE = 'M75 215 C120 215 135 150 190 150 L270 150 C320 150 330 205 375 205 ' +
        'C405 205 410 105 450 105 L540 105 C562 105 570 118 570 140 L570 205 ' +
        'C570 228 556 238 532 238 L460 238';
    const ANCHORS = { tec: [270, 150], fatec: [375, 205] };
    const VB_W = 600, VB_H = 380;
    const POI_OFFSET = 22; // distância das matérias até a pista (unidades do mapa)
    const TOTAL_HOURS = 2800;

    const TEXT = {
        pt: {
            off_hint: 'Clique para ligar e ver a rota da minha formação',
            boot: 'Iniciando...',
            icon_maps: 'Mapas', icon_browser: 'Navegador', icon_files: 'Projetos',
            map_title: 'Mapas · Baixada Santista', map_sea: 'Oceano Atlântico',
            pin_tec: 'Técnico',
            side_dest: 'Destino', side_goal: 'Formado em ADS', side_subjects: 'Matérias no caminho',
            stat_year: 'Ano', stat_cycles: 'Ciclos', stat_hours: 'Horas',
            nav_calc: 'Calculando rota...',
            nav_1: 'Partida: São Vicente · 2022',
            nav_2: 'Parada: diploma de Técnico',
            nav_3: 'Entrando em Santos',
            nav_3b: 'Chegou: FATEC Rubens Lara',
            nav_pass: 'Passando por:',
            nav_done: 'Você chegou ao destino',
            stop0_t: 'Pronto para sair', stop0: 'São Vicente/SP',
            stop1_t: 'ETEC Dra. Ruth Cardoso', stop1: 'Técnico em Desenvolvimento de Sistemas · 2022',
            stop2_t: 'Diploma de Técnico', stop2: 'Técnico em Desenvolvimento de Sistemas · 2023',
            stop3_t: 'FATEC Rubens Lara', stop3: 'Análise e Desenvolvimento de Sistemas · 2023',
            stop5_t: 'Formado em ADS', stop5: 'Tecnólogo em Análise e Desenvolvimento de Sistemas · 2026',
            // Matérias (nome + resumo)
            sub_logic_t: 'Lógica de Programação', sub_logic: 'ETEC · algoritmos e raciocínio lógico',
            sub_php_t: 'PHP e C#', sub_php: 'ETEC · primeiros projetos de software',
            sub_mysql_t: 'MySQL', sub_mysql: 'ETEC · modelagem e consultas em banco de dados',
            sub_design_t: 'Design Digital', sub_design: 'ETEC · interfaces e identidade visual',
            sub_eng_t: 'Engenharia de Software', sub_eng: 'FATEC · requisitos, UML, padrões e Scrum/Kanban',
            sub_data_t: 'Estrutura de Dados e POO', sub_data: 'FATEC · algoritmos, listas, pilhas e orientação a objetos',
            sub_hack_t: 'Hackathon CPS & Oracle', sub_hack: 'FATEC · 2º lugar com o projeto TechFour (2023)',
            sub_db_t: 'Banco de Dados e Big Data', sub_db: 'FATEC · SQL avançado, IA e ciência de dados',
            sub_mainframe_t: 'Programação para Mainframe', sub_mainframe: 'FATEC · desenvolvimento em ambiente mainframe',
            sub_infra_t: 'Redes e Segurança', sub_infra: 'FATEC · sistemas operacionais, redes e segurança da informação',
            sub_mgmt_t: 'Gestão de TI', sub_mgmt: 'FATEC · projetos, equipes, governança e empreendedorismo',
            sub_english_t: 'Inglês Técnico', sub_english: 'FATEC · seis ciclos de inglês voltado à tecnologia',
            arrive_title: 'Você chegou ao destino!',
            arrive_sub: '2022 → 2026 · 2 diplomas · 2.800 horas na FATEC',
            dp_etec: 'Técnico em Desenvolvimento de Sistemas',
            dp_fatec: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
            panel_label: 'Rota da formação',
            panel_title: 'Do Técnico ao Tecnólogo',
            k1: 'Partida', s1: 'na ETEC, em São Vicente (2022)',
            k2: 'Parada', s2: 'no diploma de Técnico (2023)',
            k3: 'Chegada', s3: 'à FATEC, em Santos (2023)',
            k4: '6 ciclos', s4: 'e 2.800 horas passando pelas matérias da grade',
            k5: 'Destino', s5: 'diploma de Tecnólogo em ADS (2026)',
            c1: 'Lógica', c2: 'Banco de Dados', c3: 'Eng. de Software', c4: 'Gestão de Projetos',
            status_idle: 'Aguardando', status_running: 'Em rota', status_passed: 'Formado',
            btn_run: 'Iniciar a rota', btn_running: 'Em rota...', btn_rerun: 'Refazer a rota'
        },
        en: {
            off_hint: 'Click to power on and see the route of my education',
            boot: 'Starting...',
            icon_maps: 'Maps', icon_browser: 'Browser', icon_files: 'Projects',
            map_title: 'Maps · Baixada Santista', map_sea: 'Atlantic Ocean',
            pin_tec: 'Technician',
            side_dest: 'Destination', side_goal: 'Systems Analysis graduate', side_subjects: 'Subjects along the way',
            stat_year: 'Year', stat_cycles: 'Cycles', stat_hours: 'Hours',
            nav_calc: 'Calculating route...',
            nav_1: 'Departure: São Vicente · 2022',
            nav_2: 'Stop: Technician diploma',
            nav_3: 'Entering Santos',
            nav_3b: 'Arrived: FATEC Rubens Lara',
            nav_pass: 'Passing by:',
            nav_done: 'You have arrived',
            stop0_t: 'Ready to go', stop0: 'São Vicente/SP',
            stop1_t: 'ETEC Dra. Ruth Cardoso', stop1: 'Systems Development Technician · 2022',
            stop2_t: 'Technician diploma', stop2: 'Systems Development Technician · 2023',
            stop3_t: 'FATEC Rubens Lara', stop3: 'Systems Analysis and Development · 2023',
            stop5_t: 'Systems Analysis graduate', stop5: 'Technologist in Systems Analysis and Development · 2026',
            sub_logic_t: 'Programming Logic', sub_logic: 'ETEC · algorithms and logical reasoning',
            sub_php_t: 'PHP and C#', sub_php: 'ETEC · first software projects',
            sub_mysql_t: 'MySQL', sub_mysql: 'ETEC · database modeling and queries',
            sub_design_t: 'Digital Design', sub_design: 'ETEC · interfaces and visual identity',
            sub_eng_t: 'Software Engineering', sub_eng: 'FATEC · requirements, UML, patterns and Scrum/Kanban',
            sub_data_t: 'Data Structures and OOP', sub_data: 'FATEC · algorithms, lists, stacks and object orientation',
            sub_hack_t: 'Hackathon CPS & Oracle', sub_hack: 'FATEC · 2nd place with the TechFour project (2023)',
            sub_db_t: 'Databases and Big Data', sub_db: 'FATEC · advanced SQL, AI and data science',
            sub_mainframe_t: 'Mainframe Programming', sub_mainframe: 'FATEC · development on mainframe systems',
            sub_infra_t: 'Networks and Security', sub_infra: 'FATEC · operating systems, networks and information security',
            sub_mgmt_t: 'IT Management', sub_mgmt: 'FATEC · projects, teams, governance and entrepreneurship',
            sub_english_t: 'Technical English', sub_english: 'FATEC · six cycles of tech-focused English',
            arrive_title: 'You have arrived!',
            arrive_sub: '2022 → 2026 · 2 diplomas · 2,800 hours at FATEC',
            dp_etec: 'Systems Development Technician',
            dp_fatec: 'Technologist in Systems Analysis and Development',
            panel_label: 'Education route',
            panel_title: 'From Technician to Technologist',
            k1: 'Departure', s1: 'at ETEC, in São Vicente (2022)',
            k2: 'Stop', s2: 'at the Technician diploma (2023)',
            k3: 'Arrival', s3: 'at FATEC, in Santos (2023)',
            k4: '6 cycles', s4: 'and 2,800 hours through the curriculum subjects',
            k5: 'Destination', s5: 'Technologist diploma in Systems Analysis (2026)',
            c1: 'Logic', c2: 'Databases', c3: 'Software Eng.', c4: 'Project Management',
            status_idle: 'Waiting', status_running: 'On route', status_passed: 'Graduated',
            btn_run: 'Start the route', btn_running: 'On route...', btn_rerun: 'Drive it again'
        }
    };

    let lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
    const t = (key) => TEXT[lang][key] ?? TEXT.pt[key] ?? key;

    // Estado do que está na tela (para refazer os textos ao trocar o idioma)
    const view = {
        banner: { key: 'nav_calc', sub: null },
        stop: { key: 'stop0', icon: 'fa-location-dot' },
        year: 2022, cycles: 0, hours: 0
    };

    function renderBanner() {
        const { key, sub } = view.banner;
        bannerText.textContent = sub ? `${t(key)} ${t(`${sub}_t`)}` : t(key);
    }

    function renderStop() {
        const { key, icon } = view.stop;
        stopTitle.textContent = t(`${key}_t`);
        stopSub.textContent = t(key);
        stopIcon.className = `fas ${icon}`;
    }

    function renderStats() {
        yearEl.textContent = view.year;
        cyclesEl.textContent = `${view.cycles}/6`;
        hoursEl.textContent = view.hours.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR');
    }

    // Traduz todo elemento com data-lab e refaz o que depende do estado
    function applyLang() {
        $$('[data-lab]').forEach((el) => { el.textContent = t(el.dataset.lab); });
        renderBanner();
        renderStop();
        renderStats();
    }

    document.addEventListener('languagechanged', (e) => {
        lang = e.detail === 'en' ? 'en' : 'pt';
        applyLang();
    });

    // --------------------------------------------------------
    // Rota: desenho, posições e passagem pelos pontos
    // --------------------------------------------------------
    const CANCEL = Symbol('cancel');
    let runId = 0;
    let routeLen = 0;
    let fTec = 0, fFatec = 0;
    let items = [];       // pontos na ordem da rota: { el, at, kind, key, n }
    let onPass = null;    // chamado quando a seta passa por um ponto
    let current = null;   // matéria com o nome à mostra

    const toPct = (p) => ({ left: `${(p.x / VB_W) * 100}%`, top: `${(p.y / VB_H) * 100}%` });

    // Fração da rota mais próxima de um ponto do mapa
    function nearest([x, y]) {
        let best = 0, dist = Infinity;
        for (let i = 0; i <= 400; i++) {
            const p = route.getPointAtLength((routeLen * i) / 400);
            const d = (p.x - x) ** 2 + (p.y - y) ** 2;
            if (d < dist) { dist = d; best = i / 400; }
        }
        return best;
    }

    function place(el, f, offset = 0) {
        const p = route.getPointAtLength(routeLen * f);
        let x = p.x, y = p.y;
        if (offset) {
            // Afasta da pista para o lado de fora da curva (normal à esquerda do sentido)
            const a = route.getPointAtLength(Math.max(0, routeLen * f - 2));
            const b = route.getPointAtLength(Math.min(routeLen, routeLen * f + 2));
            const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
            x += (dy / len) * offset;
            y += (-dx / len) * offset;
        }
        Object.assign(el.style, toPct({ x, y }));
        // Perto das bordas, o nome da matéria abre para dentro do mapa
        el.classList.toggle('is-edge-right', x > VB_W * 0.72);
        el.classList.toggle('is-edge-left', x < VB_W * 0.22);
    }

    // Feito na primeira execução, com o modal visível (o SVG precisa estar renderizado)
    function buildRoute() {
        route.setAttribute('d', ROUTE);
        routeBase.setAttribute('d', ROUTE);
        routeLen = route.getTotalLength();
        route.style.strokeDasharray = `${routeLen}`;
        fTec = nearest(ANCHORS.tec);
        fFatec = nearest(ANCHORS.fatec);

        place(pins.etec, 0);
        place(pins.tec, fTec);
        place(pins.fatec, fFatec);
        place(pins.goal, 1);

        items = [];
        // Matérias da ETEC espalhadas entre a partida e o Técnico
        etecPois.forEach((el, i) => {
            const at = (fTec * (i + 1)) / (etecPois.length + 1);
            place(el, at, POI_OFFSET);
            items.push({ el, at, kind: 'poi', key: el.dataset.key, school: 'etec' });
        });
        // Ciclos e matérias da FATEC espalhados entre a FATEC e o destino
        let cycle = 0;
        fatecSeq.forEach((el, i) => {
            const at = fFatec + ((1 - fFatec) * (i + 1)) / (fatecSeq.length + 1);
            const isDot = el.classList.contains('mp-dot');
            place(el, at, isDot ? 0 : POI_OFFSET);
            items.push(isDot
                ? { el, at, kind: 'dot', n: ++cycle }
                : { el, at, kind: 'poi', key: el.dataset.key, school: 'fatec' });
        });
    }

    // Avança a rota percorrida até a fração "f", gira a seta e dispara as passagens
    function setRoute(f) {
        if (!routeLen) return;
        route.style.strokeDashoffset = `${routeLen * (1 - f)}`;
        const p = route.getPointAtLength(routeLen * f);
        const q = route.getPointAtLength(Math.min(routeLen, routeLen * f + 2));
        const r = route.getPointAtLength(Math.max(0, routeLen * f - 2));
        const sx = map.clientWidth / VB_W, sy = map.clientHeight / VB_H;
        const angle = Math.atan2((q.y - r.y) * sy, (q.x - r.x) * sx) * 180 / Math.PI;
        Object.assign(car.style, toPct(p));
        car.style.setProperty('--a', `${(angle + 45).toFixed(1)}deg`); // a seta do ícone aponta a -45°
        items.forEach((it) => {
            if (it.passed || f < it.at - 0.0005) return;
            it.passed = true;
            it.el.classList.add('is-on');
            if (onPass) onPass(it);
        });
    }

    function setBanner(key, sub = null) {
        view.banner = { key, sub };
        renderBanner();
        banner.classList.remove('is-flash');
        void banner.offsetWidth;
        banner.classList.add('is-flash');
    }

    function setStop(key, icon) {
        view.stop = { key, icon };
        renderStop();
        stop.classList.remove('is-flash');
        void stop.offsetWidth;
        stop.classList.add('is-flash');
    }

    function addChip(it) {
        const chip = document.createElement('span');
        chip.className = `mp-chip ${it.school}`;
        chip.innerHTML = `<i class="${it.el.querySelector('i').className}"></i> <span data-lab="${it.key}_t">${t(`${it.key}_t`)}</span>`;
        chips.prepend(chip); // a mais recente fica sempre à vista
    }

    function setStep(n, state) {
        const el = steps[n - 1];
        if (!el) return;
        el.classList.toggle('is-active', state === 'active');
        el.classList.toggle('is-pass', state === 'pass');
        const passed = lab.querySelectorAll('.lab-step.is-pass').length;
        progress.style.setProperty('--p', (passed / TOTAL_STEPS).toFixed(2));
    }

    function setStatus(state) {
        status.dataset.status = state;
        statusText.dataset.lab = `status_${state}`;
        statusText.textContent = t(`status_${state}`);
    }

    function setButton(state) {
        const key = { idle: 'btn_run', running: 'btn_running', done: 'btn_rerun' }[state];
        runBtnText.dataset.lab = key;
        runBtnText.textContent = t(key);
        runBtn.disabled = state === 'running';
        runBtn.querySelector('i').className = state === 'done' ? 'fas fa-rotate-right'
            : state === 'running' ? 'fas fa-spinner' : 'fas fa-play';
    }

    function openWindow(win, app) {
        win.classList.add('is-open');
        const tb = app && $(`.tb-app[data-app="${app}"]`);
        if (tb) tb.classList.add('is-open');
    }

    function setScreen(state) {
        screen.dataset.state = state;
        lab.classList.toggle('is-on', state !== 'off');
    }

    // Posição de layout dentro da tela (ignora a inclinação 3D e as animações)
    function posInScreen(el) {
        let x = 0, y = 0, e = el;
        while (e && e !== screen) {
            x += e.offsetLeft;
            y += e.offsetTop;
            e = e.offsetParent;
        }
        return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    }

    function moveCursorTo(el, dx = 0.5, dy = 0.55) {
        const p = posInScreen(el);
        cursor.style.left = `${((p.x + p.w * dx) / screen.clientWidth) * 100}%`;
        cursor.style.top = `${((p.y + p.h * dy) / screen.clientHeight) * 100}%`;
    }

    function reset() {
        setScreen('off');
        mapWin.classList.remove('is-open');
        $$('.tb-app').forEach((a) => a.classList.remove('is-open'));
        iconMaps.classList.remove('is-selected');
        map.classList.remove('is-planned');
        Object.values(pins).forEach((p) => p.classList.remove('is-on'));
        $$('.mp-poi, .mp-dot').forEach((el) => el.classList.remove('is-on', 'is-current'));
        items.forEach((it) => { it.passed = false; });
        onPass = null;
        current = null;
        chips.innerHTML = '';
        car.classList.remove('is-on');
        banner.classList.remove('is-on', 'is-flash');
        if (routeLen) route.style.strokeDashoffset = `${routeLen}`;
        stop.classList.remove('is-flash');
        Object.assign(view, {
            banner: { key: 'nav_calc', sub: null },
            stop: { key: 'stop0', icon: 'fa-location-dot' },
            year: 2022, cycles: 0, hours: 0
        });
        arrive.classList.remove('is-on');
        cursor.classList.remove('is-on', 'is-click');
        cursor.style.left = '55%';
        cursor.style.top = '55%';
        steps.forEach((s) => s.classList.remove('is-active', 'is-pass'));
        progress.style.setProperty('--p', 0);
        applyLang();
        setStatus('idle');
    }

    // --------------------------------------------------------
    // Roteiro da animação
    // --------------------------------------------------------
    async function run() {
        const id = ++runId;
        // Qualquer espera de uma execução antiga é cancelada quando outra começa
        const wait = (ms) => new Promise((resolve, reject) => {
            setTimeout(() => (id === runId ? resolve() : reject(CANCEL)), ms);
        });
        const move = async (el, dx, dy) => { moveCursorTo(el, dx, dy); await wait(650); };
        const click = async () => {
            cursor.classList.add('is-click');
            await wait(160);
            cursor.classList.remove('is-click');
            await wait(80);
        };
        // Dirige de uma fração da rota até outra (passos de 30 ms)
        const drive = async (from, to, ms, smooth = true) => {
            const n = Math.max(1, Math.round(ms / 30));
            for (let i = 1; i <= n; i++) {
                const k = i / n;
                const e = !smooth ? k : k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
                setRoute(from + (to - from) * e);
                await wait(30);
            }
        };

        reset();
        setButton('running');
        setStatus('running');

        // O que acontece ao passar por uma matéria ou por um ciclo
        onPass = (it) => {
            if (it.kind === 'dot') {
                view.cycles = it.n;
                view.hours = Math.round((TOTAL_HOURS * it.n) / 6);
                renderStats();
                if (it.n === 6) setStep(4, 'pass');
                return;
            }
            if (current) current.classList.remove('is-current');
            current = it.el;
            current.classList.add('is-current');
            setBanner('nav_pass', it.key);
            setStop(it.key, it.el.querySelector('i').className.replace('fas ', ''));
            addChip(it);
        };

        try {
            // 1. Liga o computador
            setScreen('boot');
            await wait(1400);
            setScreen('desktop');
            await wait(350);

            // 2. Abre o app de mapas
            cursor.classList.add('is-on');
            await wait(150);
            await move(iconMaps, 0.5, 0.4);
            iconMaps.classList.add('is-selected');
            await click();
            await click();
            openWindow(mapWin, 'maps');
            cursor.classList.remove('is-on');
            await wait(450);

            // 3. Calcula a rota
            if (!routeLen) buildRoute();
            setRoute(0);
            banner.classList.add('is-on');
            await wait(600);
            map.classList.add('is-planned');
            await wait(400);

            // 4. Partida: ETEC, São Vicente (2022)
            setStep(1, 'active');
            pins.etec.classList.add('is-on');
            car.classList.add('is-on');
            setBanner('nav_1');
            setStop('stop1', 'fa-school');
            await wait(800);
            setStep(1, 'pass');

            // 5. Matérias do Técnico até o diploma (2023)
            setStep(2, 'active');
            await drive(0, fTec, 2000, false);
            if (current) current.classList.remove('is-current');
            pins.tec.classList.add('is-on');
            view.year = 2023;
            renderStats();
            setBanner('nav_2');
            setStop('stop2', 'fa-graduation-cap');
            await wait(700);
            setStep(2, 'pass');

            // 6. Chegada: FATEC, Santos (2023)
            setStep(3, 'active');
            setBanner('nav_3');
            await drive(fTec, fFatec, 1000);
            pins.fatec.classList.add('is-on');
            setBanner('nav_3b');
            setStop('stop3', 'fa-university');
            await wait(700);
            setStep(3, 'pass');

            // 7. Os 6 ciclos passando pelas matérias da grade
            setStep(4, 'active');
            await drive(fFatec, 1, 5600, false);
            if (current) current.classList.remove('is-current');

            // 8. Destino: diploma de Tecnólogo em ADS (2026)
            setStep(5, 'active');
            pins.goal.classList.add('is-on');
            view.year = 2026;
            renderStats();
            setBanner('nav_done');
            setStop('stop5', 'fa-flag-checkered');
            await wait(800);

            // 9. Resultado: os dois diplomas
            arrive.classList.add('is-on');
            setStep(5, 'pass');
            setStatus('passed');
            setButton('done');
        } catch (err) {
            if (err !== CANCEL) throw err;
        }
    }

    // --------------------------------------------------------
    // Controles: botão, clique na tela desligada, início automático
    // --------------------------------------------------------
    runBtn.addEventListener('click', run);
    $('.scr-off').addEventListener('click', run);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Liga quando o modal de Estudante abre; ao fechar, a execução é
    // cancelada e tudo volta ao início para rodar de novo na próxima vez.
    const modal = lab.closest('.modal-overlay');
    let autoTimer = 0;

    if (modal) {
        let wasOpen = false;
        new MutationObserver(() => {
            const open = modal.classList.contains('show');
            if (open === wasOpen) return;
            wasOpen = open;
            clearTimeout(autoTimer);
            if (open) {
                // Espera a animação de abertura do modal (0.45s) antes de ligar
                if (!reduceMotion.matches && screen.dataset.state === 'off') autoTimer = setTimeout(run, 700);
            } else {
                runId++; // cancela as esperas da execução em andamento
                reset();
                setButton('idle');
            }
        }).observe(modal, { attributes: true, attributeFilter: ['class'] });
    }

    // Inclinação 3D do computador seguindo o mouse (só com mouse, sem "menos movimento")
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    stage.addEventListener('pointermove', (e) => {
        if (reduceMotion.matches || !finePointer.matches) return;
        const r = stage.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        pc.style.setProperty('--ry', `${(x * 14).toFixed(2)}deg`);
        pc.style.setProperty('--rx', `${(-y * 9).toFixed(2)}deg`);
    });
    stage.addEventListener('pointerleave', () => {
        pc.style.removeProperty('--ry');
        pc.style.removeProperty('--rx');
    });

    // Relógio da barra de tarefas com a hora atual
    const clock = $('.tb-clock');
    const tick = () => {
        const d = new Date();
        clock.textContent = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    };
    tick();
    setInterval(tick, 30000);

    reset();
    setButton('idle');

    // Permite controlar pelo console: eduLab.run() / eduLab.reset()
    window.eduLab = { run, reset };
})();
