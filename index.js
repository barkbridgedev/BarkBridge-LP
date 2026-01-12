document.addEventListener('DOMContentLoaded', () => {
    // faq accordion logic
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('h4');
        // create a wrapper for the answer to animate smoohtly
        const answer = item.querySelector('p');
        answer.style.display = 'none'; // hide initially
        // add click event
        item.addEventListener('click', () => {
            const isOpen = answer.style.display == 'block';
            // close all other items
            faqItems.forEach(otherItem => {
                otherItem.querySelector('p').style.display = 'none';
                otherItem.querySelector('h4').style.color = '#1e293b';
            });
            // toggle current item
            if (!isOpen) {
                answer.style.display = 'block';
                question.style.color = '#88daf4';

                // add smooth animation logic
            }
        });
        item.style.cursor = 'pointer';
    });
    // scroll animations
    const observerOptions = {
        threshold: 0.1 // trigger when 10% of the item is visible
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // only animate once
            }
        });
    }, observerOptions);
    // select elements to animate
    const animatedElements = document.querySelectorAll('.feature-card, .hero-content, hero-image');
    animatedElements.forEach(el => {
        el.classList.add('fade-in-section'); // add initial hidden class
        observer.observe(el);
    });
});