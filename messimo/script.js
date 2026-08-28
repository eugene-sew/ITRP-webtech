// Messimo UI Interactive Logic
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.work-card');
    const optionsTrack = document.getElementById('optionsTrack');
    const nextSlideBtn = document.getElementById('nextSlideBtn');
    const continueBtn = document.getElementById('continueBtn');
    const backBtn = document.getElementById('backBtn');
    const dots = document.querySelectorAll('.carousel-dots .dot');

    // Handle Selection of Work Cards
    cards.forEach(card => {
        card.addEventListener('click', () => {
            selectCard(card);
        });

        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                selectCard(card);
            }
        });
    });

    function selectCard(selectedCard) {
        cards.forEach(card => {
            card.classList.remove('selected');
            card.setAttribute('aria-pressed', 'false');
        });

        selectedCard.classList.add('selected');
        selectedCard.setAttribute('aria-pressed', 'true');
    }

    // Handle Next Arrow Carousel scroll
    if (nextSlideBtn && optionsTrack) {
        nextSlideBtn.addEventListener('click', () => {
            const scrollAmount = 140;
            const maxScroll = optionsTrack.scrollWidth - optionsTrack.clientWidth;
            
            if (optionsTrack.scrollLeft >= maxScroll - 10) {
                optionsTrack.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                optionsTrack.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        });

        // Update dots state based on scroll
        optionsTrack.addEventListener('scroll', () => {
            const scrollPercent = optionsTrack.scrollLeft / (optionsTrack.scrollWidth - optionsTrack.clientWidth || 1);
            dots.forEach((dot, index) => {
                dot.className = 'dot';
                if (scrollPercent < 0.33 && index === 0) dot.className = 'dot active';
                else if (scrollPercent >= 0.33 && scrollPercent < 0.66 && index === 1) dot.className = 'dot mid';
                else if (scrollPercent >= 0.66 && index === 2) dot.className = 'dot active';
            });
        });
    }

    // Action button handlers
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            const currentSelection = document.querySelector('.work-card.selected');
            const title = currentSelection ? currentSelection.querySelector('.card-title').innerText.replace('\n', ' ') : 'None';
            continueBtn.style.transform = 'scale(0.96)';
            setTimeout(() => {
                continueBtn.style.transform = '';
            }, 150);
        });
    }

    if (backBtn) {
        backBtn.addEventListener('click', () => {
            backBtn.style.transform = 'scale(0.96)';
            setTimeout(() => {
                backBtn.style.transform = '';
            }, 150);
        });
    }
});
