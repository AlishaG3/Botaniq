document.addEventListener('DOMContentLoaded', function() {
    const referenceLink = document.querySelector('a[href="#reference-link"]');
    const referencePage = document.getElementById('reference');
    const referenceClose = document.getElementById('reference-close');

    referenceLink.addEventListener('click', function(e) {
        e.preventDefault();
        referencePage.style.display = 'block';
    });

    referenceClose.addEventListener('click', function() {
        referencePage.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target === referencePage) {
            referencePage.style.display = 'none';
        }
    });
});