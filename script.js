// Funcionalidade de Dark/Light Mode

// Obtém o elemento do botão de alternância
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const htmlElement = document.documentElement;
const bodyElement = document.body;

// Define o tema padrão como 'dark' se nenhum for salvo
const DEFAULT_THEME = 'dark';

/**
 * Initializa o tema ao carregar a página
 * Verifica em localStorage ou usa as preferências do sistema
 */
function initializeTheme() {
    // Tenta obter o tema salvo no localStorage
    let savedTheme = localStorage.getItem('theme');

    // Se não houver tema salvo, verifica a preferência do sistema
    if (!savedTheme) {
        // Verifica se o sistema prefere dark mode
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        savedTheme = prefersDark ? 'dark' : 'light';
    }

    // Aplica o tema
    applyTheme(savedTheme);
}

/**
 * Aplica o tema ao corpo da página
 * @param {string} theme - 'dark' ou 'light'
 */
function applyTheme(theme) {
    if (theme === 'light') {
        bodyElement.classList.add('light-mode');
        themeIcon.textContent = '☀️'; // Sol para light mode
        localStorage.setItem('theme', 'light');
    } else {
        bodyElement.classList.remove('light-mode');
        themeIcon.textContent = '🌙'; // Lua para dark mode
        localStorage.setItem('theme', 'dark');
    }
}

/**
 * Alterna entre os temas
 */
function toggleTheme() {
    const isLightMode = bodyElement.classList.contains('light-mode');
    const newTheme = isLightMode ? 'dark' : 'light';
    applyTheme(newTheme);
}

// Event listener para o botão de alternância
themeToggle.addEventListener('click', toggleTheme);

// Detecta mudanças nas preferências do sistema
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
    if (!localStorage.getItem('theme')) {
        const newTheme = event.matches ? 'dark' : 'light';
        applyTheme(newTheme);
    }
});

// Inicializa o tema ao carregar a página
document.addEventListener('DOMContentLoaded', initializeTheme);

// Caso o DOM já esteja carregado (arquivo script carregado após o DOM)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeTheme);
} else {
    initializeTheme();
}
