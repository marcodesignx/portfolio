/* =========================================================
   MARCO DESIGNX - LANGUAGE SWITCHER
   Dicionario central PT-BR / EN-US
   ========================================================= */

const TRANSLATIONS = {
    pt: {
        "meta.title": "Marco DesignX | Design Digital",

        "nav.services": "Serviços",
        "nav.about": "Sobre",
        "nav.contact": "Contato",

        "hero.kicker": "DESIGN GRÁFICO & DIGITAL",
        "hero.title": "IDEIAS QUE<br>GANHAM <span>FORMA.</span>",
        "hero.description": "Design visual estratégico para marcas, empresas e negócios que querem se destacar.",
        "hero.cta": "CONHEÇA MEU TRABALHO →",

        "works.kicker": "PORTFÓLIO / 2026",
        "works.title": "PROJETOS<br><span>EM FOCO.</span>",
        "works.description": "Uma seleção de projetos visuais para marcas e negócios.",

        "project.branding.title": "Branding & Identidade Visual",
        "project.branding.tags": "ESTRATÉGIA / IDENTIDADE / DESIGN",
        "project.social.title": "Social Media Design",
        "project.social.tags": "CAMPANHAS / CONTEÚDO DIGITAL",
        "project.ecommerce.title": "E-commerce Design",
        "project.ecommerce.tags": "PRODUTOS / CATÁLOGOS / VISUAL",

        "about.kicker": "SOBRE / O DESIGNER",
        "about.title": "DESIGN COM<br><span>INTENÇÃO.</span>",
        "about.p1": "Sou Marco, designer gráfico e digital. Traduzo marcas em imagens que comunicam antes de qualquer palavra: identidade visual, social media e design para e-commerce.",
        "about.p2": "Cada projeto começa pela estratégia e termina no detalhe. O objetivo é sempre o mesmo: fazer o seu negócio ser reconhecido e lembrado.",
        "about.item1": "Identidade visual & branding",
        "about.item2": "Social media & campanhas",
        "about.item3": "E-commerce & catálogos",
        "about.link": "VAMOS CONVERSAR →",

        "contact.kicker": "CONTATO / DISPONÍVEL PARA PROJETOS",
        "contact.title": "TEM UM PROJETO<br>EM <span>MENTE?</span>",
        "contact.text": "Conte a ideia, o prazo e o que a marca precisa comunicar. Respondo com um caminho claro para tirar o projeto do papel.",
        "contact.cta": "ENTRAR EM CONTATO →",

        "social.linkedin": "LinkedIn (abre em nova aba)",
        "social.instagram": "Instagram (abre em nova aba)",

        "toTop.label": "Voltar ao topo",

        "lang.label": "Idioma / Language"
    },

    en: {
        "meta.title": "Marco DesignX | Digital Design",

        "nav.services": "Services",
        "nav.about": "About",
        "nav.contact": "Contact",

        "hero.kicker": "GRAPHIC & DIGITAL DESIGN",
        "hero.title": "IDEAS THAT<br>TAKE <span>SHAPE.</span>",
        "hero.description": "Strategic visual design for brands, companies and businesses that want to stand out.",
        "hero.cta": "SEE MY WORK →",

        "works.kicker": "PORTFOLIO / 2026",
        "works.title": "SELECTED <span>WORKS.</span>",
        "works.description": "A selection of visual projects for brands and businesses.",

        "project.branding.title": "Branding & Visual Identity",
        "project.branding.tags": "STRATEGY / IDENTITY / DESIGN",
        "project.social.title": "Social Media Design",
        "project.social.tags": "CAMPAIGNS / DIGITAL CONTENT",
        "project.ecommerce.title": "E-commerce Design",
        "project.ecommerce.tags": "PRODUCTS / CATALOGS / VISUAL",

        "about.kicker": "ABOUT / THE DESIGNER",
        "about.title": "DESIGN WITH<br><span>INTENT.</span>",
        "about.p1": "I'm Marco, a graphic and digital designer. I turn brands into images that communicate before any words: visual identity, social media and e-commerce design.",
        "about.p2": "Every project starts with strategy and ends in the detail. The goal is always the same: to make your business recognized and remembered.",
        "about.item1": "Visual identity & branding",
        "about.item2": "Social media & campaigns",
        "about.item3": "E-commerce & catalogs",
        "about.link": "LET'S TALK →",

        "contact.kicker": "CONTACT / AVAILABLE FOR PROJECTS",
        "contact.title": "HAVE A PROJECT<br>IN <span>MIND?</span>",
        "contact.text": "Tell me the idea, the timeline and what the brand needs to communicate. I'll reply with a clear path to bring the project to life.",
        "contact.cta": "GET IN TOUCH →",

        "social.linkedin": "LinkedIn (opens in a new tab)",
        "social.instagram": "Instagram (opens in a new tab)",

        "toTop.label": "Back to top",

        "lang.label": "Idioma / Language"
    }
};

