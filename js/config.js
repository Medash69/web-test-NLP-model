/**
 * Configuration de l'API NLP Multi-Task
 * Modifiez l'URL de l'API ici si nécessaire
 */

const CONFIG = {
    // URL de l'API déployée sur Azure Container Apps
    API_URL: 'https://nlp-multitask-api.ashywater-496e8508.swedencentral.azurecontainerapps.io',
    
    // Endpoints de l'API
    ENDPOINTS: {
        HEALTH: '/health',
        PREDICT: '/predict',
        PREDICT_BATCH: '/predict/batch'
    },
    
    // Labels d'émotions avec icônes
    EMOTION_ICONS: {
        'Sadness': '😢',
        'Joy': '😊',
        'Love': '❤️',
        'Anger': '😠',
        'Fear': '😨',
        'Surprise': '😲'
    },
    
    // Labels de violence avec icônes
    VIOLENCE_ICONS: {
        'Harmful_Traditional_practice': '⚠️',
        'Physical_violence': '👊',
        'economic_violence': '💰',
        'emotional_violence': '💔',
        'sexual_violence': '🚫',
        'No_Violence': '✅'
    },
    
    // Labels de hate speech avec icônes
    HATE_ICONS: {
        'Hate Speech': '🔴',
        'Offensive Speech': '🟠',
        'Neither': '🟢'
    },
    
    // Couleurs pour les barres de probabilité
    COLORS: {
        primary: '#6366f1',
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444'
    }
};

// Freeze la configuration pour éviter les modifications accidentelles
Object.freeze(CONFIG);
Object.freeze(CONFIG.ENDPOINTS);
Object.freeze(CONFIG.EMOTION_ICONS);
Object.freeze(CONFIG.VIOLENCE_ICONS);
Object.freeze(CONFIG.HATE_ICONS);
Object.freeze(CONFIG.COLORS);
