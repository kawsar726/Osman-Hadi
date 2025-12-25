document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Intersection Observer for Scroll Animations
    // ---------------------------------------------
    const scrollElements = document.querySelectorAll('[data-scroll]');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('is-visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            }
        });
    };

    // Initial check
    handleScrollAnimation();
    
    // Listen for scroll
    window.addEventListener('scroll', () => {
        handleScrollAnimation();
    });


    // 2. Parallax Effect for Hero Background
    // ---------------------------------------------
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scrollPosition = window.pageYOffset;
        if(scrollPosition <= window.innerHeight) {
            // Move background slower than scroll
            heroBg.style.transform = `translateY(${scrollPosition * 0.5}px) scale(1.1)`;
        }
    });


    // 3. Lightbox Functionality
    // ---------------------------------------------
    const modal = document.getElementById("lightbox");
    const modalImg = document.getElementById("lightbox-img");
    const galleryItems = document.querySelectorAll(".gallery-item img");
    const closeBtn = document.querySelector(".close-lightbox");

    galleryItems.forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = "flex";
            modalImg.src = img.src;
            document.body.style.overflow = "hidden"; // Prevent background scroll
        });
    });

    // Close logic
    const closeModal = () => {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }

    closeBtn.addEventListener('click', closeModal);

    // Close on clicking outside image
    modal.addEventListener('click', (e) => {
        if(e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape" && modal.style.display === "flex") {
            closeModal();
        }
    });
});