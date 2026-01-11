# 🌐 NLP Multi-Task Analyzer - Site Web

Interface web moderne pour analyser des textes en utilisant le modèle NLP Multi-Task déployé sur Azure.

![Preview](../img/website-preview.png)

---

## 📋 Table des Matières

1. [Fonctionnalités](#fonctionnalités)
2. [Structure du Projet](#structure-du-projet)
3. [Installation](#installation)
4. [Configuration](#configuration)
5. [Intégration de l'API](#intégration-de-lapi)
6. [Personnalisation](#personnalisation)
7. [Déploiement](#déploiement)

---

## ✨ Fonctionnalités

- **Analyse Multi-Tâches** : Détection simultanée de 3 tâches NLP
  - 😊 **Émotions** : Sadness, Joy, Love, Anger, Fear, Surprise
  - ⚠️ **Violence** : Physique, Émotionnelle, Sexuelle, Économique, Traditionnelle, Aucune
  - 🔴 **Hate Speech** : Hate Speech, Offensive Speech, Neither

- **Interface Moderne** : Design dark mode élégant avec animations fluides
- **Textes d'Exemple** : 6 exemples prédéfinis pour tester rapidement
- **Visualisation** : Barres de progression pour les probabilités
- **Responsive** : Compatible mobile, tablette et desktop
- **Temps Réel** : Vérification automatique de l'état de l'API

---

## 📁 Structure du Projet

```
website/
├── index.html          # Page principale
├── css/
│   └── style.css       # Styles CSS (dark mode)
├── js/
│   ├── config.js       # Configuration de l'API
│   └── app.js          # Logique JavaScript
└── README.md           # Ce fichier
```

---

## 🚀 Installation

### Option 1 : Ouverture Directe

1. Ouvrez simplement `index.html` dans votre navigateur

```powershell
# Windows
start website/index.html

# Mac
open website/index.html

# Linux
xdg-open website/index.html
```

### Option 2 : Serveur Local (Recommandé)

```powershell
# Avec Python
cd website
python -m http.server 3000

# Ouvrir http://localhost:3000
```

```powershell
# Avec Node.js (npx)
npx serve website -p 3000

# Ouvrir http://localhost:3000
```

```powershell
# Avec VS Code Live Server
# 1. Installer l'extension "Live Server"
# 2. Clic droit sur index.html → "Open with Live Server"
```

---

## ⚙️ Configuration

### Fichier `js/config.js`

Ce fichier contient toute la configuration de l'application :

```javascript
const CONFIG = {
    // URL de l'API déployée sur Azure
    API_URL: 'https://nlp-multitask-api.ashywater-496e8508.swedencentral.azurecontainerapps.io',
    
    // Endpoints
    ENDPOINTS: {
        HEALTH: '/health',
        PREDICT: '/predict',
        PREDICT_BATCH: '/predict/batch'
    },
    
    // Icônes pour chaque label
    EMOTION_ICONS: { ... },
    VIOLENCE_ICONS: { ... },
    HATE_ICONS: { ... }
};
```

### Changer l'URL de l'API

Si vous déployez votre propre API, modifiez simplement `API_URL` :

```javascript
API_URL: 'https://votre-api.azurecontainerapps.io',
```

---

## 🔌 Intégration de l'API

### Endpoints Utilisés

| Endpoint | Méthode | Description |
|----------|---------|-------------|
| `/health` | GET | Vérifie l'état de l'API et du modèle |
| `/predict` | POST | Analyse un texte |
| `/predict/batch` | POST | Analyse plusieurs textes |

### Exemple : Appel à `/predict`

```javascript
// Requête
const response = await fetch('https://API_URL/predict', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        text: "I am so happy today!"
    })
});

const result = await response.json();
```

### Structure de la Réponse

```json
{
    "text": "I am so happy today!",
    "emotion": {
        "label": "Joy",
        "confidence": 0.978,
        "probabilities": {
            "Sadness": 0.004,
            "Joy": 0.978,
            "Love": 0.005,
            "Anger": 0.004,
            "Fear": 0.004,
            "Surprise": 0.004
        }
    },
    "violence": {
        "label": "No_Violence",
        "confidence": 0.929,
        "probabilities": { ... }
    },
    "hate": {
        "label": "Neither",
        "confidence": 0.928,
        "probabilities": { ... }
    }
}
```

### Exemple : Health Check

```javascript
const response = await fetch('https://API_URL/health');
const health = await response.json();

// Réponse
{
    "status": "healthy",
    "model_loaded": true,
    "device": "cpu"
}
```

---

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans `css/style.css` via des variables CSS :

```css
:root {
    /* Couleurs principales */
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --primary-light: #a5b4fc;
    
    /* Couleurs de statut */
    --success-color: #10b981;
    --warning-color: #f59e0b;
    --danger-color: #ef4444;
    
    /* Background (dark mode) */
    --bg-primary: #0f172a;
    --bg-secondary: #1e293b;
    --bg-tertiary: #334155;
    
    /* Texte */
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
}
```

### Mode Clair

Pour basculer en mode clair, modifiez les variables de background :

```css
:root {
    --bg-primary: #ffffff;
    --bg-secondary: #f8fafc;
    --bg-tertiary: #e2e8f0;
    --text-primary: #1e293b;
    --text-secondary: #64748b;
}
```

### Ajouter des Exemples de Textes

Dans `index.html`, ajoutez des boutons d'exemple :

```html
<button class="example-btn" data-text="Votre texte ici">
    📝 Mon exemple
</button>
```

---

## 🌍 Déploiement

### Option 1 : GitHub Pages (Gratuit)

1. Créez un repository GitHub
2. Poussez le dossier `website/`
3. Settings → Pages → Source: main branch
4. Votre site sera sur `https://username.github.io/repo-name`

### Option 2 : Netlify (Gratuit)

1. Créez un compte sur [netlify.com](https://netlify.com)
2. Glissez-déposez le dossier `website/`
3. Votre site est en ligne !

### Option 3 : Azure Static Web Apps

```powershell
# Installer Azure Static Web Apps CLI
npm install -g @azure/static-web-apps-cli

# Déployer
cd website
swa deploy --env production
```

### Option 4 : Vercel

```powershell
# Installer Vercel CLI
npm install -g vercel

# Déployer
cd website
vercel
```

---

## 🔧 Intégration dans Votre Projet

### Intégrer l'analyse dans votre propre site

```html
<!-- 1. Incluez le script de configuration -->
<script>
const API_URL = 'https://nlp-multitask-api.ashywater-496e8508.swedencentral.azurecontainerapps.io';
</script>

<!-- 2. Fonction d'analyse -->
<script>
async function analyzeText(text) {
    const response = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
    });
    return await response.json();
}

// Utilisation
analyzeText("Hello world!").then(result => {
    console.log('Émotion:', result.emotion.label);
    console.log('Violence:', result.violence.label);
    console.log('Hate Speech:', result.hate.label);
});
</script>
```

### Widget Intégrable

```html
<!-- Widget d'analyse NLP -->
<div id="nlp-widget">
    <textarea id="nlp-input" placeholder="Entrez votre texte..."></textarea>
    <button onclick="analyze()">Analyser</button>
    <div id="nlp-results"></div>
</div>

<script>
const API = 'https://nlp-multitask-api.ashywater-496e8508.swedencentral.azurecontainerapps.io';

async function analyze() {
    const text = document.getElementById('nlp-input').value;
    const res = await fetch(`${API}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
    });
    const data = await res.json();
    
    document.getElementById('nlp-results').innerHTML = `
        <p>😊 Émotion: ${data.emotion.label} (${(data.emotion.confidence*100).toFixed(1)}%)</p>
        <p>⚠️ Violence: ${data.violence.label} (${(data.violence.confidence*100).toFixed(1)}%)</p>
        <p>🔴 Hate: ${data.hate.label} (${(data.hate.confidence*100).toFixed(1)}%)</p>
    `;
}
</script>
```

---

## 📡 API Reference

### Base URL
```
https://nlp-multitask-api.ashywater-496e8508.swedencentral.azurecontainerapps.io
```

### Endpoints

#### GET `/health`
Vérifie l'état de l'API.

**Réponse:**
```json
{
    "status": "healthy",
    "model_loaded": true,
    "device": "cpu"
}
```

#### POST `/predict`
Analyse un texte.

**Corps de la requête:**
```json
{
    "text": "Votre texte à analyser"
}
```

**Réponse:** Voir structure ci-dessus.

#### POST `/predict/batch`
Analyse plusieurs textes (max 50).

**Corps de la requête:**
```json
{
    "texts": ["Texte 1", "Texte 2", "Texte 3"]
}
```

**Réponse:**
```json
{
    "predictions": [...],
    "count": 3
}
```

---

## 🐛 Dépannage

### L'API ne répond pas

1. Vérifiez que l'API est en ligne : [Health Check](https://nlp-multitask-api.ashywater-496e8508.swedencentral.azurecontainerapps.io/health)
2. Vérifiez les erreurs CORS dans la console du navigateur
3. Vérifiez que l'URL dans `config.js` est correcte

### Erreur CORS

Si vous ouvrez le fichier HTML directement (file://), vous pouvez avoir des erreurs CORS.
**Solution** : Utilisez un serveur local (voir section Installation).

### Le modèle n'est pas chargé

Le modèle peut prendre 30-60 secondes à charger au premier démarrage.
Attendez et réessayez.

---

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.

---

## 🙏 Crédits

- **Modèle** : DeBERTa-v3-base (Microsoft)
- **Framework API** : FastAPI
- **Hébergement** : Azure Container Apps
- **Design** : Inter Font (Google Fonts)

---

*Dernière mise à jour : 10 Janvier 2026*
