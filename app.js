/* ==========================================================================
   LOVE STORY APPLICATION LOGIC
   Modular, High-Performance, Mobile-Friendly, Robust Error-Handling
   ========================================================================== */

// Global State
const state = {
    isLoggedIn: false,
    isTabActive: true
};

// Cached DOM Selectors
const els = {
    loadingScreen: document.getElementById('loading-screen'),
    progressBar: document.getElementById('heart-progress-bar'),
    loginPage: document.getElementById('login-page'),
    loginForm: document.getElementById('login-form'),
    q1: document.getElementById('q1'),
    q2: document.getElementById('q2'),
    errorMsg: document.getElementById('error-message'),
    loginHeartIcon: document.getElementById('login-heart-icon'),
    loginSubmitBtn: document.getElementById('login-submit-btn'),
    
    mainSite: document.getElementById('main-site'),
    
    musicPlayer: document.getElementById('music-player'),
    discCover: document.getElementById('music-disc'),
    trackName: document.getElementById('track-name'),
    playBtn: document.getElementById('play-btn'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    bgMusic: document.getElementById('bg-music'),
    fallbackBtn: document.getElementById('autoplay-fallback-btn'),
    
    sayangAkuBtn: document.getElementById('sayang-aku-btn'),
    sayangResponse: document.getElementById('sayang-response'),
    kejutanBtn: document.getElementById('kejutan-btn'),
    
    quoteModal: document.getElementById('quote-modal'),
    modalOverlay: document.getElementById('modal-overlay'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    quoteText: document.getElementById('quote-text-element'),
    newQuoteBtn: document.getElementById('new-quote-btn')
};

// ROMANTIC RANDOM QUOTES (Sayangg Customization)
const romanticQuotes = [
    "Sayangg adalah bagian dari hari-hari yang ingin aku ulang berkali-kali.",
    "Aku tidak butuh cerita yang sempurna, aku cuma ingin cerita yang ada sayangg di dalamnya.",
    "Kalau nanti dunia terasa berat, pulanglah ke aku, sayangg.",
    "Terima kasih sudah jadi alasan aku tersenyum tanpa sadar, sayangg.",
    "Bersama sayangg, hal yang biasa terasa begitu istimewa.",
    "Di mana pun aku berada, hatiku selalu tahu jalan pulang ke sayangg.",
    "Sayangg adalah rumah ternyaman yang selalu ingin aku tuju.",
    "Setiap detik bersama sayangg adalah berkah terindah dalam hidupku.",
    "Aku ingin menjaga sayangg, hari ini, esok, dan selamanya.",
    "Cintaku sederhana: cukup ada sayangg di setiap bab ceritaku.",
    "Saat sayangg tersenyum, seluruh duniaku terasa ikut bersinar.",
    "Terima kasih telah menemani setiap langkah dan mimpiku, sayangg."
];

// ==========================================================================
// A. BUG CHECKER & ASSETS LOGGER MODULE
// ==========================================================================
function initBugChecker() {
    console.log("[LOVE-SITE] Bug checker initialized.");

    // Listen for all resource load errors in the capture phase
    window.addEventListener('error', (e) => {
        const target = e.target;
        if (!target) return;

        if (target.tagName === 'IMG') {
            handleBrokenImage(target);
        } else if (target.tagName === 'VIDEO') {
            handleBrokenVideo(target);
        }
    }, true);
    
    // Proactively check existing images
    document.querySelectorAll('img').forEach(img => {
        if (img.naturalWidth === 0 && img.complete) {
            handleBrokenImage(img);
        }
    });
}

function handleBrokenImage(img) {
    console.warn(`[LOVE-SITE] Image failed to load: ${img.src}`);
    const container = img.parentNode;
    if (container) {
        img.style.display = 'none';
        if (!container.querySelector('.gallery-img-broken')) {
            const placeholder = document.createElement('div');
            placeholder.className = 'gallery-img-broken';
            placeholder.innerHTML = '<i class="fas fa-heart"></i>';
            container.appendChild(placeholder);
        }
    }
}

function handleBrokenVideo(video) {
    console.warn(`[LOVE-SITE] Video failed to load: ${video.src || video.querySelector('source')?.src}`);
    
    // Set fallback poster and gradient bg
    if (!video.poster) {
        video.poster = 'assets/images/photo1.jpg';
    }
    video.style.background = 'linear-gradient(135deg, var(--warm-beige) 0%, var(--dusty-rose) 100%)';
    
    const container = video.parentNode;
    if (container) {
        video.style.display = 'none';
        if (!container.querySelector('.video-img-broken')) {
            const placeholder = document.createElement('div');
            placeholder.className = 'video-img-broken';
            placeholder.innerHTML = '<i class="fas fa-video-slash"></i>';
            container.appendChild(placeholder);
        }
    }
}

// ==========================================================================
// B. LOADING SCREEN MODULE
// ==========================================================================
function initLoading() {
    let progress = 0;
    const duration = 2500; // 2.5 seconds
    const intervalTime = 50;
    const increment = (100 / (duration / intervalTime));
    
    const progressInterval = setInterval(() => {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(progressInterval);
            
            // Fade out loading screen
            setTimeout(() => {
                els.loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    els.loadingScreen.classList.add('hidden');
                    els.loginPage.classList.add('fade-in');
                    console.log("[LOVE-SITE] Loading completed, login ready");
                }, 800);
            }, 300);
        }
        els.progressBar.style.width = `${progress}%`;
    }, intervalTime);
}