const STORAGE_KEY = "marcodesignx-lang";
const DEFAULT_LANG = "en";
const SUPPORTED = ["pt", "en"];

/* Idioma salvo ou detectado pelo navegador */
function getInitialLanguage() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (SUPPORTED.includes(saved)) {
            return saved;
        }
    } catch (error) {
        /* localStorage indisponivel: segue para deteccao do navegador */
    }

    const browserLang =
        (navigator.languages && navigator.languages[0]) ||
        navigator.language ||
        "";

    return browserLang.toLowerCase().startsWith("pt") ? "pt" : DEFAULT_LANG;
}

/* Aplica o dicionario na pagina inteira */
function applyLanguage(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];

    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en-US";
    document.title = dict["meta.title"];

    document.querySelectorAll("[data-i18n]").forEach(function (element) {
        const key = element.dataset.i18n;
        if (dict[key] !== undefined) {
            element.textContent = dict[key];
        }
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (element) {
        const key = element.dataset.i18nHtml;
        if (dict[key] !== undefined) {
            element.innerHTML = dict[key];
        }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (element) {
        const key = element.dataset.i18nAria;
        if (dict[key] !== undefined) {
            element.setAttribute("aria-label", dict[key]);
        }
    });

    document.querySelectorAll(".lang-btn").forEach(function (button) {
        const isActive = button.dataset.lang === lang;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    const group = document.querySelector(".lang-switch");
    if (group) {
        group.setAttribute("aria-label", dict["lang.label"]);
    }
}

function setLanguage(lang) {
    if (!SUPPORTED.includes(lang)) {
        return;
    }

    applyLanguage(lang);

    try {
        localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
        /* preferencia nao salva, troca continua valendo nesta visita */
    }
}

document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(getInitialLanguage());

    document.querySelectorAll(".lang-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            setLanguage(button.dataset.lang);
        });
    });
});


/* =========================================================
   ANIMACOES E INTERACOES
   Revelacao por scroll, entrada do cabecalho e parallax.
   ========================================================= */

(function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    document.documentElement.classList.add("has-motion");

    const revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
    const hero = document.querySelector(".hero");
    let ticking = false;

    function revealVisibleItems() {
        const viewportHeight = window.innerHeight;

        revealItems.forEach(function (item) {
            if (item.classList.contains("is-revealed")) {
                return;
            }

            const rect = item.getBoundingClientRect();

            if (rect.top < viewportHeight * 0.9) {
                item.classList.add("is-revealed");
            }
        });
    }

    /* Parallax sutil nas formas decorativas do hero */
    function updateParallax() {
        if (!hero) {
            return;
        }

        if (window.innerWidth <= 768) {
            hero.style.removeProperty("--hero-parallax");
            return;
        }

        const offset = Math.min(window.scrollY, hero.offsetHeight);
        hero.style.setProperty("--hero-parallax", (offset * 0.16).toFixed(1) + "px");
    }

    function onScroll() {
        if (ticking) {
            return;
        }

        ticking = true;

        window.requestAnimationFrame(function () {
            revealVisibleItems();
            updateParallax();
            ticking = false;
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
            revealVisibleItems();
            updateParallax();
        });
    });
})();



