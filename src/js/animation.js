if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting }
            of entries) {
            if (!isIntersecting) {
                continue;
            }

            target.classList.remove('reveal-pending');
            target.classList.add('reveal-visible');
            observer.unobserve(target);
        }
    }, { threshold: 0.5 });

    for (const element of document.querySelectorAll('[data-reveal]')) {
        element.classList.add('reveal-pending');
        observer.observe(element);
    }
}