// ==========================================================================
// C. LOGIN & VALIDATION MODULE
// ==========================================================================
function initLogin() {
    els.loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const cleanStr = (s) => s.trim().toLowerCase().replace(/\s+/g, ' ');
        const ans1 = cleanStr(els.q1.value);
        const ans2 = cleanStr(els.q2.value);
        
        // Match lists
        const cowokSubnames = ["muhammad faizal setiawan", "faizal", "setiawan", "faiz", "setia"];
        const cewekSubnames = ["natasya nazwa bilqis", "natasya", "nazwa", "bilqis", "tasya", "icha", "ica"];
        
        const isCowok = (s) => cowokSubnames.includes(s);
        const isCewek = (s) => cewekSubnames.includes(s);
        
        // Combos verification
        const validCombo = 
            (isCowok(ans1) && isCewek(ans2)) || 
            (isCewek(ans1) && isCowok(ans2));
            
        if (validCombo) {
            handleLoginSuccess();
        } else {
            handleLoginFailure();
        }
    });
}

function handleLoginSuccess() {
    state.isLoggedIn = true;
    els.errorMsg.classList.add('hidden');
    
    // Heart glow transition
    els.loginHeartIcon.className = "fas fa-heart login-heart";
    els.loginHeartIcon.style.color = "var(--rose-gold)";
    els.loginHeartIcon.style.transform = "scale(1.2)";
    
    els.loginSubmitBtn.disabled = true;
    els.loginSubmitBtn.innerHTML = '<span>Verifikasi Berhasil... ❤️</span>';
    
    // Confetti burst
    if (typeof confetti === 'function') {
        confetti({
            particleCount: 80,
            spread: 50,
            origin: { y: 0.6 },
            colors: ['#DCAEAF', '#B76E79', '#58181A', '#F7E7CE']
        });
    }
    
    // Transition overlays
    setTimeout(() => {
        els.loginPage.style.opacity = '0';
        els.mainSite.classList.remove('hidden');
        
        setTimeout(() => {
            els.loginPage.classList.add('hidden');
            els.mainSite.classList.add('fade-in');
            els.musicPlayer.classList.add('visible');
            console.log("[LOVE-SITE] Website ready, triggering autoplay music");
            
            // Try autoplay music
            MusicEngine.play(0);
        }, 1000);
    }, 1200);
}

function handleLoginFailure() {
    els.errorMsg.classList.remove('hidden');
    els.loginForm.reset();
    els.q1.focus();
    
    // Shake card
    const card = document.querySelector('.login-card');
    card.style.animation = 'none';
    setTimeout(() => {
        card.style.animation = 'shake 0.4s ease';
    }, 10);
}

