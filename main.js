// GSAP Master Laboratory - Main Logic
gsap.registerPlugin(ScrollTrigger);

// Initial Settings
let settings = {
    lerp: 0.1,
    cardWidth: 100,
    skewIntensity: 10,
    zoomScale: 20,
    parallaxStrength: 100,
    stackGap: 400,
    typoSpeed: 20,
    revealSize: 150,
    staggerDelay: 0.05,
    marqueeSpeed: 20
};

// 1. Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    lerp: settings.lerp
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});

// Animation Storage
let animations = {
    horizontal: null,
    skew: null,
    parallax: [],
    zoom: null,
    stack: [],
    typo: [],
    reveal: null,
    stagger: null,
    svg: null
};

// --- 2. Horizontal Scroll Section ---
function initHorizontal() {
    const horizontalTrack = document.querySelector('.horizontal-track');
    if (animations.horizontal) animations.horizontal.kill();
    
    animations.horizontal = gsap.to(horizontalTrack, {
        x: () => -(horizontalTrack.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
            trigger: ".horizontal",
            start: "top top",
            end: () => `+=${horizontalTrack.scrollWidth}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true
        }
    });
}

// --- 3. Skew Effect (On dedicated cards) ---
function initSkew() {
    if (animations.skew) animations.skew.kill();
    
    let proxy = { skew: 0 },
        skewSetter = gsap.quickSetter(".skew-card", "skewY", "deg"),
        clamp = gsap.utils.clamp(-settings.skewIntensity, settings.skewIntensity);

    animations.skew = ScrollTrigger.create({
        trigger: ".skew-section",
        onUpdate: (self) => {
            let skew = clamp(self.getVelocity() / -300);
            if (Math.abs(skew) > Math.abs(proxy.skew)) {
                proxy.skew = skew;
                gsap.to(proxy, {
                    skew: 0,
                    duration: 0.8,
                    ease: "power3",
                    overwrite: true,
                    onUpdate: () => skewSetter(proxy.skew)
                });
            }
        }
    });
}

// --- 4. Parallax Layers (Dedicated Section) ---
function initParallax() {
    animations.parallax.forEach(a => a.kill());
    animations.parallax = [];

    const animBg = gsap.to(".layer-bg", {
        yPercent: settings.parallaxStrength / 2,
        scrollTrigger: {
            trigger: ".parallax-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    const animFront = gsap.to(".layer-front", {
        yPercent: -settings.parallaxStrength,
        scrollTrigger: {
            trigger: ".parallax-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });

    animations.parallax.push(animBg, animFront);
}

// --- 5. Z-Axis Journey ---
function initZoom() {
    if (animations.zoom) animations.zoom.kill();
    
    animations.zoom = gsap.timeline({
        scrollTrigger: {
            trigger: ".z-axis",
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true
        }
    });

    animations.zoom.to(".zoom-image-container", {
        scale: settings.zoomScale,
        opacity: 0,
        ease: "none"
    }, 0);

    animations.zoom.from(".zoom-text", {
        scale: 0.5,
        opacity: 0,
        ease: "power2.out"
    }, 0);
}

// --- 6. Stacking Cards ---
function initStacking() {
    animations.stack.forEach(a => a.kill());
    animations.stack = [];

    const cards = document.querySelectorAll('.stack-card');
    cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        
        const anim = gsap.to(card, {
            scale: 1 - (cards.length - i) * 0.05,
            opacity: 0.3,
            scrollTrigger: {
                trigger: card,
                start: "top 15%",
                endTrigger: ".stacking",
                end: "bottom 15%",
                scrub: true,
                pinSpacing: false
            }
        });
        animations.stack.push(anim);
    });
}

// --- 7. Typography Parallax ---
function initTypo() {
    animations.typo.forEach(a => a.kill());
    animations.typo = [];

    const animLeft = gsap.to(".typo-left", {
        xPercent: -settings.typoSpeed,
        scrollTrigger: {
            trigger: ".typography",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
    
    const animRight = gsap.to(".typo-right", {
        xPercent: settings.typoSpeed,
        scrollTrigger: {
            trigger: ".typography",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
    
    animations.typo.push(animLeft, animRight);
}

// --- 8. Clip-Path Reveal ---
function initReveal() {
    if (animations.reveal) animations.reveal.kill();
    
    animations.reveal = gsap.to(".reveal-mask", {
        width: `${settings.revealSize}vmax`,
        height: `${settings.revealSize}vmax`,
        borderRadius: "0%",
        scrollTrigger: {
            trigger: ".reveal",
            start: "top top",
            end: "bottom top",
            scrub: true,
            pin: true
        }
    });
}

// --- 9. Text Stagger ---
function initStagger() {
    if (animations.stagger) animations.stagger.kill();
    
    const staggerText = document.querySelector('.stagger-text');
    if (staggerText) {
        const text = "11. GELECEĞİ TASARLA";
        staggerText.innerHTML = text.split('').map(char => `<span class="char">${char === ' ' ? '&nbsp;' : char}</span>`).join('');
        
        animations.stagger = gsap.from(".char", {
            y: 100,
            opacity: 0,
            stagger: settings.staggerDelay,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: ".stagger",
                start: "top 60%",
                end: "bottom 80%",
                toggleActions: "play none none reverse"
            }
        });
    }
}

// --- 10. SVG Drawing ---
function initSVG() {
    if (animations.svg) animations.svg.kill();
    const path = document.querySelector("#signature-path");
    const pathLength = path.getTotalLength();

    gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength
    });

    animations.svg = gsap.to(path, {
        strokeDashoffset: 0,
        scrollTrigger: {
            trigger: ".footer",
            start: "top 80%",
            end: "bottom 20%",
            scrub: true
        }
    });
}

// Master Init Function
function initAll() {
    initHorizontal();
    initSkew();
    initParallax();
    initZoom();
    initStacking();
    initTypo();
    initReveal();
    initStagger();
    initSVG();
}

// Initialize Everything
initAll();

// Handle Editor Updates
import { initEditor } from './editor/editor.js';

initEditor(lenis, (newSettings) => {
    settings = { ...settings, ...newSettings };
    document.documentElement.style.setProperty('--card-width', `${settings.cardWidth}vw`);
    initAll();
    ScrollTrigger.refresh();
});

console.log("GSAP Master Laboratory initialized with separate sections.");
