// ==========================================================
// HD LAB: computador que simula o atendimento de um chamado de HelpDesk
// Roteiro: liga o PC → chega o chamado #4821 ("Não consigo aplicar o
// cupom") → o analista acolhe a cliente no chat → confere a regra na
// documentação → reproduz o cenário no sistema (homologação) → conclui que
// é o comportamento esperado (não é bug, não escala para o Dev) → orienta a
// cliente, que resolve e avalia com 5 estrelas → "Chamado resolvido no N1".
// Fica dentro do modal "Saiba mais" de Analista de HelpDesk: começa sozinho
// quando o modal abre, reinicia ao fechar e pode ser repetido pelo botão.
// Textos em PT/EN no objeto TEXT abaixo.
// Reaproveita o visual do QA Lab (13-qa-lab.css + 16-hd-lab.css).
// ==========================================================
(function () {
    const lab = document.querySelector('#hd-lab');
    if (!lab) return;

    const $ = (sel) => lab.querySelector(sel);
    const $$ = (sel) => lab.querySelectorAll(sel);

    const screen = $('.pc-screen');
    const pc = $('.pc');
    const stage = $('.lab-stage');
    const cursor = $('.lab-cursor');
    const toast = $('.hd-toast');
    const hdWin = $('.win-hd');
    const checkWin = $('.win-check');
    const thread = $('.hd-thread');
    const input = $('.hd-input-text');
    const send = $('.hd-send');
    const ticketStatus = $('.hd-status');
    const sla = $('.hd-sla-val');
    const tabs = $$('.ck-tab');
    const views = $$('.ck-view');
    const rule = $('.kb-rule');
    const couponField = $('.cart-fld');
    const applyBtn = $('.cart-apply');
    const cartMsg = $('.cart-msg');
    const verdict = $('.cart-verdict');
    const done = $('.hd-done');
    const runBtn = $('.lab-run');
    const runBtnText = $('.lab-run-text');
    const status = $('.lab-status');
    const statusText = $('.lab-status-text');
    const progress = $('.lab-progress');
    const steps = $$('.lab-step');
    const TOTAL_STEPS = steps.length;

    const TEXT = {
        pt: {
            off_hint: 'Clique para ligar e atender o chamado',
            boot: 'Iniciando...',
            icon_browser: 'Navegador', icon_docs: 'Documentação',
            toast_t: 'Novo chamado #4821', toast: 'Não consigo aplicar o cupom',
            hd_title: 'HelpDesk · Chamados', hd_client: 'Cliente ShopQA',
            st_new: 'Novo', st_work: 'Em atendimento', st_done: 'Resolvido',
            tab_doc: 'Documentação', tab_shop: 'ShopQA · homologação',
            kb_title: 'Cupons de desconto · Regras',
            kb_1: '10% de desconto na primeira compra',
            kb_2: 'Válido para pedidos a partir de R$ 150',
            kb_3: 'Um cupom por pedido · não cumulativo',
            cart_title: 'Carrinho', cart_item: 'Mouse Gamer', cart_total: 'Total', cart_apply: 'Aplicar',
            cart_msg: 'Cupom válido para pedidos a partir de R$ 150',
            cart_verdict: 'Conforme a regra · não é bug',
            u1: 'Oi! Não consigo aplicar o cupom PRIMEIRA10 no meu carrinho.',
            a1: 'Olá, Mariana! Sou o Gustavo, do suporte. Já estou verificando para você.',
            n1: 'Nota interna: regra conferida, PRIMEIRA10 vale a partir de R$ 150',
            n2: 'Nota interna: reproduzido com carrinho de R$ 129, cupom recusado como esperado. Não é bug, sem escalar.',
            a2: 'O PRIMEIRA10 vale para pedidos a partir de R$ 150. Seu carrinho está em R$ 129: completando o valor, o desconto entra.',
            u2: 'Adicionei mais um item e funcionou. Obrigada!',
            s_done: 'Chamado #4821 resolvido · avaliação 5/5',
            done_title: 'Chamado resolvido no N1',
            done_sub: 'Regra conferida, cenário reproduzido e cliente orientada, sem escalar para o Dev',
            panel_label: 'Atendimento N1',
            panel_title: '“Não consigo aplicar o cupom”',
            k1: 'Receber', s1: 'o chamado #4821',
            k2: 'Acolher', s2: 'a cliente no chat',
            k3: 'Conferir', s3: 'a regra na documentação',
            k4: 'Reproduzir', s4: 'o cenário no sistema',
            k5: 'Orientar', s5: 'e encerrar no N1, sem escalar',
            c1: 'Atendimento', c2: 'Análise de erros', c3: 'Documentação', c4: 'Triagem',
            status_idle: 'Aguardando', status_running: 'Atendendo', status_passed: 'Resolvido',
            btn_run: 'Atender chamado', btn_running: 'Atendendo...', btn_rerun: 'Atender de novo'
        },
        en: {
            off_hint: 'Click to power on and handle the ticket',
            boot: 'Starting...',
            icon_browser: 'Browser', icon_docs: 'Docs',
            toast_t: 'New ticket #4821', toast: 'I can’t apply my coupon',
            hd_title: 'HelpDesk · Tickets', hd_client: 'ShopQA customer',
            st_new: 'New', st_work: 'In progress', st_done: 'Solved',
            tab_doc: 'Documentation', tab_shop: 'ShopQA · staging',
            kb_title: 'Discount coupons · Rules',
            kb_1: '10% off on the first purchase',
            kb_2: 'Valid for orders from R$ 150',
            kb_3: 'One coupon per order · not cumulative',
            cart_title: 'Cart', cart_item: 'Gaming Mouse', cart_total: 'Total', cart_apply: 'Apply',
            cart_msg: 'Coupon valid for orders from R$ 150',
            cart_verdict: 'Matches the rule · not a bug',
            u1: 'Hi! I can’t apply the PRIMEIRA10 coupon to my cart.',
            a1: 'Hello, Mariana! I’m Gustavo from support. I’m checking it for you right now.',
            n1: 'Internal note: rule checked, PRIMEIRA10 applies from R$ 150',
            n2: 'Internal note: reproduced with an R$ 129 cart, coupon refused as expected. Not a bug, no escalation.',
            a2: 'PRIMEIRA10 applies to orders from R$ 150. Your cart is at R$ 129: once you reach the minimum, the discount is applied.',
            u2: 'I added one more item and it worked. Thank you!',
            s_done: 'Ticket #4821 solved · rated 5/5',
            done_title: 'Ticket solved at Tier 1',
            done_sub: 'Rule checked, scenario reproduced and customer guided, with no escalation to Dev',
            panel_label: 'Tier 1 support',
            panel_title: '“I can’t apply my coupon”',
            k1: 'Receive', s1: 'ticket #4821',
            k2: 'Welcome', s2: 'the customer in the chat',
            k3: 'Check', s3: 'the rule in the documentation',
            k4: 'Reproduce', s4: 'the scenario in the system',
            k5: 'Guide', s5: 'and close at Tier 1, with no escalation',
            c1: 'Customer care', c2: 'Error analysis', c3: 'Documentation', c4: 'Triage',
            status_idle: 'Waiting', status_running: 'Handling', status_passed: 'Solved',
            btn_run: 'Handle the ticket', btn_running: 'Handling...', btn_rerun: 'Handle it again'
        }
    };

    let lang = document.documentElement.lang === 'en' ? 'en' : 'pt';
    const t = (key) => TEXT[lang][key] ?? TEXT.pt[key] ?? key;

    // Traduz todo elemento com data-lab (inclusive as mensagens já enviadas)
    function applyLang() {
        $$('[data-lab]').forEach((el) => { el.textContent = t(el.dataset.lab); });
        renderSla();
    }

    document.addEventListener('languagechanged', (e) => {
        lang = e.detail === 'en' ? 'en' : 'pt';
        applyLang();
    });

    // --------------------------------------------------------
    // Ações básicas da tela
    // --------------------------------------------------------
    const CANCEL = Symbol('cancel');
    const TYPE_MS = 12; // tempo por caractere digitado no chat
    let runId = 0;
    let minutes = 0;

    function renderSla() { sla.textContent = `${minutes} min`; }
    function setSla(m) { minutes = m; renderSla(); }

    function setScreen(state) {
        screen.dataset.state = state;
        lab.classList.toggle('is-on', state !== 'off');
    }

    function openWindow(win, app) {
        win.classList.add('is-open');
        const tb = app && $(`.tb-app[data-app="${app}"]`);
        if (tb) tb.classList.add('is-open');
    }

    function setTicket(state) {
        ticketStatus.dataset.status = state;
        ticketStatus.dataset.lab = `st_${state}`;
        ticketStatus.textContent = t(`st_${state}`);
    }

    function setView(name) {
        tabs.forEach((tab) => tab.classList.toggle('is-active', tab.dataset.view === name));
        views.forEach((v) => v.classList.toggle('is-on', v.dataset.view === name));
    }

    // Adiciona uma mensagem ao chat (mantém só as que cabem, como um chat rolando)
    function addMsg(type, key) {
        const msg = document.createElement('div');
        msg.className = `hd-msg ${type}`;
        if (type === 'note' || type === 'sys') {
            const icon = type === 'note' ? 'fa-lock' : 'fa-circle-check';
            msg.innerHTML = `<i class="fas ${icon}"></i><span data-lab="${key}">${t(key)}</span>`;
        } else {
            msg.dataset.lab = key;
            msg.textContent = t(key);
        }
        thread.appendChild(msg);
        while (thread.scrollHeight > thread.clientHeight + 2 && thread.children.length > 1) {
            thread.firstElementChild.remove();
        }
        return msg;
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
        toast.classList.remove('is-on');
        [hdWin, checkWin].forEach((w) => w.classList.remove('is-open', 'is-done'));
        $$('.tb-app').forEach((a) => a.classList.remove('is-open'));
        thread.innerHTML = '';
        input.textContent = '';
        input.classList.remove('is-typing');
        send.classList.remove('is-pressed');
        setTicket('new');
        setSla(0);
        tabs.forEach((tab) => tab.classList.remove('is-active'));
        views.forEach((v) => v.classList.remove('is-on'));
        rule.classList.remove('is-hl');
        couponField.classList.remove('is-focus');
        couponField.querySelector('.fld-val').textContent = '';
        applyBtn.classList.remove('is-pressed');
        cartMsg.classList.remove('is-on');
        verdict.classList.remove('is-on');
        done.classList.remove('is-on');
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
        // O analista digita no campo do chat e envia
        const agentSay = async (key) => {
            const text = t(key);
            input.classList.add('is-typing');
            for (const ch of text) {
                input.textContent += ch;
                await wait(TYPE_MS);
            }
            await wait(150);
            send.classList.add('is-pressed');
            await wait(150);
            send.classList.remove('is-pressed');
            input.textContent = '';
            input.classList.remove('is-typing');
            addMsg('agent', key);
            await wait(350);
        };
        // A cliente "digitando..." e depois a mensagem
        const userSay = async (key, typingMs = 800) => {
            const typing = document.createElement('div');
            typing.className = 'hd-msg user typing';
            typing.innerHTML = '<i></i><i></i><i></i>';
            thread.appendChild(typing);
            await wait(typingMs);
            typing.remove();
            addMsg('user', key);
            await wait(350);
        };
        const typeInto = async (field, text, speed = 65) => {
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
            await wait(1400);
            setScreen('desktop');
            await wait(350);

            // 2. Chega o chamado: abre pelo aviso
            setStep(1, 'active');
            toast.classList.add('is-on');
            await wait(700);
            cursor.classList.add('is-on');
            await move(toast, 0.4, 0.5);
            await click();
            toast.classList.remove('is-on');
            openWindow(hdWin, 'helpdesk');
            await wait(400);
            addMsg('user', 'u1');
            await wait(600);
            setStep(1, 'pass');

            // 3. Acolhe a cliente
            setStep(2, 'active');
            cursor.classList.remove('is-on');
            setTicket('work');
            setSla(1);
            await agentSay('a1');
            setStep(2, 'pass');

            // 4. Confere a regra na documentação
            setStep(3, 'active');
            openWindow(checkWin, 'check');
            setView('doc');
            await wait(400);
            cursor.classList.add('is-on');
            await move(rule, 0.6, 0.5);
            rule.classList.add('is-hl');
            await wait(700);
            addMsg('note', 'n1');
            setSla(2);
            await wait(400);
            setStep(3, 'pass');

            // 5. Reproduz o cenário no sistema (homologação)
            setStep(4, 'active');
            await move(tabs[1], 0.5, 0.5);
            await click();
            setView('shop');
            await wait(400);
            await move(couponField, 0.3, 0.55);
            await click();
            couponField.classList.add('is-focus');
            await typeInto(couponField, 'PRIMEIRA10');
            couponField.classList.remove('is-focus');
            await move(applyBtn);
            applyBtn.classList.add('is-pressed');
            await click();
            applyBtn.classList.remove('is-pressed');
            cartMsg.classList.add('is-on');
            await wait(600);
            verdict.classList.add('is-on');
            await wait(300);
            addMsg('note', 'n2');
            setSla(3);
            await wait(500);
            checkWin.classList.add('is-done'); // no celular, a conferência sai da frente do chat
            setStep(4, 'pass');

            // 6. Orienta a cliente e encerra
            setStep(5, 'active');
            cursor.classList.remove('is-on');
            await agentSay('a2');
            await userSay('u2');
            setTicket('done');
            setSla(4);
            addMsg('sys', 's_done');
            await wait(700);

            // 7. Resultado
            done.classList.add('is-on');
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

    // Liga quando o modal de HelpDesk abre; ao fechar, a execução é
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

    // Permite controlar pelo console: hdLab.run() / hdLab.reset()
    window.hdLab = { run, reset };
})();
