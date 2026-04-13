// --- Advanced Audio Engine (Fixes all overlapping issues) ---
const crossFade = (id) => {
    ['a1','a2','a3','a4','a5','a6'].forEach(m => {
        const a = document.getElementById(m);
        // Force kill any ongoing GSAP fades on this audio to prevent overlapping conflicts
        gsap.killTweensOf(a); 
        
        if(m === id) { 
            if(a.paused) {
                a.volume = 0; 
                let playPromise = a.play();
                if (playPromise !== undefined) {
                    playPromise.catch(e => console.log("Audio play blocked", e));
                }
            }
            gsap.to(a, {volume: 0.8, duration: 2.5}); // Swells the new song
        } else { 
            if(!a.paused) {
                // Fades out the old song quickly and pauses it completely
                gsap.to(a, {volume: 0, duration: 1.5, onComplete: () => a.pause()}); 
            }
        }
    });
};

const transitionScene = (outId, inId, cb) => {
    gsap.to(outId, { opacity: 0, duration: 1.2, ease: "power2.inOut", onComplete: () => {
        document.querySelector(outId).style.display = 'none';
        const next = document.querySelector(inId);
        next.style.display = (inId === '#s10') ? 'block' : 'flex';
        gsap.fromTo(next, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.8, ease: "power2.out" });
        if(cb) cb();
    }});
};

