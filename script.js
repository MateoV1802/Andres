document.addEventListener('DOMContentLoaded', () => {
    console.log('Premium Bootstrap Dropdowns demonstration loaded.');

    // Mouse movement interactive glow effect for the background orbs
    const orb1 = document.querySelector('.glow-orb-1');
    const orb2 = document.querySelector('.glow-orb-2');

    if (orb1 && orb2) {
        window.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth - 0.5;
            const mouseY = e.clientY / window.innerHeight - 0.5;

            // Move the orbs slightly in opposite directions to create a subtle depth parallax
            orb1.style.transform = `translate(${mouseX * 40}px, ${mouseY * 40}px)`;
            orb2.style.transform = `translate(${mouseX * -35}px, ${mouseY * -35}px)`;
        });
    }
});