// ==========================================================================
// D. LOCAL PLAYLIST MUSIC PLAYER MODULE (State Machine)
// ==========================================================================
const MusicEngine = {
    _state: 'idle', // 'idle' | 'locked' | 'playing' | 'paused' | 'error' | 'fallback'
    playlist: [
        { title: "Komang - Raim Laode", src: "assets/music/komang.mp3" },
        { title: "Kita Usahakan Rumah Itu - Sal Priadi", src: "assets/music/kita_usahakan_rumah_itu.mp3" },
        { title: "Melukis Senja - Budi Doremi", src: "assets/music/melukis_senja.mp3" },
        { title: "Runtuh - Feby Putri", src: "assets/music/runtuh.mp3" },
        { title: "Hati Hati di Jalan - Tulus", src: "assets/music/hati_hati_di_jalan.mp3" },
        { title: "Sampai Jadi Debu - Banda Neira", src: "assets/music/sampai_jadi_debu.mp3" },
        // Backups
        { title: "Perfect - Ed Sheeran", src: "assets/music/perfect.mp3" },
        { title: "A Thousand Years - Christina Perri", src: "assets/music/a_thousand_years.mp3" },
        { title: "Until I Found You - Stephen Sanchez", src: "assets/music/until_i_found_you.mp3" },
        { title: "Beautiful in White - Shane Filan", src: "assets/music/beautiful_in_white.mp3" }
    ],
    fallbackPlaylist: [
        { title: "Chopin - Nocturne in E-flat major, Op. 9, No. 2", src: "https://upload.wikimedia.org/wikipedia/commons/3/30/Chopin_Nocturne_op_9_No_2_by_Frank_Levy.mp3" },
        { title: "Beethoven - Moonlight Sonata (Adagio Sostenuto)", src: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Moonlight_Sonata_1st_movement_-_Ludwig_van_Beethoven.mp3" },
        { title: "Debussy - Clair de Lune", src: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Clair_de_Lune_%28Debussy%29.mp3" },
        { title: "Pachelbel - Canon in D", src: "https://upload.wikimedia.org/wikipedia/commons/2/23/Pachelbel%27s_Canon_in_D.mp3" },
        { title: "Liszt - Liebestraum No. 3 in A-flat major", src: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Liszt_Liebestraum_no._3_in_A_flat_major%2C_S._541_no._3.mp3" }
    ],
    currentPlaylist: null,
    currentTrackIndex: 0,
    failCount: 0,

    get state() {
        return this._state;
    },

    set state(newState) {
        if (this._state !== newState) {
            console.log(`[LOVE-SITE] Music Engine State transition: ${this._state.toUpperCase()} -> ${newState.toUpperCase()}`);
            this._state = newState;
            this.handleStateChange(newState);
        }
    },

    init() {
        this.currentPlaylist = this.playlist;
        
        // Listeners for audio elements
        els.bgMusic.addEventListener('play', () => {
            this.state = 'playing';
        });
        
        els.bgMusic.addEventListener('pause', () => {
            this.state = 'paused';
        });
        
        els.bgMusic.addEventListener('ended', () => {
            this.next();
        });
        
        els.bgMusic.addEventListener('error', (e) => {
            console.error(`[LOVE-SITE] Error loading audio track: ${this.currentPlaylist[this.currentTrackIndex].title}`);
            this.state = 'error';
            this.failCount++;
            
            // Auto skip after 1s
            setTimeout(() => {
                if (this.failCount >= this.currentPlaylist.length) {
                    if (this.currentPlaylist === this.playlist) {
                        console.warn("[LOVE-SITE] All local tracks failed. Falling back to online classical piano...");
                        this.currentPlaylist = this.fallbackPlaylist;
                        this.currentTrackIndex = 0;
                        this.failCount = 0;
                        this.state = 'fallback';
                        this.play(0);
                    } else {
                        console.error("[LOVE-SITE] All local and fallback tracks failed.");
                        els.trackName.textContent = "Error: Musik Gagal Dimuat ❌";
                        els.trackName.style.animation = "none";
                    }
                } else {
                    this.next();
                }
            }, 1000);
        });

        // Controls Bindings
        els.playBtn.addEventListener('click', () => this.togglePlay());
        els.prevBtn.addEventListener('click', () => this.prev());
        els.nextBtn.addEventListener('click', () => this.next());
        els.discCover.addEventListener('click', () => this.togglePlay());
        
        // Fallback banner trigger click
        els.fallbackBtn.addEventListener('click', () => {
            this.state = 'playing';
            els.bgMusic.play()
                .then(() => {
                    els.fallbackBtn.classList.add('hidden');
                })
                .catch(err => {
                    console.error("[LOVE-SITE] Manual play trigger blocked:", err);
                    this.state = 'locked';
                });
        });
        
        this.updateUI();
        console.log("[LOVE-SITE] Music Engine initialized.");
    },

    updateUI() {
        const track = this.currentPlaylist[this.currentTrackIndex];
        els.trackName.textContent = track.title;
        els.bgMusic.src = track.src;
        els.bgMusic.load();
    },

    play(index) {
        this.currentTrackIndex = index;
        this.updateUI();
        
        const playPromise = els.bgMusic.play();
        if (playPromise !== undefined) {
            playPromise.then(() => {
                this.state = 'playing';
                els.fallbackBtn.classList.add('hidden');
            }).catch(err => {
                console.log("[LOVE-SITE] Autoplay blocked, showing tap to play fallback banner.");
                this.state = 'locked';
            });
        }
    },

    togglePlay() {
        if (!state.isLoggedIn) return;
        
        if (this.state === 'playing') {
            els.bgMusic.pause();
        } else {
            els.bgMusic.play()
                .then(() => {
                    this.state = 'playing';
                    els.fallbackBtn.classList.add('hidden');
                })
                .catch(err => {
                    this.state = 'locked';
                });
        }
    },

    next() {
        let index = this.currentTrackIndex + 1;
        if (index >= this.currentPlaylist.length) {
            index = 0;
        }
        this.play(index);
    },

    prev() {
        let index = this.currentTrackIndex - 1;
        if (index < 0) {
            index = this.currentPlaylist.length - 1;
        }
        this.play(index);
    },

    handleStateChange(state) {
        if (state === 'playing') {
            els.playBtn.innerHTML = '<i class="fas fa-pause"></i>';
            els.discCover.classList.add('playing');
        } else {
            els.playBtn.innerHTML = '<i class="fas fa-play"></i>';
            els.discCover.classList.remove('playing');
        }

        if (state === 'locked') {
            els.fallbackBtn.classList.remove('hidden');
        } else {
            els.fallbackBtn.classList.add('hidden');
        }
    }
};

function initMusic() {
    MusicEngine.init();
}

// ==========================================================================
// E. ANIMATIONS & CANVAS RENDERERS MODULE (Performance Guard Capped at 40)
// ==========================================================================
let globalPetals = [];
let globalSparkles = [];

function initAnimations() {
    // 1. Cherry Blossom (Sakura/Flower) falling engine
    const canvas = document.getElementById('flower-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    const maxPetals = 20; // Capped to ensure performance
    
    class FlowerPetal {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * -height - 20;
            this.size = Math.random() * 6 + 5;
            this.speedY = Math.random() * 0.8 + 0.5;
            this.speedX = Math.random() * 0.6 - 0.3;
            this.rotation = Math.random() * 360;
            this.rotationSpeed = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.35 + 0.45;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y * 0.015) * 0.2;
            this.rotation += this.rotationSpeed;
            
            if (this.y > height + 20 || this.x < -20 || this.x > width + 20) {
                this.reset();
            }
        }
        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate((this.rotation * Math.PI) / 180);
            ctx.globalAlpha = this.opacity;
            
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-this.size, -this.size / 2, -this.size, this.size, 0, this.size * 1.4);
            ctx.bezierCurveTo(this.size, this.size, this.size, -this.size / 2, 0, 0);
            
            ctx.fillStyle = '#DCAEAF';
            ctx.fill();
            ctx.restore();
        }
    }
    
    // Pre-populate petals
    for (let i = 0; i < maxPetals; i++) {
        const petal = new FlowerPetal();
        petal.y = Math.random() * height;
        globalPetals.push(petal);
    }
    
    function drawFrame() {
        if (state.isTabActive) {
            ctx.clearRect(0, 0, width, height);
            globalPetals.forEach(p => {
                p.update();
                p.draw();
            });
        }
        requestAnimationFrame(drawFrame);
    }
    
    // Pause animation when tab goes inactive
    document.addEventListener('visibilitychange', () => {
        state.isTabActive = (document.visibilityState === 'visible');
    });
    
    requestAnimationFrame(drawFrame);
    
    // 2. Mouse trail & click particles
    initSparkleTrail();
}

