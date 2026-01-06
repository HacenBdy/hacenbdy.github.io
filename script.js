// Données détaillées uniquement pour le Maroc
const teamsData = [
    {
        id: 1,
        name: "Maroc",
        code: "MAR",
        group: "C",
        coach: "Walid Regragui",
        stadium: "Stade Mohammed V, Casablanca",
        founded: 1955,
        colors: ["#C1272D", "#006233"],
        players: [
            { name: "Yassine Bounou", position: "Gardien", age: 32, club: "Al-Hilal", number: 1 },
            { name: "Achraf Hakimi", position: "Défenseur", age: 25, club: "Paris SG", number: 2 },
            { name: "Nayef Aguerd", position: "Défenseur", age: 27, club: "West Ham", number: 5 },
            { name: "Sofyan Amrabat", position: "Milieu", age: 27, club: "Manchester United", number: 8 },
            { name: "Hakim Ziyech", position: "Attaquant", age: 30, club: "Galatasaray", number: 7 },
            { name: "Youssef En-Nesyri", position: "Attaquant", age: 26, club: "Séville FC", number: 9 }
        ],
        stats: {
            matchesPlayed: 3,
            wins: 2,
            draws: 1,
            losses: 0,
            goalsFor: 5,
            goalsAgainst: 1,
            points: 7,
            last5: ["W", "D", "W", "W", "L"]
        }
    },
    // Équipes figurines (données minimales)
    {
        id: 2,
        name: "Sénégal",
        code: "SEN",
        group: "C",
        colors: ["#00853F", "#FDE101"],
        stats: { points: 6, wins: 2, goalsFor: 4 }
    },
    {
        id: 3,
        name: "Côte d'Ivoire",
        code: "CIV",
        group: "A",
        colors: ["#FF8200", "#FFFFFF"],
        stats: { points: 4, wins: 1, goalsFor: 3 }
    },
    {
        id: 4,
        name: "Égypte",
        code: "EGY",
        group: "B",
        colors: ["#CE1126", "#FFFFFF"],
        stats: { points: 7, wins: 2, goalsFor: 6 }
    },
    {
        id: 5,
        name: "Nigeria",
        code: "NGA",
        group: "A",
        colors: ["#008751", "#FFFFFF"],
        stats: { points: 5, wins: 1, goalsFor: 3 }
    },
    {
        id: 6,
        name: "Algérie",
        code: "ALG",
        group: "D",
        colors: ["#006233", "#FFFFFF"],
        stats: { points: 4, wins: 1, goalsFor: 4 }
    }
];

// Données des matchs (CAN 2025)
const matchDays = [
    {
        date: "2025-01-03",
        displayDate: "Samedi 3 janvier",
        matches: [
            {
                id: 1,
                homeTeam: "Maroc",
                awayTeam: "Tanzanie",
                homeScore: 1,
                awayScore: 0,
                status: "finished",
                time: "20:00",
                stage: "8ème de finale"
            },
            {
                id: 2,
                homeTeam: "Sénégal",
                awayTeam: "Côte d'Ivoire",
                homeScore: 3,
                awayScore: 1,
                status: "finished",
                time: "17:00",
                stage: "8ème de finale"
            }
        ]
    },
    {
        date: "2025-01-04",
        displayDate: "Dimanche 4 janvier",
        matches: [
            {
                id: 3,
                homeTeam: "Nigeria",
                awayTeam: "Cameroun",
                homeScore: 2,
                awayScore: 2,
                status: "finished",
                time: "17:00",
                stage: "8ème de finale",
                hasPenalties: true,
                penalties: { home: 4, away: 2 }
            },
            {
                id: 4,
                homeTeam: "Égypte",
                awayTeam: "Algérie",
                homeScore: 1,
                awayScore: 0,
                status: "finished",
                time: "20:00",
                stage: "8ème de finale"
            }
        ]
    },
    {
        date: "2025-01-05",
        displayDate: "Lundi 5 janvier",
        matches: [
            {
                id: 5,
                homeTeam: "Afrique du Sud",
                awayTeam: "Cap-Vert",
                homeScore: null,
                awayScore: null,
                status: "upcoming",
                time: "17:00",
                stage: "8ème de finale"
            },
            {
                id: 6,
                homeTeam: "Mali",
                awayTeam: "Burkina Faso",
                homeScore: 1,
                awayScore: 1,
                status: "live",
                minute: "65'",
                time: "20:00",
                stage: "8ème de finale"
            }
        ]
    }
];

