// ========================
// GLITCH REALITY — chaos.js
// ========================

const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ========================
// CUSTOM CURSOR
// ========================
const cursorTrail = document.getElementById('cursor-trail');
let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorTrail.style.left = (mouseX - 10) + 'px';
    cursorTrail.style.top = (mouseY - 10) + 'px';
});

// Click burst effect
document.addEventListener('click', (e) => {
    createBurst(e.clientX, e.clientY);
});

function createBurst(x, y) {
    for (let i = 0; i < 8; i++) {
        const dot = document.createElement('div');
        dot.style.cssText = `
            position: fixed;
            width: 6px; height: 6px;
            background: ${COLOR};
            border-radius: 50%;
            left: ${x}px; top: ${y}px;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.5s ease-out;
        `;
        document.body.appendChild(dot);
        
        const angle = (i / 8) * Math.PI * 2;
        const dist = 50 + Math.random() * 50;
        
        setTimeout(() => {
            dot.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
            dot.style.opacity = '0';
        }, 10);
        
        setTimeout(() => dot.remove(), 600);
    }
}

// ========================
// REALITY METER
// ========================
const realityPercent = Math.floor(Math.random() * 60) + 5;
document.getElementById('reality-percent').textContent = realityPercent + '%';
document.querySelector('.meter-fill').style.setProperty('--fill-width', realityPercent + '%');

// ========================
// NOISE TEXT
// ========================
const noiseMessages = [
    'SIGNAL LOST... RECALIBRATING...',
    'WARNING: REALITY BUFFER OVERFLOW',
    'DIMENSION LEAK DETECTED',
    'CONSCIOUSNESS FRAGMENTED',
    'TIMELINE CORRUPTED — PLEASE HOLD',
    'KERNEL PANIC IN SECTOR 7G',
    'SANITY.DLL NOT FOUND',
    'LOADING NEXT HALLUCINATION...',
    'ERROR: TOO MUCH REALITY',
    'YOUR IP HAS BEEN REPORTED TO THE VOID'
];

let msgIndex = 0;
setInterval(() => {
    msgIndex = (msgIndex + 1) % noiseMessages.length;
    const el = document.getElementById('noiseText');
    el.style.opacity = '0';
    setTimeout(() => {
        el.textContent = noiseMessages[msgIndex];
        el.style.opacity = '1';
    }, 250);
}, 3000);

// ========================
// BUTTON RUNS AWAY
// ========================
let btnEscapes = 0;

function runAway(btn) {
    if (btnEscapes > 5) return; // gives up after 5 escapes
    btnEscapes++;
    
    const wrapper = document.querySelector('.btn-wrapper');
    const maxX = window.innerWidth - 300;
    const maxY = window.innerHeight - 60;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;
    
    wrapper.style.position = 'fixed';
    wrapper.style.left = newX + 'px';
    wrapper.style.top = newY + 'px';
    wrapper.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    
    if (btnEscapes > 4) {
        btn.textContent = '...fine. click me.';
        wrapper.style.left = '50%';
        wrapper.style.top = '50%';
        wrapper.style.transform = 'translate(-50%, -50%)';
    }
}

// ========================
// ENTER NEXT DIMENSION (AJAX)
// ========================
function enterNextDimension() {
    // Flash the screen
    const flash = document.createElement('div');
    flash.style.cssText = `
        position: fixed; top: 0; left: 0;
        width: 100%; height: 100%;
        background: white;
        z-index: 99999;
        pointer-events: none;
        animation: flashOut 0.5s forwards;
    `;
    
    const style = document.createElement('style');
    style.textContent = `@keyframes flashOut { from { opacity: 1; } to { opacity: 0; } }`;
    document.head.appendChild(style);
    document.body.appendChild(flash);
    
    setTimeout(() => {
        window.location.reload();
    }, 400);
}