function initSparkleTrail() {
    const canvas = document.getElementById('sparkle-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    
    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });
    
    class Sparkle {
        constructor(x, y, type = null) {
            this.x = x;
            this.y = y;
            if (!type) {
                const rand = Math.random();
                if (rand < 0.45) {
                    this.type = 'sparkle';
                } else if (rand < 0.8) {
                    this.type = 'heart';
                } else {
                    this.type = 'flower';
                }
            } else {
                this.type = type === true ? 'heart' : type; // map old boolean parameter
            }

            this.size = this.type === 'heart' ? Math.random() * 8 + 6 : 
                        this.type === 'flower' ? Math.random() * 6 + 5 :
                        Math.random() * 6 + 4;
            this.speedX = Math.random() * 1.6 - 0.8;
            this.speedY = this.type === 'heart' ? -(Math.random() * 1.2 + 0.6) : Math.random() * 1.2 - 0.6;
            this.life = 1.0;
            this.decay = Math.random() * 0.015 + 0.012;
            
            // curated palette
            const colors = ['#DCAEAF', '#B76E79', '#F7E7CE', '#58181A'];
            this.color = colors[Math.floor(Math.random() * colors.length)];
            if (this.type === 'heart') {
                this.color = Math.random() < 0.5 ? '#B76E79' : '#DCAEAF';
            }
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            this.life -= this.decay;
        }
        draw() {
            ctx.save();
            ctx.globalAlpha = this.life;
            ctx.fillStyle = this.color;
            ctx.translate(this.x, this.y);
            
            if (this.type === 'heart') {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, -this.size/4, -this.size/2, this.size/2);
                ctx.lineTo(0, this.size);
                ctx.lineTo(this.size/2, this.size/2);
                ctx.bezierCurveTo(this.size, -this.size/4, this.size/2, -this.size/2, 0, 0);
                ctx.fill();
            } else if (this.type === 'flower') {
                ctx.beginPath();
                for (let i = 0; i < 5; i++) {
                    const angle = (i * 2 * Math.PI) / 5;
                    const petalX = Math.cos(angle) * (this.size * 0.5);
                    const petalY = Math.sin(angle) * (this.size * 0.5);
                    ctx.moveTo(petalX + this.size * 0.35, petalY);
                    ctx.arc(petalX, petalY, this.size * 0.35, 0, Math.PI * 2);
                }
                ctx.fill();
                ctx.beginPath();
                ctx.arc(0, 0, this.size * 0.25, 0, Math.PI * 2);
                ctx.fillStyle = '#F7E7CE';
                ctx.fill();
            } else {
                ctx.beginPath();
                for (let i = 0; i < 4; i++) {
                    const angle = (i * Math.PI) / 2;
                    const px = Math.cos(angle) * this.size;
                    const py = Math.sin(angle) * this.size;
                    const nextAngle = angle + Math.PI / 4;
                    const npx = Math.cos(nextAngle) * (this.size * 0.25);
                    const npy = Math.sin(nextAngle) * (this.size * 0.25);
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                    ctx.lineTo(npx, npy);
                }
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }
    }
    
    // Performance guard helper: Cap combined elements under 40
    function addSparkle(sparkle) {
        if (globalSparkles.length + globalPetals.length >= 40) {
            if (globalSparkles.length > 0) {
                globalSparkles.shift(); // Remove oldest sparkle to keep performance
            } else {
                return; // Ignore if we can't remove anything
            }
        }
        globalSparkles.push(sparkle);
    }
    
    // Mouse trail trigger
    window.addEventListener('mousemove', (e) => {
        if (state.isLoggedIn && Math.random() < 0.15) {
            addSparkle(new Sparkle(e.clientX, e.clientY));
        }
    });
    
    function drawSparkles() {
        if (state.isTabActive) {
            ctx.clearRect(0, 0, width, height);
            for (let i = globalSparkles.length - 1; i >= 0; i--) {
                const p = globalSparkles[i];
                p.update();
                p.draw();
                if (p.life <= 0) {
                    globalSparkles.splice(i, 1);
                }
            }
        }
        requestAnimationFrame(drawSparkles);
    }
    
    requestAnimationFrame(drawSparkles);
    
    // Export burst helper
    window.triggerHeartBurst = function(x, y, requestedCount = 15, forceType = null) {
        const spaceLeft = Math.max(0, 40 - globalPetals.length - globalSparkles.length);
        const count = Math.min(requestedCount, spaceLeft);
        for (let i = 0; i < count; i++) {
            addSparkle(new Sparkle(x, y, forceType));
        }
    };
}

