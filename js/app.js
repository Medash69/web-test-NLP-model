/**
 * NLP Multi-Task Analyzer - Application JavaScript
 * Gère l'interaction avec l'API et l'affichage des résultats
 */

// ===================================================================
// DOM Elements
// ===================================================================

const elements = {
    textInput: document.getElementById('text-input'),
    charCount: document.getElementById('char-count'),
    analyzeBtn: document.getElementById('analyze-btn'),
    clearBtn: document.getElementById('clear-btn'),
    statusBadge: document.getElementById('status-badge'),
    resultsSection: document.getElementById('results-section'),
    loadingState: document.getElementById('loading-state'),
    resultsGrid: document.getElementById('results-grid'),
    analyzedText: document.getElementById('analyzed-text'),
    analyzedTextContent: document.getElementById('analyzed-text-content'),
    
    // Result elements
    emotionLabel: document.getElementById('emotion-label'),
    emotionConfidence: document.getElementById('emotion-confidence'),
    emotionProbs: document.getElementById('emotion-probs'),
    
    violenceLabel: document.getElementById('violence-label'),
    violenceConfidence: document.getElementById('violence-confidence'),
    violenceProbs: document.getElementById('violence-probs'),
    
    hateLabel: document.getElementById('hate-label'),
    hateConfidence: document.getElementById('hate-confidence'),
    hateProbs: document.getElementById('hate-probs')
};

// ===================================================================
// API Functions
// ===================================================================

/**
 * Vérifie l'état de santé de l'API
 */
async function checkApiHealth() {
    try {
        const response = await fetch(`${CONFIG.API_URL}${CONFIG.ENDPOINTS.HEALTH}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            updateStatusBadge(true, data.model_loaded);
            return true;
        }
        
        updateStatusBadge(false);
        return false;
    } catch (error) {
        console.error('Erreur de connexion à l\'API:', error);
        updateStatusBadge(false);
        return false;
    }
}

/**
 * Met à jour le badge de statut
 */
function updateStatusBadge(isOnline, modelLoaded = false) {
    if (isOnline && modelLoaded) {
        elements.statusBadge.textContent = '🟢 En ligne';
        elements.statusBadge.classList.add('online');
        elements.statusBadge.classList.remove('offline');
    } else if (isOnline) {
        elements.statusBadge.textContent = '🟡 Modèle en chargement';
        elements.statusBadge.classList.remove('online', 'offline');
    } else {
        elements.statusBadge.textContent = '🔴 Hors ligne';
        elements.statusBadge.classList.add('offline');
        elements.statusBadge.classList.remove('online');
    }
}

/**
 * Analyse un texte via l'API
 */
async function analyzeText(text) {
    const response = await fetch(`${CONFIG.API_URL}${CONFIG.ENDPOINTS.PREDICT}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: JSON.stringify({ text: text })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Erreur lors de l\'analyse');
    }
    
    return await response.json();
}

// ===================================================================
// UI Functions
// ===================================================================

/**
 * Affiche l'état de chargement
 */
function showLoading() {
    elements.resultsSection.classList.add('visible');
    elements.loadingState.classList.add('visible');
    elements.resultsGrid.classList.add('hidden');
    elements.analyzedText.classList.remove('visible');
    elements.analyzeBtn.disabled = true;
}

/**
 * Cache l'état de chargement
 */
function hideLoading() {
    elements.loadingState.classList.remove('visible');
    elements.resultsGrid.classList.remove('hidden');
    elements.analyzeBtn.disabled = false;
}

/**
 * Affiche les résultats
 */
