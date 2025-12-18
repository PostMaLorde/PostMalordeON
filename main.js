import '../styles/main.css';
import { trackClick } from './js/utils.js';
import { initAnimations } from './js/anim.js';
import { initMatrix } from './js/matrix.js';
import { initHackerText } from './js/hacker-text.js';

document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    initMatrix();
    initHackerText();

    // Delegation for navigation
    document.body.addEventListener('click', (e) => {
        const card = e.target.closest('.nav-card');
        if (card) {
            const href = card.getAttribute('data-href');
            const label = card.querySelector('.nav-card__label').textContent;

            if (href) {
                trackClick(label);
                // Allow default behavior (navigation) or handle SPA routing if needed
                // window.location.href = href; (HTML anchor handles this usually, but if div-based:)
                if (!e.target.closest('a')) {
                    window.location.href = href;
                }
            }
        }
    });
});
