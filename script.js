const logo = document.querySelector('.logo-text');
const letters = ['Talia', 'Gashler']
    .map(word => [...word]
        .map(char => `<span class="letter">${char}</span>`)
        .join(''))
    .join('<br>');

logo.innerHTML = `<span class="sr-only">Talia Gashler</span>
    <span aria-hidden="true">${letters}</span>`;

const chars = logo.querySelectorAll('.letter');
const radius = 40;

const center = el => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

chars.forEach(letter => {
    letter.addEventListener('mouseenter', () => {
        const a = center(letter);
        chars.forEach(other => {
            const b = center(other);
            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            const closeness = Math.max(0, 1 - distance / radius);
            other.style.fontWeight = 700 - 300 * closeness;
        });
    });
});

logo.addEventListener('mouseleave', () => {
    chars.forEach(letter => letter.style.fontWeight = '');
});

window.addEventListener('load', async () => {
    await document.fonts.ready;

    const widths = [...chars].map(c => c.getBoundingClientRect().width);
    chars.forEach((c, i) => c.style.width = `${widths[i]}px`);
});


//plays logo video only once
const video = document.querySelector('.logo-wrapper video');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let seen = false;
try {
    seen = sessionStorage.getItem('logoPlayed') === 'true';
    sessionStorage.setItem('logoPlayed', 'true');
} catch { }

const showLastFrame = () => {
    video.currentTime = video.duration;
};

if (seen || reduceMotion) {
    if (video.readyState >= 1) showLastFrame();
    else video.addEventListener('loadedmetadata', showLastFrame, { once: true });
} else {
    video.play().catch(() => { });
}