// Easter Eggs Reveal function
function revealSecret(text) {
    document.getElementById('secret-text').innerText = text;
    const modal = document.getElementById('secret-modal');
    modal.style.display = 'flex';
    gsap.fromTo('.modal-box', {scale: 0.8, opacity: 0}, {scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)"});
    document.getElementById('sfx-pop').play();
}

// 1. Gateway
function gatekeeper() {
    if(document.getElementById('pass').value === "15042010") {
        // Pre-warm audio contexts on user interaction
        ['a1','a2','a3','a4','a5','a6','sfx-pop','sfx-blow'].forEach(id => {
            let el = document.getElementById(id);
            let p = el.play();
            if (p !== undefined) { p.then(() => el.pause()).catch(() => {}); }
        });
        
        transitionScene('#s1', '#s-intro', () => {
            crossFade('a1');
        });
    } else {
        const e = document.getElementById('err'); e.style.display = 'block';
        gsap.fromTo(e, {x:-10}, {x:10, duration:0.1, repeat:5, yoyo:true});
    }
}

// Intro Logic (Ankhon Mein Teri)
let introTaps = 0;
function revealIntro(num, el, text) {
    if(el.innerHTML === '🤍') {
        el.innerHTML = '❤️';
        el.style.filter = 'drop-shadow(0 0 25px red)';
        document.getElementById(`intro-msg-${num}`).innerText = text;
        document.getElementById(`intro-msg-${num}`).style.opacity = 1;
        document.getElementById('sfx-pop').play();
        introTaps++;
        
        if(introTaps === 3) {
            setTimeout(() => {
                const btn = document.getElementById('btn-start-journey');
                btn.style.display = 'block';
                gsap.fromTo(btn, {opacity: 0, y: 20}, {opacity: 1, y: 0, duration: 1});
            }, 1500);
        }
    }
}

// 2. Childhood
function toNostalgia() {
    crossFade('a2');
    transitionScene('#s-intro', '#s2', () => {
        document.querySelectorAll('.wipe-cvs').forEach(cvs => {
            const ctx = cvs.getContext('2d');
            cvs.width = 280; cvs.height = 380;
            // Golden fog effect
            const grd = ctx.createLinearGradient(0, 0, 280, 380);
            grd.addColorStop(0, "#d4af37"); grd.addColorStop(1, "#b8860b");
            ctx.fillStyle = grd; ctx.fillRect(0,0,280,380);
            ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.font = "bold 18px Cinzel"; ctx.textAlign="center";
            ctx.shadowBlur = 10; ctx.shadowColor = "black";
            ctx.fillText("ERASE TIME", 140, 190);
            
            let p = 0;
            const wipe = (e) => {
                const r = cvs.getBoundingClientRect();
                const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
                const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
                ctx.globalCompositeOperation = 'destination-out';
                ctx.beginPath(); ctx.arc(x,y,40,0,Math.PI*2); ctx.fill();
                p++; 
                if(p > 75 && document.getElementById('next-s2').style.display !== 'block') {
                    document.getElementById('next-s2').style.display = 'block';
                    gsap.fromTo('#next-s2', {opacity:0}, {opacity:1, duration: 1});
                }
            };
            cvs.addEventListener('mousemove', wipe); cvs.addEventListener('touchmove', wipe);
        });
    });
}

// 3. Adult Photos
function toAdult() { 
    crossFade('a3'); 
    transitionScene('#s2', '#s3'); 
}

// 4. Mirror
function toMirror() {
    transitionScene('#s3', '#s4', () => {
        const cvs = document.getElementById('mirror-cvs');
        const ctx = cvs.getContext('2d');
        cvs.width = 300; cvs.height = 420;
        ctx.fillStyle = 'rgba(230, 240, 255, 0.95)'; ctx.fillRect(0,0,300,420);
        ctx.fillStyle = "#111"; ctx.font = "bold 16px Cinzel"; ctx.textAlign="center";
        ctx.fillText("WIPE THE STEAM", 150, 210);

        let p = 0;
        const wipe = (e) => {
            const r = cvs.getBoundingClientRect();
            const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
            const y = (e.touches ? e.touches[0].clientY : e.clientY) - r.top;
            ctx.globalCompositeOperation = 'destination-out';
            
            const radGrd = ctx.createRadialGradient(x, y, 10, x, y, 50);
            radGrd.addColorStop(0, 'rgba(0,0,0,1)');
            radGrd.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = radGrd;
            ctx.beginPath(); ctx.arc(x,y,50,0,Math.PI*2); ctx.fill();
            
            p++; if(p > 85 && document.getElementById('next-s4').style.display !== 'block') {
                document.getElementById('next-s4').style.display = 'block';
                gsap.fromTo('#next-s4', {opacity:0}, {opacity:1, duration: 1});
            }
        };
        cvs.addEventListener('mousemove', wipe); cvs.addEventListener('touchmove', wipe);
    });
}

// 5. Star Map (Fixed coordinates for reliable tapping)
function toStarMap() {
    transitionScene('#s4', '#s5', () => {
        const cvs = document.getElementById('star-map');
        const ctx = cvs.getContext('2d');
        cvs.width = window.innerWidth; cvs.height = window.innerHeight;
        
        // Pushed the constellation down (cy + 40) so it doesn't overlap the top text
        const cx = cvs.width/2; const cy = (cvs.height/2) + 40;
        const pts = [
            {x: cx, y: cy + 100}, {x: cx - 80, y: cy + 20}, {x: cx - 100, y: cy - 60},
            {x: cx - 40, y: cy - 100}, {x: cx, y: cy - 50}, {x: cx + 40, y: cy - 100},
            {x: cx + 100, y: cy - 60}, {x: cx + 80, y: cy + 20}
        ];
        let step = 0;

        const draw = () => {
            ctx.clearRect(0,0,cvs.width,cvs.height);
            pts.forEach((p, i) => {
                ctx.fillStyle = i <= step ? "#fff" : "rgba(255,255,255,0.2)";
                ctx.shadowBlur = i <= step ? 25 : 0; ctx.shadowColor = "gold";
                ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI*2); ctx.fill();
                if(i < step && i < pts.length - 1) {
                    ctx.strokeStyle = "rgba(212,175,55,0.8)"; ctx.lineWidth = 3;
                    ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[i+1].x, pts[i+1].y); ctx.stroke();
                }
            });
            if(step === pts.length) {
                ctx.beginPath(); ctx.moveTo(pts[pts.length-1].x, pts[pts.length-1].y); ctx.lineTo(pts[0].x, pts[0].y); ctx.stroke();
                ctx.shadowBlur = 40; ctx.fillStyle = "#fff2b2"; ctx.font = "italic 26px 'Cormorant Garamond'"; ctx.textAlign = "center";
                ctx.fillText("Our stars were meant to cross.", cx, cy + 160);
            }
        };

        cvs.addEventListener('click', (e) => {
            if (step < pts.length) {
                if(Math.hypot(pts[step].x - e.clientX, pts[step].y - e.clientY) < 60) {
                    step++; document.getElementById('sfx-pop').play(); draw();
                    if(step === pts.length) {
                        confetti({ particleCount: 150, spread: 90, colors: ['#d4af37', '#ffffff'] });
                        setTimeout(() => {
                            crossFade('a4'); // 96 BGM Starts!
                            transitionScene('#s5', '#s6');
                        }, 3500);
                    }
                }
            }
        });
        draw();
    });
}