function displayResults(results) {
    // Emotion
    elements.emotionLabel.textContent = `${CONFIG.EMOTION_ICONS[results.emotion.label] || ''} ${results.emotion.label}`;
    elements.emotionConfidence.textContent = `${(results.emotion.confidence * 100).toFixed(1)}%`;
    displayProbabilities(elements.emotionProbs, results.emotion.probabilities, CONFIG.EMOTION_ICONS);
    
    // Violence
    const violenceLabel = formatLabel(results.violence.label);
    elements.violenceLabel.textContent = `${CONFIG.VIOLENCE_ICONS[results.violence.label] || ''} ${violenceLabel}`;
    elements.violenceConfidence.textContent = `${(results.violence.confidence * 100).toFixed(1)}%`;
    displayProbabilities(elements.violenceProbs, results.violence.probabilities, CONFIG.VIOLENCE_ICONS);
    
    // Hate Speech
    elements.hateLabel.textContent = `${CONFIG.HATE_ICONS[results.hate.label] || ''} ${results.hate.label}`;
    elements.hateConfidence.textContent = `${(results.hate.confidence * 100).toFixed(1)}%`;
    displayProbabilities(elements.hateProbs, results.hate.probabilities, CONFIG.HATE_ICONS);
    
    // Analyzed text
    elements.analyzedTextContent.textContent = results.text;
    elements.analyzedText.classList.add('visible');
}

/**
 * Affiche les barres de probabilité
 */
function displayProbabilities(container, probabilities, icons) {
    container.innerHTML = '';
    
    // Trier par probabilité décroissante
    const sorted = Object.entries(probabilities).sort((a, b) => b[1] - a[1]);
    
    sorted.forEach(([label, prob]) => {
        const percentage = (prob * 100).toFixed(1);
        const icon = icons[label] || '';
        const formattedLabel = formatLabel(label);
        
        const html = `
            <div class="prob-item">
                <span class="prob-label">${icon} ${formattedLabel}</span>
                <div class="prob-bar-container">
                    <div class="prob-bar" style="width: ${percentage}%"></div>
                </div>
                <span class="prob-value">${percentage}%</span>
            </div>
        `;
        
        container.insertAdjacentHTML('beforeend', html);
    });
}

/**
 * Formate un label (remplace underscores, capitalise)
 */
function formatLabel(label) {
    return label
        .replace(/_/g, ' ')
        .replace(/\b\w/g, l => l.toUpperCase());
}

/**
 * Efface les résultats et le texte
 */
function clearAll() {
    elements.textInput.value = '';
    elements.charCount.textContent = '0';
    elements.resultsSection.classList.remove('visible');
    elements.analyzedText.classList.remove('visible');
}

/**
 * Affiche une erreur
 */
function showError(message) {
    alert(`❌ Erreur: ${message}`);
    hideLoading();
}

// ===================================================================
// Event Handlers
// ===================================================================

/**
 * Gère le clic sur le bouton Analyser
 */
async function handleAnalyze() {
    const text = elements.textInput.value.trim();
    
    if (!text) {
        alert('⚠️ Veuillez entrer un texte à analyser');
        return;
    }
    
    showLoading();
    
    try {
        const results = await analyzeText(text);
        hideLoading();
        displayResults(results);
    } catch (error) {
        showError(error.message);
    }
}

/**
 * Gère le clic sur un exemple de texte
 */
function handleExampleClick(event) {
    const text = event.target.dataset.text;
    if (text) {
        elements.textInput.value = text;
        elements.charCount.textContent = text.length;
    }
}

/**
 * Met à jour le compteur de caractères
 */
function updateCharCount() {
    elements.charCount.textContent = elements.textInput.value.length;
}

// ===================================================================
// Initialization
// ===================================================================

/**
 * Initialise l'application
 */
function init() {
    // Event listeners
    elements.analyzeBtn.addEventListener('click', handleAnalyze);
    elements.clearBtn.addEventListener('click', clearAll);
    elements.textInput.addEventListener('input', updateCharCount);
    
    // Raccourci clavier (Ctrl+Enter pour analyser)
    elements.textInput.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.key === 'Enter') {
            handleAnalyze();
        }
    });
    
    // Example buttons
    document.querySelectorAll('.example-btn').forEach(btn => {
        btn.addEventListener('click', handleExampleClick);
    });
    
    // Vérifier l'état de l'API au chargement
    checkApiHealth();
    
    // Vérifier l'état de l'API toutes les 30 secondes
    setInterval(checkApiHealth, 30000);
    
    console.log('🚀 NLP Multi-Task Analyzer initialisé');
    console.log(`📡 API URL: ${CONFIG.API_URL}`);
}

// Lancer l'initialisation au chargement de la page
document.addEventListener('DOMContentLoaded', init);
