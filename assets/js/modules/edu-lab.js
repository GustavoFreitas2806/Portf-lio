// ==========================================================
// EDU LAB: a formação contada como um repositório git
// Roteiro: liga o PC → abre "formacao.git" → branch etec (Técnico,
// 2022–2023) → merge com diploma → branch fatec (ADS, 2023–2026, Hackathon,
// 6 ciclos) → merge com diploma → janela com os dois diplomas e confete.
// Fica dentro do modal "Saiba mais" de Estudante de ADS: começa sozinho
// quando o modal abre, reinicia ao fechar e pode ser repetido pelo botão.
// Textos em PT/EN no objeto TEXT abaixo.
// Reaproveita o visual do QA Lab (13-qa-lab.css + 15-edu-lab.css).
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
    const term = $('.win-term');
    const graph = $('.win-graph');
    const diploma = $('.win-diploma');
    const logBox = $('.run-log');
    const iconRepo = $('.dk-icon[data-app="repo"]');
    const list = $('.gr-list');
    const rows = $$('.gr-row');
    const cycles = $$('.gr-cycles i');
    const branchEtec = $('.gr-branch.etec');
    const branchFatec = $('.gr-branch.fatec');
    const runBtn = $('.lab-run');
    const runBtnText = $('.lab-run-text');
    const status = $('.lab-status');
    const statusText = $('.lab-status-text');
    const progress = $('.lab-progress');
    const steps = $$('.lab-step');
    const TOTAL_STEPS = steps.length;

    const TEXT = {
        pt: {
            off_hint: 'Clique para ligar e ver a minha formação',
            boot: 'Iniciando...',
            icon_browser: 'Navegador', icon_files: 'Projetos',
            graph_title: 'formacao.git · histórico',
            r1: 'Início do Técnico · 2022',
            r2_t: 'Projetos em PHP, C# e MySQL', r2: 'Lógica e banco de dados',
            r3_t: 'Técnico em Desenvolvimento de Sistemas', r3: 'Formado · 2023',
            r4: 'Início de ADS · 2023',
            r5: '2º lugar · 2023',
            r6_t: 'Ciclos concluídos', r6: '6 ciclos · 2.800 horas',
            r7_t: 'Tecnólogo em ADS', r7: 'Formado · 2026',
            dp_title: 'Formado duas vezes!',
            dp_etec: 'Técnico em Desenvolvimento de Sistemas',
            dp_fatec: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
            log_branch_etec: 'git checkout -b etec',
            log_etec: 'ETEC Dra. Ruth Cardoso · 2022',
            log_commit: 'git commit -m "lógica + banco de dados"',
            log_merge_etec: 'git merge etec',
            log_tecnico: 'Diploma: Técnico em Desenvolvimento de Sistemas',
            log_branch_fatec: 'git checkout -b fatec',
            log_fatec: 'FATEC Rubens Lara · 2023',
            log_hackathon: 'Hackathon CPS & Oracle: 2º lugar',
            log_cycles: '6 ciclos · 2.800 horas concluídos',
            log_merge_fatec: 'git merge fatec',
            log_ads: 'Diploma: Tecnólogo em ADS',
            log_done: 'FORMADO DUAS VEZES',
            panel_label: 'Formação',
            panel_title: 'Do técnico à faculdade',
            s1: 'Técnico em Desenvolvimento de Sistemas (2022)',
            k2: 'Diploma', s2: 'de Técnico (2023)',
            s3: 'Análise e Desenvolvimento de Sistemas (2023)',
            k4: '6 ciclos', s4: 'e 2.800 horas, com Hackathon no caminho',
            k5: 'Diploma', s5: 'de Tecnólogo em ADS (2026)',
            c1: 'Lógica', c2: 'Banco de Dados', c3: 'Eng. de Software', c4: 'Gestão de Projetos',
            status_idle: 'Aguardando', status_running: 'Cursando', status_passed: 'Formado',
            btn_run: 'Ver minha formação', btn_running: 'Carregando...', btn_rerun: 'Ver de novo'
        },
        en: {
            off_hint: 'Click to power on and see my education',
            boot: 'Starting...',
            icon_browser: 'Browser', icon_files: 'Projects',
            graph_title: 'formacao.git · history',
            r1: 'Technical course starts · 2022',
            r2_t: 'Projects in PHP, C# and MySQL', r2: 'Logic and databases',
            r3_t: 'Systems Development Technician', r3: 'Graduated · 2023',
            r4: 'Systems Analysis starts · 2023',
            r5: '2nd place · 2023',
            r6_t: 'Cycles completed', r6: '6 cycles · 2,800 hours',
            r7_t: 'Technologist in Systems Analysis', r7: 'Graduated · 2026',
            dp_title: 'Graduated twice!',
            dp_etec: 'Systems Development Technician',
            dp_fatec: 'Technologist in Systems Analysis and Development',
            log_branch_etec: 'git checkout -b etec',
            log_etec: 'ETEC Dra. Ruth Cardoso · 2022',
            log_commit: 'git commit -m "logic + databases"',
            log_merge_etec: 'git merge etec',
            log_tecnico: 'Diploma: Systems Development Technician',
            log_branch_fatec: 'git checkout -b fatec',
            log_fatec: 'FATEC Rubens Lara · 2023',
            log_hackathon: 'Hackathon CPS & Oracle: 2nd place',
            log_cycles: '6 cycles · 2,800 hours completed',
            log_merge_fatec: 'git merge fatec',
            log_ads: 'Diploma: Technologist in Systems Analysis',
            log_done: 'GRADUATED TWICE',
            panel_label: 'Education',
            panel_title: 'From technical school to college',
            s1: 'Systems Development Technician (2022)',
            k2: 'Diploma', s2: 'as a Technician (2023)',
            s3: 'Systems Analysis and Development (2023)',
            k4: '6 cycles', s4: 'and 2,800 hours, with a Hackathon along the way',
            k5: 'Diploma', s5: 'as a Technologist in Systems Analysis (2026)',
            c1: 'Logic', c2: 'Databases', c3: 'Software Eng.', c4: 'Project Management',
            status_idle: 'Waiting', status_running: 'Studying', status_passed: 'Graduated',
            btn_run: 'See my education', btn_running: 'Loading...', btn_rerun: 'See it again'
        }
    };

    let lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
    const t = (key) => TEXT[lang][key] ?? TEXT.pt[key] ?? key;

    // Traduz todo elemento com data-lab (inclusive as linhas do terminal já escritas)
    function applyLang() {
        $$('[data-lab]').forEach((el) => { el.textContent = t(el.dataset.lab); });
    }

    document.addEventListener('languagechanged', (e) => {
        lang = e.detail === 'en' ? 'en' : 'pt';
        applyLang();
        // A altura das linhas pode mudar com o idioma: reposiciona o trilho
        const last = [...rows].filter((r) => r.classList.contains('is-on')).pop();
        if (last) fillTrack(last);
    });

    // --------------------------------------------------------
    // Ações básicas da tela
    // --------------------------------------------------------
    const CANCEL = Symbol('cancel');
    let runId = 0;

    function setScreen(state) {
        screen.dataset.state = state;
        lab.classList.toggle('is-on', state !== 'off');
    }

    function openWindow(win, app) {
        win.classList.add('is-open');
        const tb = app && $(`.tb-app[data-app="${app}"]`);
        if (tb) tb.classList.add('is-open');
    }

    function log(key, type = 'info') {
        const line = document.createElement('div');
        line.className = `log-line ${type}`;
        line.dataset.lab = key;
        line.textContent = t(key);
        logBox.appendChild(line);
        // Mantém só as últimas linhas visíveis (como um terminal rolando)
        while (logBox.scrollHeight > logBox.clientHeight + 2 && logBox.children.length > 1) {
            logBox.firstElementChild.remove();
        }
    }

    // Preenche o trilho do histórico até o nó da linha informada
    function fillTrack(row) {
        const node = row.querySelector('.gr-node');
        const top = parseFloat(getComputedStyle(list).fontSize) * 0.6;
        const y = row.offsetTop + node.offsetTop + node.offsetHeight / 2 - top;
        list.style.setProperty('--h', `${Math.max(0, y)}px`);
    }

    function showRow(n) {
        const row = rows[n - 1];
        row.classList.add('is-on');
        fillTrack(row);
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
        [term, graph, diploma].forEach((w) => w.classList.remove('is-open'));
        $$('.tb-app').forEach((a) => a.classList.remove('is-open'));
        iconRepo.classList.remove('is-selected');
        logBox.innerHTML = '';
        rows.forEach((r) => r.classList.remove('is-on'));
        cycles.forEach((c) => c.classList.remove('is-on'));
        list.style.setProperty('--h', '0px');
        branchEtec.classList.remove('is-on');
        branchFatec.classList.remove('is-on');
        cursor.classList.remove('is-on', 'is-click');
        cursor.style.left = '55%';
        cursor.style.top = '55%';
        steps.forEach((s) => s.classList.remove('is-active', 'is-pass'));
        progress.style.setProperty('--p', 0);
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

        reset();
        setButton('running');
        setStatus('running');

        try {
            // 1. Liga o computador
            setScreen('boot');
            await wait(1400);
            setScreen('desktop');
            await wait(350);

            // 2. Abre o repositório "formacao.git"
            cursor.classList.add('is-on');
            await wait(150);
            await move(iconRepo, 0.5, 0.4);
            iconRepo.classList.add('is-selected');
            await click();
            await click();
            openWindow(term, 'repo');
            await wait(250);
            openWindow(graph);
            cursor.classList.remove('is-on');
            await wait(450);

            // 3. Branch etec: o Técnico
            setStep(1, 'active');
            branchEtec.classList.add('is-on');
            log('log_branch_etec', 'cmd');
            await wait(400);
            showRow(1);
            log('log_etec');
            await wait(600);
            log('log_commit', 'cmd');
            await wait(350);
            showRow(2);
            await wait(600);
            setStep(1, 'pass');

            // 4. Merge: diploma de Técnico
            setStep(2, 'active');
            log('log_merge_etec', 'cmd');
            await wait(400);
            showRow(3);
            log('log_tecnico', 'pass');
            await wait(800);
            setStep(2, 'pass');

            // 5. Branch fatec: a faculdade
            setStep(3, 'active');
            branchEtec.classList.remove('is-on');
            branchFatec.classList.add('is-on');
            log('log_branch_fatec', 'cmd');
            await wait(400);
            showRow(4);
            log('log_fatec');
            await wait(650);
            setStep(3, 'pass');

            // 6. Hackathon e os 6 ciclos
            setStep(4, 'active');
            showRow(5);
            log('log_hackathon', 'pass');
            await wait(650);
            showRow(6);
            await wait(250);
            for (const c of cycles) {
                c.classList.add('is-on');
                await wait(230);
            }
            log('log_cycles', 'pass');
            await wait(400);
            setStep(4, 'pass');

            // 7. Merge: diploma de Tecnólogo em ADS
            setStep(5, 'active');
            log('log_merge_fatec', 'cmd');
            await wait(400);
            showRow(7);
            log('log_ads', 'pass');
            await wait(600);
            log('log_done', 'success');
            await wait(450);

            // 8. Resultado: os dois diplomas
            openWindow(diploma, 'diploma');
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

    applyLang();
    reset();
    setButton('idle');

    // Permite controlar pelo console: eduLab.run() / eduLab.reset()
    window.eduLab = { run, reset };
})();
