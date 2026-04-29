export function initEditor(lenisInstance, updateCallback) {
    const editorToggle = document.getElementById('editor-toggle');
    const editorPanel = document.getElementById('editor-panel');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.panel');
    const applyBtn = document.getElementById('apply-all');

    if (!editorToggle) return;

    editorToggle.addEventListener('click', () => {
        editorPanel.classList.toggle('editor-collapsed');
    });

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            const target = document.getElementById(`tab-${btn.dataset.tab}`);
            if (target) target.classList.add('active');
        });
    });

    applyBtn.addEventListener('click', () => {
        const settings = {
            lerp: parseFloat(document.getElementById('lerp').value),
            cardWidth: document.getElementById('card-width').value,
            skewIntensity: document.getElementById('skew-intensity').value,
            zoomScale: document.getElementById('zoom-scale').value,
            parallaxStrength: document.getElementById('parallax-strength').value,
            stackGap: document.getElementById('stack-gap').value,
            typoSpeed: document.getElementById('typo-speed').value,
            revealSize: document.getElementById('reveal-size').value,
            staggerDelay: parseFloat(document.getElementById('stagger-delay').value),
            marqueeSpeed: document.getElementById('marquee-speed').value,
            colors: {
                hero: document.getElementById('color-hero').value,
                horizontal: document.getElementById('color-horizontal').value,
                zaxis: document.getElementById('color-zaxis').value,
                accent: document.getElementById('color-accent').value
            }
        };

        // Apply CSS Variables immediately
        document.documentElement.style.setProperty('--accent', settings.colors.accent);
        document.documentElement.style.setProperty('--bg-hero', settings.colors.hero);
        document.documentElement.style.setProperty('--bg-horizontal', settings.colors.horizontal);
        document.documentElement.style.setProperty('--bg-zaxis', settings.colors.zaxis);
        
        // Apply Lenis Lerp
        if (lenisInstance) lenisInstance.options.lerp = settings.lerp;

        // Apply Marquee Speed via CSS
        const marqueeContent = document.querySelector('.marquee-content');
        if (marqueeContent) marqueeContent.style.animationDuration = `${settings.marqueeSpeed}s`;

        // Notify main.js to update GSAP animations
        if (updateCallback) updateCallback(settings);

        // Feedback
        applyBtn.innerText = "Güncellendi!";
        setTimeout(() => applyBtn.innerText = "Tümünü Uygula", 2000);
    });
}
