// --- Gestion du menu de langue ---
function toggleLangMenu() {
    const menu = document.getElementById('lang-menu');
    menu.style.display = (menu.style.display === 'block') ? 'none' : 'block';
    // Ferme le menu si on clique ailleurs
    setTimeout(() => {
        document.addEventListener('click', closeLangMenuOnClickOutside);
    }, 0);
}
function closeLangMenuOnClickOutside(e) {
    const menu = document.getElementById('lang-menu');
    const toggle = document.getElementById('lang-toggle');
    if (!menu.contains(e.target) && e.target !== toggle) {
        menu.style.display = 'none';
        document.removeEventListener('click', closeLangMenuOnClickOutside);
    }
}
function changeLanguage(lang) {
    // Stocke la langue choisie
    localStorage.setItem('subsa_lang', lang);
    // Recharge la page pour appliquer la langue
    location.reload();
}

// --- Navigation bas ---
function setActiveNav(element, section) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    element.classList.add('active');
    // Navigation simulée
    if(section === 'home') {
        window.scrollTo({top: 0, behavior: 'smooth'});
    }
    if(section === 'housing') {
        showHousingList();
    }
    if(section === 'job') {
        showJobList();
    }
    if(section === 'publish') {
        alert('Fonction Publier à venir');
    }
}

// --- Boutons principaux ---
function showHousingList() {
    alert('Liste des logements à venir !');
}
function showJobList() {
    alert('Liste des emplois à venir !');
}

// --- Logique de traduction simple ---
document.addEventListener('DOMContentLoaded', function() {
    const lang = localStorage.getItem('subsa_lang') || 'fr';
    document.documentElement.lang = lang;

    // Dictionnaires simples pour les textes principaux
    const translations = {
        fr: {
            logements: "Logements",
            travail: "Travail",
            accueil: "Accueil",
            maison: "Maison",
            publier: "Publier",
            rechercher: "🔍 Rechercher sur SUBSA...",
            studios: "Studios",
            colocation: "Colocation",
            annoncesVerifiees: "✓ Annonces vérifiées"
        },
        en: {
            logements: "Housing",
            travail: "Jobs",
            accueil: "Home",
            maison: "House",
            publier: "Post",
            rechercher: "🔍 Search on SUBSA...",
            studios: "Studios",
            colocation: "Flatshare",
            annoncesVerifiees: "✓ Verified listings"
        },
        ar: {
            logements: "السكن",
            travail: "العمل",
            accueil: "الرئيسية",
            maison: "منزل",
            publier: "انشر",
            rechercher: "🔍 ابحث في SUBSA...",
            studios: "استوديوهات",
            colocation: "سكن مشترك",
            annoncesVerifiees: "✓ إعلانات موثوقة"
        }
    };

    // Applique la traduction sur les éléments si présents
    const t = translations[lang];

    // Boutons principaux
    const btns = document.querySelectorAll('.main-buttons .btn');
    if (btns.length >= 2) {
        btns[0].innerHTML = `<span style="font-size: 20px;">🏠</span> ${t.logements}`;
        btns[1].innerHTML = `<span style="font-size: 20px;">💼</span> ${t.travail}`;
    }

    // Barre de recherche
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = t.rechercher;

    // Navigation bas
    const navLabels = document.querySelectorAll('.nav-label');
    if (navLabels.length >= 4) {
        navLabels[0].textContent = t.accueil;
        navLabels[1].textContent = t.maison;
        navLabels[2].textContent = t.travail;
        navLabels[3].textContent = t.publier;
    }

    // Catégories
    const catTitles = document.querySelectorAll('.category-title');
    if (catTitles.length >= 2) {
        catTitles[0].textContent = t.studios;
        catTitles[1].textContent = t.colocation;
    }

    // Badge annonces vérifiées
    const badge = document.querySelector('.verified-badge');
    if (badge) badge.textContent = t.annoncesVerifiees;
});