// ==========================================================================
// F. LANDING PAGE & GALLERY MODULE
// ==========================================================================
function initGallery() {
    const cards = document.querySelectorAll('.polaroid-card, .video-card');
    
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (window.triggerHeartBurst) {
                window.triggerHeartBurst(e.clientX, e.clientY, 8);
            }
        });
    });
    
    // Scroll reveal handler
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.polaroid-card, .video-card, .memory-card, .interactive-box, .closing-content, .timeline-item').forEach(el => {
        el.classList.add('scroll-hidden');
        observer.observe(el);
    });
}

// ==========================================================================
// G. INTERACTIONS & APP EVENT HANDLERS MODULE
// ==========================================================================
function initApp() {
    // Sayang Aku Button Click
    els.sayangAkuBtn.addEventListener('click', (e) => {
        els.sayangResponse.classList.remove('hidden');
        els.sayangAkuBtn.classList.add('animate-pulse');
        
        setTimeout(() => {
            els.sayangAkuBtn.classList.remove('animate-pulse');
        }, 1000);
        
        // Confetti pop
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 30,
                spread: 40,
                origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
                colors: ['#DCAEAF', '#B76E79']
            });
        }
        
        if (window.triggerHeartBurst) {
            window.triggerHeartBurst(e.clientX, e.clientY, 20);
        }
    });
    
    // Quote Kejutan Modal events
    els.kejutanBtn.addEventListener('click', () => {
        displayRandomQuote();
        els.quoteModal.classList.remove('hidden');
    });
    
    els.modalCloseBtn.addEventListener('click', () => els.quoteModal.classList.add('hidden'));
    els.modalOverlay.addEventListener('click', () => els.quoteModal.classList.add('hidden'));
    els.newQuoteBtn.addEventListener('click', () => {
        displayRandomQuote();
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 15,
                spread: 30,
                colors: ['#DCAEAF', '#B76E79']
            });
        }
    });

    // Global click listener to spawn floating heart/sparkle/flower particle
    window.addEventListener('click', (e) => {
        // Exclude interactive buttons/elements to avoid animation double-triggering
        if (e.target.closest('button') || e.target.closest('a') || e.target.closest('input') || 
            e.target.closest('.music-player') || e.target.closest('#scratch-canvas') || 
            e.target.closest('.envelope-container') || e.target.closest('.mood-btn') || 
            e.target.closest('.game-opt-card')) {
            return;
        }
        if (state.isLoggedIn && window.triggerHeartBurst) {
            window.triggerHeartBurst(e.clientX, e.clientY, 5);
        }
    });
    
    // Initialize custom interactive sections
    initMoodButtons();
    initLoveMeter();
    initScratchCard();
    initEnvelope();
    initQuizGame();
    initFinalQuestion();
}

