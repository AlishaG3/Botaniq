document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('.section');

    function checkSlide() {
        sections.forEach(section => {
            const slideInAt = (window.scrollY + window.innerHeight) - section.offsetHeight / 2;
            const sectionBottom = section.offsetTop + section.offsetHeight;
            const isHalfShown = slideInAt > section.offsetTop;
            const isNotScrolledPast = window.scrollY < sectionBottom;

            if (isHalfShown && isNotScrolledPast) {
                section.classList.add('active');
            } else {
                section.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', checkSlide);
    checkSlide();-
-
    sections.forEach(section => {
        section.addEventListener('mouseover', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });

        section.addEventListener('mouseout', function() {
            this.style.transform = 'scale(1)';
            this.style.transition = 'transform 0.3s ease';
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    const header = document.querySelector('header');
    const originalHeaderBg = getComputedStyle(header).backgroundColor;

    function headerScrollEffect() {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(0, 50, 35, 0.95)';
        } else {
            header.style.backgroundColor = originalHeaderBg;
        }
    }

    window.addEventListener('scroll', headerScrollEffect);
    headerScrollEffect();

    const introText = document.querySelector('.intro-text');
    introText.style.opacity = 0;
    setTimeout(() => {
        introText.style.transition = 'opacity 1s ease';
        introText.style.opacity = 1;
    }, 500);

    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseover', function() {
            this.style.transform = 'rotate(10deg)';
            this.style.transition = 'transform 0.3s ease';
        });

        link.addEventListener('mouseout', function() {
            this.style.transform = 'rotate(0deg)';
            this.style.transition = 'transform 0.3s ease';
        });
    });
});