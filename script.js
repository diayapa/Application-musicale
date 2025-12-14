// =================================================================
// 1. SÉLECTION DES ÉLÉMENTS DU DOM
// =================================================================
const searchInput = document.getElementById('search-input');
const searchButton = document.getElementById('search-button');
const resultsGrid = document.getElementById('results-grid');
const audioPlayer = document.getElementById('audio-player');
const currentTrackInfo = document.getElementById('current-track-info');

// =================================================================
// 2. CONSTANTES DE L'API DEEZER
// =================================================================

// Endpoint de recherche Deezer. Nous utilisons JSONP pour contourner CORS.
const DEEZER_API_SEARCH_URL = 'https://api.deezer.com/search?q=';

// =================================================================
// 3. FONCTIONS D'AFFICHAGE ET MANIPULATION DU DOM
// =================================================================

/**
 * Génère le HTML pour une seule carte de piste musicale.
 * @param {Object} track - L'objet piste (track) de l'API Deezer.
 * @returns {string} Le code HTML de la carte.
 */
function createTrackCard(track) {
    // Utilisation de l'attribut data-preview pour stocker l'URL d'aperçu pour la lecture
    return `
        <div class="track-card" 
             data-preview="${track.preview}" 
             data-title="${track.title}"
             data-artist="${track.artist.name}">
            
            <img 
                src="${track.album.cover_medium}" 
                alt="Pochette de ${track.title}" 
                class="card-image"
            >
            <div class="card-info">
                <h3>${track.title}</h3>
                <p>Artiste : ${track.artist.name}</p>
                <p>Album : ${track.album.title}</p>
            </div>
        </div>
    `;
}

/**
 * Met à jour le message d'état dans la grille.
 * @param {string} message - Le message à afficher.
 * @param {string} className - Classe CSS à appliquer (e.g., 'loading-message', 'error-message').
 */
function updateStatusMessage(message, className = 'initial-message') {
    resultsGrid.innerHTML = `<p class="${className}">${message}</p>`;
}

/**
 * Affiche la liste des pistes dans la grille.
 * @param {Array<Object>} tracks - Tableau d'objets piste.
 */
function displayResults(tracks) {
    resultsGrid.innerHTML = '';
    
    if (tracks.length === 0) {
        updateStatusMessage("Désolé, aucun résultat trouvé. Essayez une autre recherche.", 'initial-message');
        return;
    }

    const tracksHtml = tracks.map(createTrackCard).join('');
    resultsGrid.innerHTML = tracksHtml;
    
    // Ajout des écouteurs d'événements après l'insertion des cartes
    attachCardListeners();
}


// =================================================================
// 4. LOGIQUE DE LECTURE (LECTEUR AUDIO)
// =================================================================

/**
 * Lance la lecture de l'aperçu (preview) d'un titre.
 * @param {string} previewUrl - URL du fichier audio (preview).
 * @param {string} title - Nom du titre.
 * @param {string} artist - Nom de l'artiste.
 */
function playTrack(previewUrl, title, artist) {
    audioPlayer.src = previewUrl;
    audioPlayer.play();
    currentTrackInfo.textContent = `Lecture : ${title} - ${artist}`;
}

/**
 * Attache un écouteur d'événement à chaque carte pour lancer la lecture.
 */
function attachCardListeners() {
    document.querySelectorAll('.track-card').forEach(card => {
        card.addEventListener('click', () => {
            const preview = card.getAttribute('data-preview');
            const title = card.getAttribute('data-title');
            const artist = card.getAttribute('data-artist');

            playTrack(preview, title, artist);
        });
    });
}

// =================================================================
// 5. FONCTION DE RECHERCHE DE L'API (JSONP)
// =================================================================

/**
 * Effectue la recherche sur l'API Deezer en utilisant JSONP.
 * @param {string} query - Le terme de recherche.
 */
function fetchDeezerResults(query) {
    if (!query) return;

    updateStatusMessage("Recherche en cours...", 'loading-message');

    // Le paramètre 'callback' est essentiel pour JSONP. 
    // Il doit correspondre au nom de la fonction globale qui traitera la réponse.
    const callbackFunctionName = 'handleDeezerResponse';
    
    const url = `${DEEZER_API_SEARCH_URL}${encodeURIComponent(query)}&output=jsonp&callback=${callbackFunctionName}`;

    // 1. Créer une fonction de rappel globale pour traiter la réponse JSONP
    window[callbackFunctionName] = function(data) {
        // Le résultat de l'API est maintenant dans 'data.data'
        displayResults(data.data);

        // Nettoyage : supprimer la fonction de rappel globale et l'élément script
        delete window[callbackFunctionName];
        const scriptElement = document.getElementById('deezer-script');
        if (scriptElement) {
            scriptElement.remove();
        }
    };

    // 2. Créer l'élément script pour initier la requête JSONP
    const script = document.createElement('script');
    script.src = url;
    script.id = 'deezer-script';
    script.onerror = () => {
        updateStatusMessage("Erreur réseau ou API Deezer indisponible.", 'error-message');
    };
    
    document.head.appendChild(script);
}


// =================================================================
// 6. GESTION DES ÉVÉNEMENTS
// =================================================================

function handleSearch() {
    const query = searchInput.value.trim();
    if (query) {
        fetchDeezerResults(query);
    }
}

// Recherche au clic du bouton
searchButton.addEventListener('click', handleSearch);

// Recherche à la pression de la touche Entrée
searchInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        handleSearch();
    }
});