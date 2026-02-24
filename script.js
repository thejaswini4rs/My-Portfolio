// ==========================================================
// 1. SELECT ELEMENTS
// ==========================================================
const themeCheckboxes = document.querySelectorAll('.theme-checkbox');
const mainSite = document.getElementById('main-site');
const bodyControl = document.getElementById('body-control');
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const dotsIcon = document.getElementById('dots-icon');
const closeIcon = document.getElementById('close-icon');


// ==========================================================
// 2. THEME LOGIC
// ==========================================================
function applyTheme(isDark) {
    if (isDark) {
        mainSite.classList.add('dark-mode');
        bodyControl.style.backgroundColor = "#121620";
        localStorage.setItem('theme', 'dark');
    } else {
        mainSite.classList.remove('dark-mode');
        bodyControl.style.backgroundColor = "white";
        localStorage.setItem('theme', 'light');
    }
    themeCheckboxes.forEach(cb => { cb.checked = isDark; });
}

themeCheckboxes.forEach(cb => {
    cb.addEventListener('change', (e) => applyTheme(e.target.checked));
});


// ==========================================================
// 3. MOBILE MENU LOGIC
// ==========================================================
if (menuToggle) {
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation(); 
        
        navMenu.classList.toggle('mobile-active');
        document.body.classList.toggle('menu-open');

        if (navMenu.classList.contains('mobile-active')) {
            dotsIcon.style.display = 'none';
            closeIcon.style.display = 'block';
            document.body.style.overflow = 'hidden';
        } else {
            dotsIcon.style.display = 'block';
            closeIcon.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}


// ==========================================================
// 4. AUTO-CLOSE MENU WHEN LINK IS CLICKED
// ==========================================================
document.querySelectorAll('.nav-links li').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('mobile-active')) {
            navMenu.classList.remove('mobile-active');
            document.body.classList.remove('menu-open');
            dotsIcon.style.display = 'block';
            closeIcon.style.display = 'none';
            document.body.style.overflow = 'auto'; 
        }
    });
});


// ==========================================================
// 5. INITIALIZATION & LOADER
// ==========================================================
window.addEventListener('load', () => {
    const savedTheme = localStorage.getItem('theme');
    applyTheme(savedTheme === 'dark');

    setTimeout(() => {
        const loader = document.querySelector('#loader');
        if (loader) loader.style.display = 'none';
        if (mainSite) {
            mainSite.style.display = 'block';
            bodyControl.style.overflow = "auto";
        }
    }, 2500);
});


// ==========================================================
// 6. SCROLL REVEAL - LEFT & RIGHT SECTIONS
// ==========================================================
document.addEventListener("DOMContentLoaded", function() {
    const options = { threshold: 0.1 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    const sections = document.querySelectorAll('.left-section, .right-section');

    sections.forEach(section => {
        section.classList.add('reveal-on-scroll');
        observer.observe(section);
    });
});


// ==========================================================
// 7. GIF VISIBILITY OBSERVER
// ==========================================================
document.addEventListener("DOMContentLoaded", function() {
    const gifContainer = document.querySelector('.right-section');
    
    if (gifContainer) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    console.log("GIF is now visible on screen!"); 
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        observer.observe(gifContainer);
    } else {
        console.error("Could not find .right-section in the HTML!");
    }
});


// ==========================================================
// 8. PATH SKILLS SECTION REVEAL
// ==========================================================
document.addEventListener("DOMContentLoaded", function() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
            }
        });
    }, { threshold: 0.2 });

    observer.observe(document.querySelector('.path-skills-section'));
});


// ==========================================================
// 9. PROJECT CARDS SEQUENTIAL REVEAL
// ==========================================================
const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('active');
            }, index * 150); 
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card').forEach(card => {
    projectObserver.observe(card);
});


// ==========================================================
// 10. PATH ITEMS ANIMATION
// ==========================================================
const pathObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0) rotateX(0)";
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.path-item').forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(30px) rotateX(-10deg)";
    item.style.transition = "all 0.8s ease-out";
    pathObserver.observe(item);
});


// ==========================================================
// 11. SKILLS REVEAL-UP ANIMATION
// ==========================================================
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        threshold: 0.05,
        rootMargin: "0px 0px 50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, observerOptions);

    const skillItems = document.querySelectorAll(".reveal-up");
    skillItems.forEach((el) => {
        observer.observe(el);
    });
});