function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random() * romanticQuotes.length);
    els.quoteText.textContent = `"${romanticQuotes[randomIndex]}"`;
}

// ==========================================================================
// H. SPECIAL INTERACTIVE SECTIONS & GAMES
// ==========================================================================

function initMoodButtons() {
    const moodBtns = document.querySelectorAll('.mood-btn');
    const moodResponseBox = document.getElementById('mood-response-box');
    const moodResponseText = document.getElementById('mood-response-text');
    
    const moodMessages = {
        kangen: "Aku juga kangen banget sama sayangg. Pengen cepet-cepet ketemu dan denger cerita sayangg secara langsung. ❤️",
        capek: "Sayangg udah hebat banget hari ini. Istirahat yang cukup yaa, kalau butuh senderan ada aku di sini yang selalu dukung sayangg. ☕❤️",
        bahagia: "Ikut seneng dengernya! Semoga senyum manis sayangg awet terus hari ini dan seterusnya yaa. 🥰❤️",
        cemburu: "Cup cup... jangan cemburu ya sayangg. Kan hati aku cuma punya sayangg seorang, gak ada yang lain kok. 🥺❤️",
        peluk: "Kirimin pelukan virtual paling anget buat sayangg! Huggg... kerasa kan sayangnya? 🤗❤️"
    };
    
    moodBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mood = btn.getAttribute('data-mood');
            if (moodMessages[mood]) {
                moodResponseText.textContent = moodMessages[mood];
                moodResponseBox.classList.remove('hidden');
                moodResponseBox.style.animation = 'none';
                setTimeout(() => {
                    moodResponseBox.style.animation = 'slideUpFade 0.5s ease-out';
                }, 10);
                
                // Spawn a few particles around the button
                const rect = btn.getBoundingClientRect();
                if (window.triggerHeartBurst) {
                    window.triggerHeartBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 8);
                }
            }
        });
    });
}

