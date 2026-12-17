// 2. Função que troca o texto na tela
function changeLanguage(lang) {
    // Busca todos os elementos que possuem o atributo data-lang
    const elements = document.querySelectorAll('[data-lang]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        
        // Se a chave existir no dicionário do idioma selecionado
        if (translations[lang] && translations[lang][key]) {
            // É AQUI A CORREÇÃO: Tem que ser innerHTML para ele ler as tags <strong> e <b>
            element.innerHTML = translations[lang][key];
        }
    });

    // Avisa outros scripts (ex.: texto digitado do Inicial) sobre o novo idioma
    document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'pt-BR');
    document.dispatchEvent(new CustomEvent('languagechanged', { detail: lang }));
}

// 3. Lógica do Menu Dropdown (Visual)
const langSelector = document.querySelector('.language-selector');
const selectedLangDisplay = document.querySelector('.selected-lang');
const langOptions = document.querySelectorAll('.lang-options li');

if (langSelector) {
  // Abrir/Fechar menu
  selectedLangDisplay.addEventListener('click', (e) => {
    e.stopPropagation();
    langSelector.classList.toggle('active');
  });

  // Clicar em uma opção (PT ou EN)
  langOptions.forEach(option => {
    option.addEventListener('click', () => {
      const lang = option.getAttribute('data-lang'); // 'pt' ou 'en'

      // A) Chama a função de tradução
      changeLanguage(lang);

      // B) Atualiza a Bandeira e Texto do Topo
      const flagClass = option.querySelector('.lang-flag').classList[1]; // ex: 'br'
      const textCode = option.querySelector('span').innerText;

      // Seleciona os elementos do topo
      const topFlag = selectedLangDisplay.querySelector('.lang-flag');
      const topText = selectedLangDisplay.querySelector('.lang-text');

      // Troca a classe da bandeira (remove a antiga e põe a nova)
      topFlag.className = `lang-flag ${flagClass}`;

      // Troca o texto (PT ou EN)
      topText.innerText = lang.toUpperCase();

      // Fecha o menu
      langSelector.classList.remove('active');
    });
  });

  // Fechar ao clicar fora
  document.addEventListener('click', (e) => {
    if (!langSelector.contains(e.target)) {
      langSelector.classList.remove('active');
    }
  });
}