// ========================
// KONAMI CODE EASTER EGG
// ========================
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konami[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konami.length) {
            document.getElementById('easterEgg').classList.add('visible');
            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

// ========================
// BACKGROUND EFFECTS BY VIBE
// ========================

if (VIBE === 'matrix') runMatrix();
else if (VIBE === 'void') runVoid();
else if (VIBE === 'space') runSpace();
else if (VIBE === 'vaporwave') runVaporwave();
else if (VIBE === 'glitch') runGlitchBg();
else if (VIBE === 'bsod') runBSOD();
else if (VIBE === 'reality100') runReality100();

// --- MATRIX RAIN ---
function runMatrix() {
    const cols = Math.floor(canvas.width / 20);
    const drops = Array(cols).fill(1);
    const matrixChars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ0123456789ABCDEF';
    
    setInterval(() => {
        ctx.fillStyle = 'rgba(0,0,0,0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00FF41';
        ctx.font = '15px Share Tech Mono';
        
        drops.forEach((y, i) => {
            const char = matrixChars[Math.floor(Math.random() * matrixChars.length)];
            ctx.fillStyle = y * 20 < 50 ? '#FFFFFF' : '#00FF41';
            ctx.fillText(char, i * 20, y * 20);
            
            if (y * 20 > canvas.height && Math.random() > 0.975) drops[i] = 0;
            drops[i]++;
        });
    }, 50);
}

// --- VOID PARTICLES ---
function runVoid() {
    const particles = Array.from({length: 80}, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        opacity: Math.random()
    }));
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx; p.y += p.vy;
            p.opacity += (Math.random() - 0.5) * 0.02;
            p.opacity = Math.max(0.1, Math.min(1, p.opacity));
            if (p.x < 0) p.x = canvas.width;
            if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height;
            if (p.y > canvas.height) p.y = 0;
            
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// --- SPACE STARS ---
function runSpace() {
    const stars = Array.from({length: 200}, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        z: Math.random() * canvas.width,
        r: Math.random() * 2
    }));
    
    function animate() {
        ctx.fillStyle = 'rgba(0,0,17,0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        stars.forEach(s => {
            s.z -= 2;
            if (s.z <= 0) { s.z = canvas.width; s.x = Math.random() * canvas.width; s.y = Math.random() * canvas.height; }
            
            const px = (s.x - canvas.width/2) * (canvas.width / s.z) + canvas.width/2;
            const py = (s.y - canvas.height/2) * (canvas.width / s.z) + canvas.height/2;
            const size = (1 - s.z / canvas.width) * 3;
            const opacity = 1 - s.z / canvas.width;
            
            ctx.beginPath();
            ctx.arc(px, py, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0,245,255,${opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// --- VAPORWAVE SYNTHWAVE ---
function runVaporwave() {
    let time = 0;
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Floating geometric shapes
        for (let i = 0; i < 5; i++) {
            ctx.save();
            ctx.translate(
                canvas.width * 0.5 + Math.sin(time * 0.5 + i) * 200,
                canvas.height * 0.3 + Math.cos(time * 0.3 + i) * 100
            );
            ctx.rotate(time * 0.5 + i);
            ctx.strokeStyle = i % 2 === 0 ? `rgba(255,113,206,0.3)` : `rgba(1,205,254,0.3)`;
            ctx.lineWidth = 1;
            ctx.strokeRect(-30, -30, 60, 60);
            ctx.restore();
        }
        time += 0.01;
        requestAnimationFrame(animate);
    }
    animate();
}

// --- GLITCH BACKGROUND ---
function runGlitchBg() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const y = Math.random() * canvas.height;
            const h = Math.random() * 20;
            ctx.fillStyle = 'rgba(255,0,0,0.1)';
            ctx.fillRect(0, y, canvas.width, h);
            ctx.fillStyle = 'rgba(0,0,255,0.1)';
            ctx.fillRect(Math.random() * 10, y + 2, canvas.width, h);
            
            setTimeout(() => ctx.clearRect(0, 0, canvas.width, canvas.height), 100);
        }
    }, 200);
}

// --- BSOD ---
function runBSOD() {
    // Nothing on canvas, the overlay handles it
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// ========================
// TITLE SCRAMBLE (all vibes)
// ========================
const titleEl = document.querySelector('.main-title');
const originalTitle = titleEl.textContent;
const glitchChars = '!@#$%^&*<>?/\\|{}[]';

setInterval(() => {
    if (Math.random() > 0.85) {
        let scrambled = '';
        for (let i = 0; i < originalTitle.length; i++) {
            scrambled += Math.random() > 0.6 
                ? glitchChars[Math.floor(Math.random() * glitchChars.length)]
                : originalTitle[i];
        }
        titleEl.textContent = scrambled;
        setTimeout(() => titleEl.textContent = originalTitle, 150);
    }
}, 2000);

// --- REALITY 100% — Golden particles + reality meter locked at 100 ---
function runReality100() {
    // Override reality meter to 100%
    document.getElementById('reality-percent').textContent = '100%';
    document.querySelector('.meter-fill').style.setProperty('--fill-width', '100%');
    document.querySelector('.meter-fill').style.background = '#FFD700';
    document.querySelector('.meter-fill').style.boxShadow = '0 0 20px #FFD700';

    const particles = Array.from({length: 150}, () => ({
        x: Math.random() * canvas.width,
        y: canvas.height + 10,
        r: Math.random() * 3 + 1,
        vx: (Math.random() - 0.5) * 1,
        vy: -(Math.random() * 2 + 0.5),
        opacity: Math.random(),
        hue: 40 + Math.random() * 20
    }));

    function animate() {
        ctx.fillStyle = 'rgba(10,10,10,0.15)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.opacity -= 0.003;
            if (p.y < 0 || p.opacity <= 0) {
                p.x = Math.random() * canvas.width;
                p.y = canvas.height + 10;
                p.opacity = 1;
            }
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${p.hue}, 100%, 60%, ${p.opacity})`;
            ctx.fill();
        });
        requestAnimationFrame(animate);
    }
    animate();
}