// Seulement 3 articles
const newsArticles = [
    {
        id: 1,
        title: "Le Maroc se qualifie pour les quarts",
        content: "Victoire 1-0 contre la Tanzanie en 8ème de finale. Hakimi élu homme du match.",
        date: "04/01/2025",
        icon: "fas fa-trophy"
    },
    {
        id: 2,
        title: "Regragui satisfait de la performance",
        content: "L'entraîneur appelle à la concentration pour le prochain tour.",
        date: "04/01/2025",
        icon: "fas fa-user-tie"
    },
    {
        id: 3,
        title: "CAN 2025 : Le Sénégal éliminé",
        content: "Défaite 3-1 contre la Côte d'Ivoire en 8ème de finale.",
        date: "03/01/2025",
        icon: "fas fa-futbol"
    }
];

// Variables
let currentDayIndex = 2; // Aujourd'hui (5 janvier)

// Fonctions simples
function getTeamByName(name) {
    return teamsData.find(team => team.name === name);
}

function displayMatches() {
    const section = document.getElementById('matches-section');
    const day = matchDays[currentDayIndex];
    
    let html = `
        <div class="match-day-header">
            <h3><i class="far fa-calendar-alt"></i> ${day.displayDate}</h3>
            <p class="competition">CAN 2025 - 8ème de finale</p>
        </div>
        <div class="match-list">
    `;
    
    day.matches.forEach(match => {
        const score = match.status === 'finished' ? `${match.homeScore} - ${match.awayScore}` : 
                     match.status === 'live' ? `${match.homeScore || 0} - ${match.awayScore || 0}` : 'VS';
        
        html += `
            <div class="match-item ${match.status}">
                <div class="match-status-indicator">
                    <div class="fm-badge">FM</div>
                    ${match.status === 'live' ? `<div class="live-badge">${match.minute}</div>` : ''}
                    ${match.hasPenalties ? '<div class="pen-badge">PEN</div>' : ''}
                </div>
                <div class="match-teams">
                    <div class="team home-team">
                        <div class="team-name">${match.homeTeam}</div>
                        <div class="team-code">${match.homeTeam.substring(0, 3).toUpperCase()}</div>
                    </div>
                    <div class="match-center">
                        <div class="match-score">${score}</div>
                        <div class="match-time">${match.time}</div>
                        <div class="match-stage">${match.stage}</div>
                    </div>
                    <div class="team away-team">
                        <div class="team-name">${match.awayTeam}</div>
                        <div class="team-code">${match.awayTeam.substring(0, 3).toUpperCase()}</div>
                    </div>
                </div>
                <div class="match-info">
                    <div class="match-tournament">CAN 2025</div>
                    <div class="match-datetime">Stade Principal</div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    section.innerHTML = html;
}

function displayTeams() {
    const grid = document.querySelector('.teams-grid');
    
    teamsData.forEach(team => {
        const isMaroc = team.name === "Maroc";
        
        grid.innerHTML += `
            <div class="team-card ${team.name.toLowerCase()} ${isMaroc ? 'maroc' : ''}">
                <div class="team-logo-large" style="background: linear-gradient(135deg, ${team.colors[0]}, ${team.colors[1]})">
                    ${team.code}
                </div>
                <h3>${team.name}</h3>
                <p>Groupe ${team.group}</p>
                <div class="team-stats">
                    <div class="stat-item">
                        <span class="stat-value">${team.stats.points || 0}</span>
                        <span>PTS</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${team.stats.wins || 0}</span>
                        <span>V</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-value">${team.stats.goalsFor || 0}</span>
                        <span>BP</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Ajouter événements de clic
    document.querySelectorAll('.team-card').forEach(card => {
        card.addEventListener('click', function() {
            const teamName = this.querySelector('h3').textContent;
            const team = getTeamByName(teamName);
            if (team) openTeamModal(team);
        });
    });
}

function displayNews() {
    const grid = document.querySelector('.news-grid');
    
    newsArticles.forEach(article => {
        grid.innerHTML += `
            <div class="news-card">
                <div class="news-image">
                    <i class="${article.icon}"></i>
                </div>
                <div class="news-content">
                    <h3>${article.title}</h3>
                    <p>${article.content}</p>
                    <div class="news-date">
                        <i class="far fa-clock"></i>
                        <span>${article.date}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

// Modal pour le Maroc (détaillé) et figurines (simple)
function openTeamModal(team) {
    const modal = document.getElementById('team-modal');
    const modalContent = document.getElementById('modal-team-details');
    
    if (team.name === "Maroc") {
        // Modal détaillé pour le Maroc
        modalContent.innerHTML = `
            <div class="team-detail-header maroc-detail">
                <div class="team-detail-logo">MAR</div>
                <div class="team-detail-info">
                    <h2>${team.name}</h2>
                    <p><i class="fas fa-flag"></i> Groupe ${team.group}</p>
                    <p><i class="fas fa-user-tie"></i> ${team.coach}</p>
                    <p><i class="fas fa-stadium"></i> ${team.stadium}</p>
                </div>
            </div>
            
            <div class="team-stats-details">
                <div class="stat-box"><h4>Points</h4><div class="value">${team.stats.points}</div></div>
                <div class="stat-box"><h4>Victoires</h4><div class="value">${team.stats.wins}</div></div>
                <div class="stat-box"><h4>Nuls</h4><div class="value">${team.stats.draws}</div></div>
                <div class="stat-box"><h4>Buts</h4><div class="value">${team.stats.goalsFor}</div></div>
            </div>
            
            <div class="joueurs-list">
                <h3><i class="fas fa-users"></i> Joueurs clés</h3>
                <div class="joueurs-grid">
                    ${team.players.map(p => `
                        <div class="joueur-card">
                            <h4>${p.name}</h4>
                            <p><i class="fas fa-futbol"></i> ${p.position}</p>
                            <p><i class="fas fa-shield-alt"></i> ${p.club}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else {
        // Modal simple pour les figurines
        modalContent.innerHTML = `
            <div class="team-detail-header">
                <div class="team-detail-logo" style="background: linear-gradient(135deg, ${team.colors[0]}, ${team.colors[1]})">
                    ${team.code}
                </div>
                <div class="team-detail-info">
                    <h2>${team.name}</h2>
                    <p><i class="fas fa-flag"></i> Groupe ${team.group}</p>
                    <p>Équipe participante à la CAN 2025</p>
                </div>
            </div>
            
            <div class="team-stats-details">
                <div class="stat-box"><h4>Points</h4><div class="value">${team.stats.points || 0}</div></div>
                <div class="stat-box"><h4>Victoires</h4><div class="value">${team.stats.wins || 0}</div></div>
                <div class="stat-box"><h4>Buts</h4><div class="value">${team.stats.goalsFor || 0}</div></div>
            </div>
            
            <div style="text-align: center; margin-top: 30px; color: #666;">
                <i class="fas fa-info-circle"></i> Informations détaillées disponibles uniquement pour le Maroc
            </div>
        `;
    }
    
    modal.style.display = 'block';
}

// Navigation date
function setupDateNavigation() {
    const prevBtn = document.querySelector('.prev-day');
    const nextBtn = document.querySelector('.next-day');
    const dateDisplay = document.getElementById('current-date-display');
    const matchCount = document.getElementById('match-count');
    
    function updateDisplay() {
        const day = matchDays[currentDayIndex];
        dateDisplay.textContent = day.displayDate;
        matchCount.textContent = `${day.matches.length} match${day.matches.length > 1 ? 's' : ''}`;
        displayMatches();
        
        prevBtn.disabled = currentDayIndex === 0;
        nextBtn.disabled = currentDayIndex === matchDays.length - 1;
    }
    
    prevBtn.addEventListener('click', () => {
        if (currentDayIndex > 0) {
            currentDayIndex--;
            updateDisplay();
        }
    });
    
    nextBtn.addEventListener('click', () => {
        if (currentDayIndex < matchDays.length - 1) {
            currentDayIndex++;
            updateDisplay();
        }
    });
    
    updateDisplay();
}

// Menu mobile simple
function setupMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav-links');
    
    menuBtn.addEventListener('click', () => {
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Gestion modal
function setupModal() {
    const modal = document.getElementById('team-modal');
    const closeBtn = document.querySelector('.close-modal');
    
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Initialisation
function init() {
    displayMatches();
    displayTeams();
    displayNews();
    setupDateNavigation();
    setupMobileMenu();
    setupModal();
    
    // Animation badge LIVE
    setInterval(() => {
        const liveBadge = document.querySelector('.live-badge');
        if (liveBadge) {
            liveBadge.style.opacity = liveBadge.style.opacity === '0.5' ? '1' : '0.5';
        }
    }, 1000);
}

// Démarrer
document.addEventListener('DOMContentLoaded', init);