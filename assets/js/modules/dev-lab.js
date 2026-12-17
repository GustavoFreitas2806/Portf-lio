// ==========================================================
// DEV LAB: computador que simula o desenvolvimento de um site de compras
// Roteiro: liga o PC → abre o editor → escreve Produto.java, Carrinho.java
// e carrinho.js → compila e sobe o servidor no terminal → abre a loja no
// navegador → clica em "Adicionar" e o carrinho atualiza → "Funcionalidade
// entregue". Fica dentro do modal "Saiba mais" de Desenvolvedor: começa
// sozinho quando o modal abre, reinicia ao fechar e pode ser repetido pelo
// botão. Textos em PT/EN no objeto TEXT abaixo; o código não é traduzido.
// Reaproveita o visual do QA Lab (13-qa-lab.css + 14-dev-lab.css).
// ==========================================================
(function () {
    const lab = document.querySelector('#dev-lab');
    if (!lab) return;

    const $ = (sel) => lab.querySelector(sel);
    const $$ = (sel) => lab.querySelectorAll(sel);

    const screen = $('.pc-screen');
    const pc = $('.pc');
    const stage = $('.lab-stage');
    const cursor = $('.lab-cursor');
    const editor = $('.win-editor');
    const browser = $('.win-browser');
    const code = $('.ed-code');
    const tabs = $$('.ed-tab');
    const logBox = $('.run-log');
    const iconEditor = $('.dk-icon[data-app="editor"]');
    const cart = $('.br-cart');
    const cartCount = $('.br-cart-count');
    const addBtn = $('.br-add-target');
    const toast = $('.br-toast');
    const check = $('.br-check');
    const runBtn = $('.lab-run');
    const runBtnText = $('.lab-run-text');
    const status = $('.lab-status');
    const statusText = $('.lab-status-text');
    const progress = $('.lab-progress');
    const steps = $$('.lab-step');
    const TOTAL_STEPS = steps.length;

    const TEXT = {
        pt: {
            off_hint: 'Clique para ligar e começar a programar',
            boot: 'Iniciando...',
            icon_editor: 'Editor', icon_browser: 'Navegador', icon_files: 'Projetos',
            term_title: 'Terminal',
            br_search: 'Buscar produtos...',
            home_title: 'Novidades da loja', home_sub: 'Frete grátis acima de R$ 199',
            prod_1: 'Fone Bluetooth', prod_2: 'Teclado Mecânico', prod_3: 'Mouse Gamer',
            btn_add: 'Adicionar', btn_added: 'Adicionado',
            toast: 'Teclado Mecânico adicionado ao carrinho',
            check_title: 'Funcionalidade entregue', check_sub: 'Carrinho funcionando do back-end ao front-end',
            log_mvn: 'mvn package',
            log_compile: 'Compilando 3 arquivos...',
            log_tests: 'Testes unitários: 4 aprovados',
            log_build: 'BUILD SUCCESS',
            log_run: 'java -jar target/shopdev.jar',
            log_server: 'Servidor rodando em http://localhost:8080',
            log_post: 'POST /api/carrinho/2 → 200 OK {"total": 1}',
            panel_label: 'Em desenvolvimento',
            panel_title: 'Carrinho de compras',
            k1: 'Modelar', s1: 'a classe Produto (POO)',
            k2: 'Criar', s2: 'o Carrinho com lista e validação',
            k3: 'Integrar', s3: 'o front-end com a API (JSON)',
            k4: 'Compilar', s4: 'e subir o servidor',
            k5: 'Validar', s5: 'o botão “Adicionar” no navegador',
            status_idle: 'Aguardando', status_running: 'Programando', status_passed: 'Entregue',
            btn_run: 'Começar a programar', btn_running: 'Programando...', btn_rerun: 'Programar de novo'
        },
        en: {
            off_hint: 'Click to power on and start coding',
            boot: 'Starting...',
            icon_editor: 'Editor', icon_browser: 'Browser', icon_files: 'Projects',
            term_title: 'Terminal',
            br_search: 'Search products...',
            home_title: 'New in the store', home_sub: 'Free shipping over R$ 199',
            prod_1: 'Bluetooth Headphones', prod_2: 'Mechanical Keyboard', prod_3: 'Gaming Mouse',
            btn_add: 'Add to cart', btn_added: 'Added',
            toast: 'Mechanical Keyboard added to cart',
            check_title: 'Feature delivered', check_sub: 'Cart working from back end to front end',
            log_mvn: 'mvn package',
            log_compile: 'Compiling 3 files...',
            log_tests: 'Unit tests: 4 passed',
            log_build: 'BUILD SUCCESS',
            log_run: 'java -jar target/shopdev.jar',
            log_server: 'Server running at http://localhost:8080',
            log_post: 'POST /api/carrinho/2 → 200 OK {"total": 1}',
            panel_label: 'In development',
            panel_title: 'Shopping cart',
            k1: 'Model', s1: 'the Produto class (OOP)',
            k2: 'Build', s2: 'the Carrinho with a list and validation',
            k3: 'Connect', s3: 'the front end to the API (JSON)',
            k4: 'Compile', s4: 'and start the server',
            k5: 'Check', s5: 'the “Add to cart” button in the browser',
            status_idle: 'Waiting', status_running: 'Coding', status_passed: 'Delivered',
            btn_run: 'Start coding', btn_running: 'Coding...', btn_rerun: 'Code it again'
        }
    };

    // --------------------------------------------------------
    // Arquivos escritos no editor (HTML com destaque de sintaxe)
    // --------------------------------------------------------
    const k = (s) => `<span class="tk-k">${s}</span>`;
    const ty = (s) => `<span class="tk-t">${s}</span>`;
    const f = (s) => `<span class="tk-f">${s}</span>`;
    const st = (s) => `<span class="tk-s">${s}</span>`;
    const c = (s) => `<span class="tk-c">${s}</span>`;

    const FILES = {
        produto: [
            `${k('public class')} ${ty('Produto')} {`,
            `  ${k('private final')} ${ty('String')} nome;`,
            `  ${k('private final')} ${k('double')} preco;`,
            ``,
            `  ${k('public')} ${f('Produto')}(${ty('String')} nome, ${k('double')} preco) {`,
            `    ${k('this')}.nome = nome;`,
            `    ${k('this')}.preco = preco;`,
            `  }`,
            `}`
        ],
        carrinho: [
            `${k('public class')} ${ty('Carrinho')} {`,
            `  ${k('private final')} ${ty('List')}&lt;${ty('Produto')}&gt; itens =`,
            `      ${k('new')} ${ty('ArrayList')}&lt;&gt;();`,
            ``,
            `  ${k('public int')} ${f('adicionar')}(${ty('Produto')} produto) {`,
            `    ${k('if')} (produto == ${k('null')})`,
            `      ${k('throw new')} ${ty('IllegalArgumentException')}();`,
            `    itens.${f('add')}(produto);`,
            `    ${k('return')} itens.${f('size')}();`,
            `  }`,
            `}`
        ],
        front: [
            c('// Botão "Adicionar" chama a API do carrinho'),
            `${k('async function')} ${f('adicionar')}(id) {`,
            `  ${k('const')} res = ${k('await')} ${f('fetch')}(${st('`/api/carrinho/${id}`')},`,
            `    { method: ${st("'POST'")} });`,
            `  ${k('const')} { total } = ${k('await')} res.${f('json')}();`,
            `  contador.textContent = total;`,
            `}`
        ]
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
    });

    // --------------------------------------------------------
    // Ações básicas da tela
    // --------------------------------------------------------
    const CANCEL = Symbol('cancel');
    const TYPE_MS = 8; // tempo por caractere digitado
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

    function setAddLabel(key) {
        addBtn.dataset.lab = key;
        addBtn.textContent = t(key);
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
        editor.classList.remove('is-open');
        browser.classList.remove('is-open');
        $$('.tb-app').forEach((a) => a.classList.remove('is-open'));
        iconEditor.classList.remove('is-selected');
        tabs.forEach((tab) => tab.classList.remove('is-active'));
        code.innerHTML = '';
        logBox.innerHTML = '';
        cartCount.textContent = '0';
        cart.classList.remove('is-filled', 'is-bump');
        addBtn.classList.remove('is-hover', 'is-pressed', 'is-added');
        setAddLabel('btn_add');
        toast.classList.remove('is-on');
        check.classList.remove('is-on');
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

        // Abre a aba do arquivo e "digita" linha por linha
        const typeFile = async (name) => {
            tabs.forEach((tab) => tab.classList.toggle('is-active', tab.dataset.file === name));
            code.innerHTML = '';
            await wait(200);
            for (const [i, html] of FILES[name].entries()) {
                const line = document.createElement('div');
                line.className = 'ed-line';
                line.innerHTML = `<span class="ed-ln">${i + 1}</span><span class="ed-txt">${html}</span>`;
                code.appendChild(line);
                const txt = line.querySelector('.ed-txt');
                const n = txt.textContent.length;
                if (!n) {
                    txt.classList.add('is-done');
                    await wait(50);
                    continue;
                }
                txt.style.setProperty('--n', n);
                txt.style.setProperty('--d', `${n * TYPE_MS}ms`);
                txt.classList.add('is-typing');
                await wait(n * TYPE_MS + 30);
                txt.classList.remove('is-typing');
                txt.classList.add('is-done');
            }
            await wait(250);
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

            // 2. Abre o editor com duplo clique
            cursor.classList.add('is-on');
            await wait(150);
            await move(iconEditor, 0.5, 0.4);
            iconEditor.classList.add('is-selected');
            await click();
            await click();
            openWindow(editor, 'editor');
            cursor.classList.remove('is-on');
            await wait(350);

            // 3. Escreve o back-end (Java) e o front-end (JavaScript)
            setStep(1, 'active');
            await typeFile('produto');
            setStep(1, 'pass');

            setStep(2, 'active');
            await typeFile('carrinho');
            setStep(2, 'pass');

            setStep(3, 'active');
            await typeFile('front');
            setStep(3, 'pass');

            // 4. Compila e sobe o servidor
            setStep(4, 'active');
            log('log_mvn', 'cmd');
            await wait(350);
            log('log_compile');
            await wait(450);
            log('log_tests', 'pass');
            await wait(350);
            log('log_build', 'success');
            await wait(400);
            log('log_run', 'cmd');
            await wait(450);
            log('log_server', 'pass');
            setStep(4, 'pass');
            await wait(300);

            // 5. Abre a loja e testa o botão "Adicionar"
            setStep(5, 'active');
            openWindow(browser, 'browser');
            await wait(700);
            cursor.classList.add('is-on');
            await move(addBtn);
            addBtn.classList.add('is-hover');
            addBtn.classList.add('is-pressed');
            await click();
            addBtn.classList.remove('is-pressed', 'is-hover');
            log('log_post', 'pass');
            cartCount.textContent = '1';
            cart.classList.add('is-filled', 'is-bump');
            addBtn.classList.add('is-added');
            setAddLabel('btn_added');
            toast.classList.add('is-on');
            await wait(500);
            cart.classList.remove('is-bump');
            await wait(500);
            setStep(5, 'pass');
            toast.classList.remove('is-on');
            await wait(250);

            // 6. Resultado
            cursor.classList.remove('is-on');
            check.classList.add('is-on');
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

    // Liga quando o modal de Desenvolvedor abre; ao fechar, a execução é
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

    // Permite controlar pelo console: devLab.run() / devLab.reset()
    window.devLab = { run, reset };
})();
