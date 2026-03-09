document.addEventListener("DOMContentLoaded", () => {
    const langToggle = document.getElementById("langToggle");
    const htmlTag = document.documentElement;

    let currentLang = "en";

    langToggle.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "ur" : "en";
        htmlTag.setAttribute("lang", currentLang);
        
        document.querySelectorAll("[data-en]").forEach(el => {
            el.textContent = el.getAttribute(`data-${currentLang}`);
        });
    });

    // Simulate progress bar animation for donation tracker
    const progressFill = document.querySelector('.progress-fill');
    setTimeout(() => {
        progressFill.style.width = '80%';
        const raisedEl = document.querySelector('.tracker-stats span:first-child');
        
        // Update stats
        raisedEl.setAttribute('data-en', '$8,000 Raised');
        raisedEl.setAttribute('data-ur', '$8,000 جمع ہوئے');
        
        if (currentLang === 'en') {
            raisedEl.textContent = '$8,000 Raised';
        } else {
            raisedEl.textContent = '$8,000 جمع ہوئے';
        }
    }, 500); // Trigger animation slightly after load
});
