/* ==========================
   HAMBURGER MENU TOGGLE
========================== */

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
});

/* ==========================
   CLOSE MOBILE MENU
========================== */

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
    });
});

/* ==========================
   SCROLL REVEAL ANIMATIONS
========================== */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(element => {
    revealObserver.observe(element);
});

/* ==========================
   SKILL PROGRESS ANIMATION
========================== */

const progressBars = document.querySelectorAll(".progress");

const progressObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {

                const progressBar = entry.target;
                const progressValue =
                    progressBar.getAttribute("data-progress");

                progressBar.style.width = progressValue + "%";

                observer.unobserve(progressBar);
            }
        });
    },
    {
        threshold: 0.3
    }
);

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});

/* ==========================
   CONTACT FORM VALIDATION
========================== */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    alert("Message sent successfully! Thank you for contacting me.");

    contactForm.reset();
});

/* ==========================
   NAVBAR ACTIVE LINK
========================== */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.pageYOffset >= sectionTop &&
            window.pageYOffset < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {

        link.classList.remove("current");

        if (
            link.getAttribute("href") === "#" + currentSection
        ) {
            link.classList.add("current");
        }
    });
});

/* ==========================
   OPTIONAL: NAVBAR SHADOW
========================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.style.boxShadow =
            "0 10px 30px rgba(0, 0, 0, 0.25)";
    } else {
        navbar.style.boxShadow = "none";
    }
});

/* ==========================
   HERO BUTTON SMOOTH SCROLL
========================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        const targetId = this.getAttribute("href");

        if (targetId.length > 1) {

            const targetElement =
                document.querySelector(targetId);

            if (targetElement) {

                e.preventDefault();

                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: "smooth"
                });
            }
        }
    });
});