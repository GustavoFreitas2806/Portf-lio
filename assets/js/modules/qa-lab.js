// ==========================================================
// QA LAB: computador que simula um teste automatizado
// Roteiro: liga o PC → área de trabalho → abre "Testes QA" → o teste
// abre o marketplace, tenta acessar "Meus Pedidos" sem login, é
// redirecionado, faz login e só então acessa → "Teste aprovado".
// Fica dentro do modal "Saiba mais" de Analista de QA: começa sozinho
// quando o modal abre, reinicia ao fechar e pode ser repetido pelo botão.
// Textos em PT/EN no objeto TEXT abaixo.
// ==========================================================
(function () {
    const lab = document.querySelector('#qa-lab');
    if (!lab) return;

    const $ = (sel) => lab.querySelector(sel);
    const $$ = (sel) => lab.querySelectorAll(sel);

    const screen = $('.pc-screen');
    const pc = $('.pc');
    const stage = $('.lab-stage');
    const cursor = $('.lab-cursor');
    const runner = $('.win-runner');
    const browser = $('.win-browser');
    const logBox = $('.run-log');
    const urlText = $('.br-url-text');
    const loading = $('.br-loading');
    const check = $('.br-check');
    const iconTests = $('.dk-icon[data-app="tests"]');
    const ordersLink = $('.br-link-orders');
    const emailField = $('.fld-email');
    const passField = $('.fld-pass');
    const submitBtn = $('.lf-submit');
    const runBtn = $('.lab-run');
    const runBtnText = $('.lab-run-text');
    const status = $('.lab-status');
    const statusText = $('.lab-status-text');
    const progress = $('.lab-progress');
    const steps = $$('.lab-step');
    const TOTAL_STEPS = steps.length;

    const TEXT = {
        pt: {
            off_hint: 'Clique para ligar e rodar o teste',
            boot: 'Iniciando...',
            icon_tests: 'Testes QA', icon_browser: 'Navegador', icon_files: 'Projetos',
            runner_title: 'MeusPedidosTest.java',
            br_search: 'Buscar produtos...', br_deals: 'Ofertas', br_orders: 'Meus Pedidos',
            br_login: 'Entrar', br_hello: 'Olá, Gustavo',
            home_title: 'Ofertas da semana', home_sub: 'Até 40% off em tecnologia',
            prod_1: 'Fone Bluetooth', prod_2: 'Teclado Mecânico', prod_3: 'Mouse Gamer',
            login_alert: 'Faça login para acessar seus pedidos', login_title: 'Entrar na sua conta',
            login_email: 'E-mail', login_pass: 'Senha', login_submit: 'Entrar',
            orders_title: 'Meus Pedidos',
            st_delivered: 'Entregue', st_transit: 'Em trânsito', st_processing: 'Processando',
            check_title: 'Teste aprovado', check_sub: 'Acesso liberado somente após o login',
            log_cmd: 'mvn test -Dtest=MeusPedidosTest',
            log_start: 'Iniciando ChromeDriver...',
            log_open: 'Abrindo https://shopqa.com',
            log_not_logged: 'Usuário não autenticado',
            log_click: 'Clicando em "Meus Pedidos"',
            log_redirect: 'Acesso bloqueado → redirecionado para /login',
            log_fill: 'Preenchendo credenciais de teste',
            log_submit: 'Enviando formulário de login',
            log_logged: 'Login realizado com sucesso',
            log_access: '"Meus Pedidos" acessível após login',
            log_summary: 'Tests run: 1, Failures: 0, Errors: 0',
            log_build: 'BUILD SUCCESS',
            panel_label: 'Cenário de teste',
            panel_title: '“Meus Pedidos” exige login',
            kw_given: 'Dado', kw_when: 'Quando', kw_then: 'Então',
            s1: 'que o usuário não está logado',
            s2: 'ele tenta acessar “Meus Pedidos”',
            s3: 'é redirecionado para o login',
            s4: 'faz login com credenciais válidas',
            s5: 'acessa a aba “Meus Pedidos”',
            status_idle: 'Aguardando', status_running: 'Executando', status_passed: 'Aprovado',
            btn_run: 'Rodar teste', btn_running: 'Executando...', btn_rerun: 'Rodar novamente'
        },
        en: {
            off_hint: 'Click to power on and run the test',
            boot: 'Starting...',
            icon_tests: 'QA Tests', icon_browser: 'Browser', icon_files: 'Projects',
            runner_title: 'MyOrdersTest.java',
            br_search: 'Search products...', br_deals: 'Deals', br_orders: 'My Orders',
            br_login: 'Sign in', br_hello: 'Hi, Gustavo',
            home_title: 'Deals of the week', home_sub: 'Up to 40% off on tech',
            prod_1: 'Bluetooth Headphones', prod_2: 'Mechanical Keyboard', prod_3: 'Gaming Mouse',
            login_alert: 'Sign in to access your orders', login_title: 'Sign in to your account',
            login_email: 'Email', login_pass: 'Password', login_submit: 'Sign in',
            orders_title: 'My Orders',
            st_delivered: 'Delivered', st_transit: 'In transit', st_processing: 'Processing',
            check_title: 'Test passed', check_sub: 'Access granted only after sign-in',
            log_cmd: 'mvn test -Dtest=MyOrdersTest',
            log_start: 'Starting ChromeDriver...',
            log_open: 'Opening https://shopqa.com',
            log_not_logged: 'User is not authenticated',
            log_click: 'Clicking "My Orders"',
            log_redirect: 'Access blocked → redirected to /login',
            log_fill: 'Filling in test credentials',
            log_submit: 'Submitting sign-in form',
            log_logged: 'Signed in successfully',
            log_access: '"My Orders" accessible after sign-in',
            log_summary: 'Tests run: 1, Failures: 0, Errors: 0',
            log_build: 'BUILD SUCCESS',
            panel_label: 'Test scenario',
            panel_title: '“My Orders” requires sign-in',
            kw_given: 'Given', kw_when: 'When', kw_then: 'Then',
            s1: 'the user is not signed in',
            s2: 'they try to open “My Orders”',
            s3: 'they are redirected to sign-in',
            s4: 'they sign in with valid credentials',
            s5: 'they can open “My Orders”',
            status_idle: 'Waiting', status_running: 'Running', status_passed: 'Passed',
            btn_run: 'Run test', btn_running: 'Running...', btn_rerun: 'Run again'
        }
    };

    let lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
    const t = (key) => TEXT[lang][key] ?? TEXT.pt[key] ?? key;

    // Traduz todo elemento com data-lab (inclusive as linhas do log já escritas)
    function applyLang() {
        $$('[data-lab]').forEach((el) => { el.textContent = t(el.dataset.lab); });
    }

    document.addEventListener('languagechanged', (e) => {
        lang = e.detail === 'en' ? 'en' : 'pt';
        applyLang();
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
        const tb = $(`.tb-app[data-app="${app}"]`);
        if (tb) tb.classList.add('is-open');
    }

    function setView(name) {
        $$('.view').forEach((v) => v.classList.toggle('is-on', v.dataset.view === name));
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

    // Leva a ponta do cursor até um ponto do elemento (em %, para escalar com a tela)
    function moveCursorTo(el, dx = 0.5, dy = 0.55) {
        const p = posInScreen(el);
        cursor.style.left = `${((p.x + p.w * dx) / screen.clientWidth) * 100}%`;
        cursor.style.top = `${((p.y + p.h * dy) / screen.clientHeight) * 100}%`;
    }

    function reset() {
        setScreen('off');
        runner.classList.remove('is-open');
        browser.classList.remove('is-open', 'is-logged');
        $$('.tb-app').forEach((a) => a.classList.remove('is-open'));
        iconTests.classList.remove('is-selected');
        ordersLink.classList.remove('is-hover');
        logBox.innerHTML = '';
        setView('home');
        urlText.textContent = 'shopqa.com';
        loading.classList.remove('is-on');
        check.classList.remove('is-on');
        emailField.classList.remove('is-focus');
        passField.classList.remove('is-focus');
        emailField.querySelector('.fld-val').textContent = '';
        passField.querySelector('.fld-val').textContent = '';
        submitBtn.classList.remove('is-pressed');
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
        const move = async (el, dx, dy) => { moveCursorTo(el, dx, dy); await wait(950); };
        const click = async () => {
            cursor.classList.add('is-click');
            await wait(220);
            cursor.classList.remove('is-click');
            await wait(120);
        };
        const type = async (field, text, speed = 75) => {
            const val = field.querySelector('.fld-val');
            for (const ch of text) {
                val.textContent += ch;
                await wait(speed);
            }
        };

        reset();
        setButton('running');
        setStatus('running');

        try {
            // 1. Liga o computador
            setScreen('boot');
            await wait(2300);
            setScreen('desktop');
            await wait(600);

            // 2. Abre o app "Testes QA" com duplo clique
            cursor.classList.add('is-on');
            await wait(300);
            await move(iconTests, 0.5, 0.4);
            iconTests.classList.add('is-selected');
            await click();
            await click();
            openWindow(runner, 'tests');
            await wait(600);
            log('log_cmd', 'cmd');
            await wait(800);
            log('log_start');
            await wait(900);

            // 3. Teste abre o marketplace (usuário deslogado)
            setStep(1, 'active');
            openWindow(browser, 'browser');
            log('log_open');
            await wait(1300);
            log('log_not_logged', 'pass');
            setStep(1, 'pass');

            // 4. Tenta acessar "Meus Pedidos"
            setStep(2, 'active');
            await move(ordersLink);
            ordersLink.classList.add('is-hover');
            await click();
            log('log_click');
            loading.classList.add('is-on');
            await wait(800);
            ordersLink.classList.remove('is-hover');
            setStep(2, 'pass');

            // 5. É redirecionado para o login
            setStep(3, 'active');
            setView('login');
            urlText.textContent = 'shopqa.com/login?redirect=/meus-pedidos';
            loading.classList.remove('is-on');
            await wait(900);
            log('log_redirect', 'pass');
            setStep(3, 'pass');
            await wait(400);

            // 6. Faz login
            setStep(4, 'active');
            log('log_fill');
            await move(emailField, 0.3, 0.55);
            await click();
            emailField.classList.add('is-focus');
            await type(emailField, 'gustavo@qa.dev');
            emailField.classList.remove('is-focus');
            await move(passField, 0.3, 0.55);
            await click();
            passField.classList.add('is-focus');
            await type(passField, '••••••••', 90);
            passField.classList.remove('is-focus');
            await move(submitBtn);
            submitBtn.classList.add('is-pressed');
            await click();
            submitBtn.classList.remove('is-pressed');
            log('log_submit');
            loading.classList.add('is-on');
            await wait(1200);

            // 7. Acesso liberado
            browser.classList.add('is-logged');
            setView('orders');
            urlText.textContent = 'shopqa.com/meus-pedidos';
            loading.classList.remove('is-on');
            log('log_logged', 'pass');
            setStep(4, 'pass');
            setStep(5, 'active');
            await wait(1000);
            log('log_access', 'pass');
            setStep(5, 'pass');
            await wait(600);

            // 8. Resultado
            cursor.classList.remove('is-on');
            check.classList.add('is-on');
            log('log_summary', 'sum');
            await wait(400);
            log('log_build', 'success');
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

    // Início automático: o computador fica no topo do modal "Saiba mais" de
    // Analista de QA. Liga quando o modal abre; ao fechar o modal, a
    // execução é cancelada e tudo volta ao início para rodar de novo na próxima vez.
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

    // Permite controlar pelo console: qaLab.run() / qaLab.reset()
    window.qaLab = { run, reset };
})();