function initLoveMeter() {
    const btn = document.getElementById('love-meter-btn');
    if (!btn) return;
    const progressInner = document.getElementById('love-meter-progress');
    const percentText = document.getElementById('love-meter-percent');
    const statusText = document.getElementById('love-meter-status');
    
    let progress = 0;
    let holdInterval = null;
    let completed = false;
    
    function startHolding(e) {
        e.preventDefault();
        if (completed) return;
        
        statusText.classList.add('hidden');
        if (holdInterval) clearInterval(holdInterval);
        
        holdInterval = setInterval(() => {
            progress += 1.5; // reaches 100 in ~66 ticks (about 2 seconds)
            if (progress >= 100) {
                progress = 100;
                clearInterval(holdInterval);
                holdInterval = null;
                handleLoveMeterSuccess();
            }
            updateProgress();
        }, 30);
    }
    
    function stopHolding() {
        if (holdInterval) {
            clearInterval(holdInterval);
            holdInterval = null;
        }
        if (completed) return;
        
        // slowly drain progress back to 0
        holdInterval = setInterval(() => {
            progress -= 3;
            if (progress <= 0) {
                progress = 0;
                clearInterval(holdInterval);
                holdInterval = null;
            }
            updateProgress();
        }, 20);
    }
    
    function updateProgress() {
        progressInner.style.width = `${progress}%`;
        percentText.textContent = `${Math.round(progress)}%`;
    }
    
    function handleLoveMeterSuccess() {
        completed = true;
        statusText.textContent = "Cinta kamu berhasil terkirim ke hatiku ❤️";
        statusText.classList.remove('hidden');
        
        // Trigger explosion confetti
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 100,
                spread: 70,
                colors: ['#DCAEAF', '#B76E79', '#58181A']
            });
        }
        
        // Spawn hearts on screen center
        if (window.triggerHeartBurst) {
            window.triggerHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 25, 'heart');
        }
        
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-heart"></i> Terkirim! ❤️';
        btn.classList.add('disabled');
    }
    
    btn.addEventListener('mousedown', startHolding);
    btn.addEventListener('touchstart', startHolding, { passive: false });
    
    window.addEventListener('mouseup', stopHolding);
    window.addEventListener('touchend', stopHolding);
    btn.addEventListener('mouseleave', stopHolding);
}

function initScratchCard() {
    const canvas = document.getElementById('scratch-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let isDrawing = false;
    let revealed = false;

    // Fill with modern luxury beige cover
    ctx.fillStyle = '#bfae9e';
    ctx.fillRect(0, 0, 300, 150);
    
    // Draw instructions on the scratch card
    ctx.font = 'bold 15px Plus Jakarta Sans, sans-serif';
    ctx.fillStyle = '#58181A';
    ctx.textAlign = 'center';
    ctx.fillText('Gosok di Sini ❤️', 150, 75);
    ctx.font = '10px Plus Jakarta Sans, sans-serif';
    ctx.fillStyle = '#6e564d';
    ctx.fillText('Usap perlahan untuk membaca pesan', 150, 95);

    function getMousePos(e) {
        const rect = canvas.getBoundingClientRect();
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    function scratch(e) {
        if (!isDrawing || revealed) return;
        const pos = getMousePos(e);
        
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 16, 0, Math.PI * 2);
        ctx.fill();
        
        // Spawn small sparkle particles on mouse move scratch
        if (Math.random() < 0.25 && window.triggerHeartBurst) {
            const rect = canvas.getBoundingClientRect();
            window.triggerHeartBurst(rect.left + pos.x, rect.top + pos.y, 2, 'sparkle');
        }
    }

    function startDrawing(e) {
        isDrawing = true;
        scratch(e);
    }

    function stopDrawing() {
        isDrawing = false;
        checkReveal();
    }

    function checkReveal() {
        if (revealed) return;
        const imageData = ctx.getImageData(0, 0, 300, 150);
        const pixels = imageData.data;
        let transparentPixels = 0;
        for (let i = 3; i < pixels.length; i += 4) {
            if (pixels[i] === 0) {
                transparentPixels++;
            }
        }
        
        const percent = transparentPixels / (300 * 150);
        if (percent > 0.45) {
            revealed = true;
            canvas.style.transition = 'opacity 0.6s ease';
            canvas.style.opacity = '0';
            setTimeout(() => {
                canvas.style.display = 'none';
            }, 600);
            
            // Success burst
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 40,
                    spread: 50,
                    colors: ['#DCAEAF', '#B76E79']
                });
            }
        }
    }

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('touchstart', startDrawing);
    
    window.addEventListener('mousemove', scratch);
    window.addEventListener('touchmove', scratch, { passive: true });
    
    window.addEventListener('mouseup', stopDrawing);
    window.addEventListener('touchend', stopDrawing);
}