// 6. Perfect Cake Blow
let candlesOut = 0;
function blowCandle(flameEl) {
    if(flameEl.style.display !== 'none') {
        flameEl.style.display = 'none';
        document.getElementById('sfx-blow').currentTime = 0; 
        document.getElementById('sfx-blow').play();
        
        confetti({ particleCount: 10, spread: 30, origin: { y: flameEl.getBoundingClientRect().top / window.innerHeight }, colors: ['#aaaaaa', '#ffffff'] });
        
        candlesOut++;
        if(candlesOut === 3) {
            confetti({ particleCount: 300, spread: 120, origin: { y: 0.6 } });
            setTimeout(() => transitionScene('#s6', '#s7'), 2500);
        }
    }
}

// 7. Cinema
function playStory() {
    document.getElementById('v-play').style.display = 'none';
    const v = document.getElementById('vid');
    v.play();
    v.onended = () => transitionScene('#s7', '#s8');
}

// 8. Elegant Gifts
let gCount = 0;
function gift(el, emo, txt) {
    if(el.innerHTML === '✨') {
        document.getElementById('sfx-pop').play();
        el.innerHTML = `<span style="font-size:2.5rem; filter: drop-shadow(0 5px 10px rgba(0,0,0,0.5));">${emo}</span>`;
        document.getElementById('gift-msg').innerHTML = txt;
        el.style.background = 'rgba(212,175,55,0.3)';
        el.style.borderColor = '#fff';
        confetti({ particleCount: 25, scalar: 1.2, colors: ['#d4af37', '#ff7eb3'] });
        gCount++; 
        if(gCount >= 6) {
            const btn = document.getElementById('btn-final');
            btn.style.display = 'block';
            gsap.fromTo(btn, {opacity:0, scale:0.8}, {opacity:1, scale:1, duration: 1});
        }
    }
}

// 8.5 Teaser Page
function toTeaser() {
    crossFade('a6'); 
    transitionScene('#s8', '#s9', () => {
        setTimeout(() => {
            const btn = document.getElementById('btn-masterpiece');
            btn.style.display = 'block';
            gsap.fromTo(btn, {opacity: 0, y: 20}, {opacity: 1, y: 0, duration: 1.5});
        }, 7500);
    });
}

// 9. The Final Sanctuary
function toSanctuary() {
    crossFade('a5'); 
    transitionScene('#s9', '#s10', () => {
        document.body.style.overflowY = 'auto'; 
        startPetals();
        typeLetter();
    });
}

function startPetals() {
    const container = document.getElementById('petal-container');
    setInterval(() => {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        petal.style.left = Math.random() * 100 + 'vw';
        petal.style.animationDuration = (Math.random() * 4 + 5) + 's'; 
        petal.style.opacity = Math.random() * 0.5 + 0.4;
        const scale = Math.random() * 0.6 + 0.4;
        petal.style.transform = `scale(${scale})`;
        container.appendChild(petal);
        setTimeout(() => petal.remove(), 9000);
    }, 350); 
}

// Smooth Typewriter
function typeLetter() {
    const rawHTML = document.getElementById('hidden-letter').innerHTML;
    const target = document.getElementById('typewriter-canvas');
    let i = 0;
    let isTag = false;
    let textBuffer = '';

    function type() {
        if (i < rawHTML.length) {
            let char = rawHTML.charAt(i);
            if (char === '<') isTag = true;
            textBuffer += char;
            if (char === '>') isTag = false;
            
            target.innerHTML = textBuffer + "<span style='border-right: 2px solid #1a0205; animation: blink 1s infinite;'>&nbsp;</span>";
            i++;
            
            let speed = isTag ? 0 : (char === ',' || char === '.') ? 400 : 45;
            setTimeout(type, speed);
        } else {
            target.innerHTML = textBuffer; 
        }
    }
    setTimeout(type, 2000); 
}

// Global Ambient Starfield
const sCvs = document.getElementById('starfield');
const sCtx = sCvs.getContext('2d');
sCvs.width = window.innerWidth; sCvs.height = window.innerHeight;
const stars = Array.from({length: 150}, () => ({ x: Math.random()*sCvs.width, y: Math.random()*sCvs.height, r: Math.random()*1.8, v: Math.random()*0.2 }));
function animateStars() {
    sCtx.clearRect(0,0,sCvs.width,sCvs.height);
    sCtx.fillStyle = "rgba(212,175,55,0.7)";
    stars.forEach(s => {
        sCtx.beginPath(); sCtx.arc(s.x, s.y, s.r, 0, Math.PI*2); sCtx.fill();
        s.y -= s.v; if(s.y < 0) s.y = sCvs.height;
    });
    requestAnimationFrame(animateStars);
}
animateStars();