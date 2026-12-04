
/* ========================================
   readio — Official Website
   Main JavaScript
======================================== */

document.addEventListener("DOMContentLoaded", () => {
    const languageButton = document.getElementById("language-toggle");
    const themeButton = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const menuButton = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const yearElement = document.getElementById("current-year");

    // Current year
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // ========================================
    // Language translations
    // ========================================

    const translations = {
        pt: {
            seo_title: "readio — Biblioteca Rust para Terminal I/O",
            seo_description: "Biblioteca Rust leve para ler, validar e processar entradas do utilizador no terminal. Simplifica a entrada de dados com funções práticas e componentes de terminal.",
            nav_features: "Funcionalidades",
            nav_installation: "Instalação",
            nav_examples: "Exemplos",
            nav_docs: "Documentação",

            hero_badge: "Biblioteca Rust · Open Source",
            hero_title_1: "Simplifica a entrada.",
            hero_title_2: "Controla o terminal.",
            hero_description:
                "Uma biblioteca Rust leve e prática para ler, validar e apresentar dados no terminal. Menos código repetitivo, mais produtividade.",
            hero_cta: "Começar agora →",
            hero_docs: "Consultar documentação",

            features_eyebrow: "FUNCIONALIDADES",
            features_title: "Tudo o que precisas no terminal.",
            features_description:
                "Ferramentas simples para construir aplicações de linha de comandos melhores.",

            feature_input_title: "Entrada de dados",
            feature_input_description:
                "Lê texto, números inteiros, valores decimais e tipos personalizados.",
            feature_validation_title: "Validação",
            feature_validation_description:
                "Valida entradas e solicita novamente quando os dados não são válidos.",
            feature_styles_title: "Cores e estilos",
            feature_styles_description:
                "Apresenta mensagens com cores, estilos e indicadores visuais ANSI.",
            feature_spinner_title: "Spinner e progresso",
            feature_spinner_description:
                "Mostra indicadores de carregamento e barras de progresso.",
            feature_table_title: "Tabelas",
            feature_table_description:
                "Organiza dados em tabelas com alinhamento de colunas.",
            feature_menu_title: "Menus e teclado",
            feature_menu_description:
                "Cria menus interativos e captura teclas como setas, Enter e Escape.",

            install_eyebrow: "INSTALAÇÃO",
            install_title: "Começa em poucos segundos.",
            install_description:
                "Adiciona o readio ao teu projeto Rust e começa a desenvolver.",
            copy: "Copiar",
            copied: "Copiado!",
            install_note: "Ou consulta o pacote diretamente no",

            examples_eyebrow: "EXEMPLOS",
            examples_title: "Código simples. Resultados claros.",
            examples_description:
                "Uma API intuitiva para as tarefas mais comuns de entrada e saída.",
            examples_link: "Explorar todos os exemplos →",

            project_eyebrow: "OPEN SOURCE",
            project_title: "Construído para a comunidade Rust.",
            project_description:
                "O readio é um projeto de código aberto. Consulta o código, acompanha o desenvolvimento e contribui para a sua evolução.",

            footer_text: "Feito com Rust e dedicação à comunidade."
        },

        en: {
            seo_title: "readio — Rust Terminal I/O Library",
            seo_description:
                "A lightweight Rust library for reading, validating and processing user input in the terminal. Simplify console input with practical functions and terminal components.",
            nav_features: "Features",
            nav_installation: "Installation",
            nav_examples: "Examples",
            nav_docs: "Documentation",

            hero_badge: "Rust Library · Open Source",
            hero_title_1: "Simplify input.",
            hero_title_2: "Control the terminal.",
            hero_description:
                "A lightweight and practical Rust library for reading, validating and displaying terminal input. Less repetitive code, more productivity.",
            hero_cta: "Get started →",
            hero_docs: "Read documentation",

            features_eyebrow: "FEATURES",
            features_title: "Everything you need in the terminal.",
            features_description:
                "Simple tools for building better command-line applications.",

            feature_input_title: "Input handling",
            feature_input_description:
                "Read text, integers, floating-point numbers and custom types.",
            feature_validation_title: "Validation",
            feature_validation_description:
                "Validate input and prompt again whenever the data is invalid.",
            feature_styles_title: "Colors and styles",
            feature_styles_description:
                "Display messages with colors, styles and ANSI visual indicators.",
            feature_spinner_title: "Spinner and progress",
            feature_spinner_description:
                "Display loading indicators and progress bars.",
            feature_table_title: "Tables",
            feature_table_description:
                "Organize data into tables with column alignment.",
            feature_menu_title: "Menus and keyboard",
            feature_menu_description:
                "Create interactive menus and capture keys such as arrows, Enter and Escape.",

            install_eyebrow: "INSTALLATION",
            install_title: "Get started in seconds.",
            install_description:
                "Add readio to your Rust project and start building.",
            copy: "Copy",
            copied: "Copied!",
            install_note: "Or find the package directly on",

            examples_eyebrow: "EXAMPLES",
            examples_title: "Simple code. Clear results.",
            examples_description:
                "An intuitive API for common input and output tasks.",
            examples_link: "Explore all examples →",

            project_eyebrow: "OPEN SOURCE",
            project_title: "Built for the Rust community.",
            project_description:
                "readio is an open-source project. Explore the code, follow development and contribute to its evolution.",

            footer_text: "Made with Rust and dedication to the community."
        }
    };

    // ========================================
    // Language management
    // ========================================

    let currentLanguage = window.location.pathname.includes("/en/") ? "en" : "pt";

    function updateLanguage(language) {
        currentLanguage = language;

        document.documentElement.lang = language;

        document.title = translations[language].seo_title;

        const description = document.querySelector('meta[name="description"]');

        if (description) {
            description.setAttribute(
                "content",
                translations[language].seo_description
            );
        }

        document.querySelectorAll("[data-i18n]").forEach((element) => {
            const key = element.dataset.i18n;
            const translation = translations[language][key];

            if (translation) {
                element.textContent = translation;
            }
        });

        document.querySelectorAll("[data-doc-link]").forEach((link) => {
            link.setAttribute(
                "href",
                language === "pt" ? "docs/pt/book/" : "../docs/en/book/"
            );
        });

        languageButton.textContent = language.toUpperCase();

        try {
            localStorage.setItem("readio-language", language);
        } catch {
            // The website still works without local storage.
        }
    }

    if (languageButton) {
        languageButton.addEventListener("click", () => {
            const nextUrl = currentLanguage === "pt"
                ? "en/"
                : "../";

            window.location.href = nextUrl;
        });
    }

    updateLanguage(currentLanguage);

    // ========================================
    // Theme management
    // ========================================

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem("readio-theme");

            if (saved === "dark" || saved === "light") {
                return saved;
            }
        } catch {
            // Ignore unavailable local storage.
        }

        return "light";
    }

    function updateTheme(theme) {
        document.documentElement.dataset.theme = theme;

        if (themeIcon) {
            themeIcon.textContent = theme === "dark" ? "☀" : "☾";
        }

        if (themeButton) {
            themeButton.setAttribute(
                "aria-label",
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            );
        }

        try {
            localStorage.setItem("readio-theme", theme);
        } catch {
            // The theme still works without local storage.
        }
    }

    let currentTheme = getSavedTheme();

    updateTheme(currentTheme);

    if (themeButton) {
        themeButton.addEventListener("click", () => {
            currentTheme = currentTheme === "light" ? "dark" : "light";
            updateTheme(currentTheme);
        });
    }

    // ========================================
    // Mobile navigation
    // ========================================

    function closeMenu() {
        if (!menuButton || !navLinks) return;

        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    }

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", () => {
            const isOpen = navLinks.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 850) {
                closeMenu();
            }
        });
    }

    // ========================================
    // Copy code buttons
    // ========================================

    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);

        textarea.select();

        const copied = document.execCommand("copy");

        textarea.remove();

        if (!copied) {
            throw new Error("Copy operation failed.");
        }
    }

    document.querySelectorAll("[data-copy]").forEach((button) => {
        button.addEventListener("click", async () => {
            const originalText = translations[currentLanguage].copy;

            try {
                await copyText(button.dataset.copy);

                button.textContent = translations[currentLanguage].copied;

                button.disabled = true;

                setTimeout(() => {
                    button.textContent = translations[currentLanguage].copy;
                    button.disabled = false;
                }, 1600);
            } catch (error) {
                console.error("Unable to copy text:", error);
                button.textContent = "Error";
            }
        });
    });
});