function initEnvelope() {
    const envelopeContainer = document.getElementById('envelope-container');
    if (!envelopeContainer) return;
    const envelope = envelopeContainer.querySelector('.envelope');
    
    envelopeContainer.addEventListener('click', (e) => {
        envelope.classList.toggle('open');
        if (envelope.classList.contains('open')) {
            if (window.triggerHeartBurst) {
                window.triggerHeartBurst(e.clientX, e.clientY, 12, 'heart');
            }
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 20,
                    spread: 30,
                    origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight }
                });
            }
        }
    });
}

function initQuizGame() {
    const startBtn = document.getElementById('start-game-btn');
    const restartBtn = document.getElementById('restart-game-btn');
    const steps = document.querySelectorAll('.game-card-step');
    const optionBtns = document.querySelectorAll('.game-opt-card');
    
    function showStep(stepId) {
        steps.forEach(step => {
            if (step.id === `game-step-${stepId}`) {
                step.style.display = 'block';
                step.classList.add('active');
            } else {
                step.style.display = 'none';
                step.classList.remove('active');
            }
        });
    }
    
    startBtn.addEventListener('click', () => {
        showStep('q1');
    });
    
    optionBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const parentStep = btn.closest('.game-card-step');
            const parentId = parentStep.id;
            
            // Add click effect / selection state
            btn.style.backgroundColor = 'rgba(183, 110, 121, 0.15)';
            btn.style.borderColor = 'var(--rose-gold)';
            
            // Determine next step
            let nextStepId = '';
            if (parentId.endsWith('q1')) nextStepId = 'q2';
            else if (parentId.endsWith('q2')) nextStepId = 'q3';
            else if (parentId.endsWith('q3')) nextStepId = 'q4';
            else if (parentId.endsWith('q4')) nextStepId = 'q5';
            else if (parentId.endsWith('q5')) nextStepId = 'result';
            
            setTimeout(() => {
                btn.style.backgroundColor = '';
                btn.style.borderColor = '';
                
                showStep(nextStepId);
                
                if (nextStepId === 'result') {
                    if (typeof confetti === 'function') {
                        confetti({
                            particleCount: 50,
                            spread: 60,
                            colors: ['#DCAEAF', '#B76E79', '#58181A']
                        });
                    }
                    if (window.triggerHeartBurst) {
                        window.triggerHeartBurst(window.innerWidth / 2, window.innerHeight / 2, 15);
                    }
                }
            }, 400);
        });
    });
    
    restartBtn.addEventListener('click', () => {
        showStep('start');
    });
}

function initFinalQuestion() {
    const yesBtn = document.getElementById('final-yes-btn');
    const noBtn = document.getElementById('final-no-btn');
    const finalCard = document.querySelector('.final-card');
    
    function moveButton() {
        const cardRect = finalCard.getBoundingClientRect();
        const noBtnRect = noBtn.getBoundingClientRect();
        
        // translation range relative to original position to keep it in final-card
        const rangeX = 100;
        const rangeY = 50;
        
        const randomX = (Math.random() - 0.5) * rangeX * 2;
        const randomY = (Math.random() - 0.5) * rangeY * 2;
        
        noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
        
        if (window.triggerHeartBurst) {
            window.triggerHeartBurst(noBtnRect.left + noBtnRect.width/2, noBtnRect.top + noBtnRect.height/2, 3, 'sparkle');
        }
    }
    
    noBtn.addEventListener('mouseover', moveButton);
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault();
        moveButton();
    });
    
    yesBtn.addEventListener('click', (e) => {
        finalCard.innerHTML = `
            <div class="final-icon-wrapper">
                <i class="fas fa-heart animate-pulse" style="color: var(--rose-gold);"></i>
            </div>
            <h2>Yeayyy! ❤️</h2>
            <p class="final-text" style="font-style: italic; line-height: 1.6;">
                Makasih banyak ya sayangg, aku bener-bener bersyukur dan bahagia banget bisa terus berjalan bareng sayangg. Semoga kebersamaan kita abadi selamanya. I love you so much Natasya Nazwa Bilqis! 🥰❤️
            </p>
        `;
        
        if (typeof confetti === 'function') {
            const duration = 3 * 1000;
            const end = Date.now() + duration;

            (function frame() {
                confetti({
                    particleCount: 5,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#DCAEAF', '#B76E79', '#F7E7CE']
                });
                confetti({
                    particleCount: 5,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#DCAEAF', '#B76E79', '#F7E7CE']
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
    });
}

// ==========================================================================
// INITIALIZATION REGISTER (SPA Lifecycle)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initBugChecker();
    initLoading();
    initLogin();
    initMusic();
    initGallery();
    initAnimations();
    initApp();
});