/* =========================================================
   VOLTAR AO TOPO - MAGNETIC MOTION
   Botao flutuante com aparecimento apos 400px de rolagem
   e leve atracao magnetica ao cursor.
   ========================================================= */

(function () {
    const button = document.getElementById("toTop");

    if (!button) {
        return;
    }

    const SHOW_AFTER = 400;
    const REACH = 130;
    const PULL = 0.24;
    const MAX_PULL = 10;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const heading = document.querySelector("main h1");
    let ticking = false;
    let pendingFocus = false;
    let magnetFrame = 0;
    let point = null;
    let pressTimer = 0;

    /* O botao se desloca de leve na direcao do cursor */
    function resetMagnet() {
        button.style.setProperty("--mx", "0px");
        button.style.setProperty("--my", "0px");
        button.style.setProperty("--ms", "1");
    }

    function applyMagnet() {
        magnetFrame = 0;

        if (!point || !button.classList.contains("is-visible")) {
            return;
        }

        const rect = button.getBoundingClientRect();
        const dx = point.clientX - (rect.left + rect.width / 2);
        const dy = point.clientY - (rect.top + rect.height / 2);
        const distance = Math.sqrt(dx * dx + dy * dy);
        const outside = Math.max(0, distance - rect.width / 2);
        const falloff = 1 - Math.min(1, outside / REACH);

        if (falloff <= 0) {
            resetMagnet();
            return;
        }

        /* Queda suave: resposta forte perto, nula no limite */
        const strength = falloff * falloff;
        const offsetX = Math.max(-MAX_PULL, Math.min(MAX_PULL, dx * PULL));
        const offsetY = Math.max(-MAX_PULL, Math.min(MAX_PULL, dy * PULL));

        button.style.setProperty("--mx", (offsetX * strength).toFixed(2) + "px");
        button.style.setProperty("--my", (offsetY * strength).toFixed(2) + "px");
        button.style.setProperty("--ms", (1 + 0.055 * strength).toFixed(3));
    }

    function onPointerMove(event) {
        if (event.pointerType !== "mouse" || reduceMotion.matches) {
            return;
        }

        point = event;

        if (!magnetFrame) {
            magnetFrame = window.requestAnimationFrame(applyMagnet);
        }
    }

    function releaseMagnet() {
        point = null;
        resetMagnet();
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", releaseMagnet);
    window.addEventListener("blur", releaseMagnet);

    function updateVisibility() {
        button.classList.toggle("is-visible", window.scrollY > SHOW_AFTER);

        if (pendingFocus && window.scrollY <= 2) {
            pendingFocus = false;

            if (heading) {
                heading.focus({ preventScroll: true });
            }
        }
    }

    function onScroll() {
        if (point) {
            releaseMagnet();
        }

        if (reduceMotion.matches) {
            updateVisibility();
            return;
        }

        if (ticking) {
            return;
        }

        ticking = true;

        window.requestAnimationFrame(function () {
            updateVisibility();
            ticking = false;
        });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("load", updateVisibility);
    updateVisibility();

    button.addEventListener("click", function () {
        const instant = reduceMotion.matches;

        if (!instant) {
            button.classList.remove("is-pressing");
            void button.offsetWidth;
            button.classList.add("is-pressing");

            window.clearTimeout(pressTimer);
            pressTimer = window.setTimeout(function () {
                button.classList.remove("is-pressing");
            }, 560);
        }

        window.scrollTo({
            top: 0,
            behavior: instant ? "auto" : "smooth"
        });

        if (!heading) {
            return;
        }

        if (instant) {
            heading.focus({ preventScroll: true });
            return;
        }

        /* O foco muda ao chegar ao topo, sem interromper a rolagem */
        pendingFocus = true;
    });
})();
