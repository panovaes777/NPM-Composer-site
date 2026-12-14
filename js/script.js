// =========================================================
// pkg.guide — небольшой ванильный JS без библиотек
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
  highlightActiveNavLink();
  setupMenu();
  setupForms();
  setupCopyButtons();
  setupGlossarySearch();
  setupBackToTop();
});

/**
 * Подсвечивает в меню ссылку, соответствующую текущей странице.
 */
function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".site-header .nav-link");

  links.forEach(function (link) {
    const linkPage = link.getAttribute("href").split("/").pop();
    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

/**
 * На мобильных после клика по ссылке в раскрытом бургер-меню
 * меню должно закрываться само.
 */
function setupMenu(){
 const button=document.querySelector('.navbar-toggler'), menu=document.getElementById('navMenu');
 if(!button||!menu)return;
 const close=()=>{menu.classList.remove('show');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Открыть меню');};
 button.addEventListener('click',()=>{const open=menu.classList.toggle('show');button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');});
 menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){close();button.focus();}});
}
function setupForms(){
 document.querySelectorAll('form').forEach(form=>{
 const status=document.createElement('p');status.className='form-status';status.setAttribute('role','status');form.append(status);
 form.addEventListener('submit',e=>{e.preventDefault();if(form.reportValidity())status.textContent='Данные проверены. Это учебная форма, отправка не выполняется.';});
 });
}
/**
 * Кнопки "Скопировать" у терминальных блоков с командами.
 * Каждый .term имеет кнопку .term__copy и текст команды в pre[data-command].
 */
function setupCopyButtons() {
  const buttons = document.querySelectorAll(".term__copy");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const term = button.closest(".term");
      const pre = term.querySelector("pre");
      const text = pre.textContent.trim();

      Promise.resolve().then(() => { if (!navigator.clipboard) throw new Error("Clipboard unavailable"); return navigator.clipboard.writeText(text); }).then(function () {
        const original = button.textContent;
        button.textContent = "Скопировано";
        button.classList.add("is-copied");
        setTimeout(function () {
          button.textContent = original;
          button.classList.remove("is-copied");
        }, 1500);
      }).catch(function () {
        button.textContent = "Не удалось скопировать";
      });
    });
  });
}

/**
 * Поиск-фильтр по глоссарию (страница glossary.html).
 * Поле ввода #glossarySearch фильтрует .glossary__term по тексту термина.
 */
function setupGlossarySearch() {
  const input = document.getElementById("glossarySearch");
  const terms = document.querySelectorAll(".glossary__term");
  if (!input || !terms.length) return;

  input.addEventListener("input", function () {
    const query = input.value.trim().toLowerCase();

    terms.forEach(function (term) {
      const word = term.querySelector(".glossary__word").textContent.toLowerCase();
      const def = term.querySelector(".glossary__def").textContent.toLowerCase();
      const match = word.includes(query) || def.includes(query);
      term.style.display = match ? "" : "none";
    });
  });
}

/**
 * Кнопка "наверх": появляется после прокрутки.
 */
function setupBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
      button.classList.add("is-visible");
    } else {
      button.classList.remove("is-visible");
    }
  });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
