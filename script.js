// Elements
const patternsListEl = document.getElementById('patternsList');
const searchInput = document.getElementById('searchInput');
const welcomeMessage = document.getElementById('welcomeMessage');
const patternContent = document.getElementById('patternContent');
const runDemoBtn = document.getElementById('runDemoBtn');
const clearConsoleBtn = document.getElementById('clearConsoleBtn');
const consoleOutput = document.getElementById('consoleOutput');
const currentPatternTitle = document.getElementById('currentPatternTitle');
const currentPatternCategory = document.getElementById('currentPatternCategory');
const patternDescription = document.getElementById('patternDescription');
const patternAnalogy = document.getElementById('patternAnalogy');
const codeBlock = document.getElementById('codeBlock');
const tabBtns = document.querySelectorAll('.tab-btn');

let currentPattern = null;
let currentCodeView = 'implementation'; // 'implementation' or 'usage'

// Initialize
function init() {
    renderList();

    // Event Listeners
    searchInput.addEventListener('input', (e) => renderList(e.target.value));
    runDemoBtn.addEventListener('click', runCurrentCode);
    clearConsoleBtn.addEventListener('click', clearConsole);

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update view state
            currentCodeView = btn.dataset.tab;
            updateCodeView();
        });
    });
}

// Render the sidebar list
function renderList(filter = "") {
    patternsListEl.innerHTML = "";

    const filtered = patterns.filter(p =>
        p.name.toLowerCase().includes(filter.toLowerCase()) ||
        p.category.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(p => {
        const item = document.createElement('div');
        item.className = `pattern-item ${currentPattern?.id === p.id ? 'active' : ''}`;
        item.onclick = () => selectPattern(p);

        item.innerHTML = `
            <span class="pattern-name">${p.name}</span>
            <span class="pattern-category">${p.category}</span>
        `;
        patternsListEl.appendChild(item);
    });
}

// Select and load a pattern
function selectPattern(pattern) {
    currentPattern = pattern;

    // Update Sidebar visual state
    document.querySelectorAll('.pattern-item').forEach(el => el.classList.remove('active'));
    renderList(searchInput.value); // Re-render to update active class accurately or just hack it 

    // Hide welcome, show content
    welcomeMessage.classList.add('hidden');
    welcomeMessage.classList.remove('welcome-active'); // Helper class handling
    patternContent.classList.remove('hidden');

    // Update Content
    currentPatternTitle.textContent = pattern.name;
    currentPatternCategory.textContent = pattern.category;
    patternDescription.textContent = pattern.description;
    patternAnalogy.textContent = pattern.analogy;

    updateCodeView();
    clearConsole();
    logToConsole("// Prêt à exécuter.", "info");
}

function updateCodeView() {
    if (!currentPattern) return;

    let codeToShow = "";
    if (currentCodeView === 'implementation') {
        codeToShow = currentPattern.code;
    } else {
        codeToShow = currentPattern.usage;
    }

    // Simple naive syntax highlighting logic for display
    codeBlock.innerHTML = syntaxHighlight(codeToShow);
}

// Run the code
function runCurrentCode() {
    if (!currentPattern) return;

    logToConsole("--- DÉBUT EXÉCUTION ---", "info");

    // Combine implementation and usage to run them together
    const fullCode = `
        try {
            ${currentPattern.code}
            
            // Separation
            
            ${currentPattern.usage}
        } catch (e) {
            console.error(e);
        }
    `;

    // Create a sandbox console
    const sandboxConsole = {
        log: (...args) => {
            const output = args.map(arg =>
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
            ).join(' ');
            logToConsole(output);
        },
        error: (msg) => logToConsole("Erreur: " + msg, "error"),
        warn: (msg) => logToConsole("Attention: " + msg, "info")
    };

    try {
        // Use Function constructor to run code with injected console
        // We override the global 'console' inside the function scope with our sandboxConsole
        const run = new Function('console', fullCode);
        run(sandboxConsole);
    } catch (e) {
        logToConsole("Erreur système: " + e.message, "error");
    }
}

// Helper: Custom Console Output
function logToConsole(message, type = "normal") {
    const line = document.createElement('div');
    line.className = `console-line ${type}`;
    line.textContent = `> ${message}`;
    consoleOutput.appendChild(line);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

function clearConsole() {
    consoleOutput.innerHTML = "";
}

// Helper: Minimal Syntax Highlighting
// Helper: Minimal Syntax Highlighting
function syntaxHighlight(code) {
    // 0. Escape HTML first (Crucial)
    code = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Placeholders for protected content
    const placeholders = [];
    const save = (content) => {
        placeholders.push(content);
        return `___PH${placeholders.length - 1}___`;
    };

    // 1. Strings (Protect)
    // Note: This regex is simple and might struggle with escaped quotes, but suffices for this educational content
    code = code.replace(/(['"`])(.*?)\1/g, (match) => save(`<span class="str">${match}</span>`));

    // 2. Comments (Protect)
    code = code.replace(/(\/\/.*)/g, (match) => save(`<span class="comment">${match}</span>`));

    // 3. Keywords
    const keywords = /\b(class|constructor|const|let|var|function|return|if|else|new|this|static|for|while|try|catch|extends)\b/g;
    code = code.replace(keywords, '<span class="kw">$1</span>');

    // 4. Numbers
    code = code.replace(/\b(\d+)\b/g, '<span class="num">$1</span>');

    // 5. Console
    code = code.replace(/\b(console)\b/g, '<span class="built">$1</span>');

    // 6. Restore Content
    code = code.replace(/___PH(\d+)___/g, (_, i) => placeholders[i]);

    return code;
}

// Start
init();
