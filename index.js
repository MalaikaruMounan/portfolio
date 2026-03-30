
//    1. TYPING ANIMATION

const text = "Malaikaru Mounan";
let i = 0;

function type() {
    const typingEl = document.getElementById("typing");

    if (!typingEl) return; 

    if (i < text.length) {
        typingEl.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 50);
    }
}
type();


//    2. ABOUT SCROLL ANIMATION
const about = document.querySelector(".about");

if (about) {
    window.addEventListener("scroll", () => {
        const top = about.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if (top < screen - 200) {
            about.classList.add("show");
        }
    });
}



//    3. FORM VALIDATION (CLEAN)

const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();
        let error = document.getElementById("error");

        if (!name || !email || !password || !subject || !message) {
            error.innerText = "⚠️ Fill all fields!";
            error.style.color = "red";
            return;
        }

        if (password.length < 6) {
            error.innerText = "⚠️ Password must be at least 6 characters!";
            error.style.color = "red";
            return;
        }

        if (!email.includes("@")) {
            error.innerText = "⚠️ Enter valid email!";
            error.style.color = "red";
            return;
        }

        error.innerText = "✅ Message Sent Successfully!";
        error.style.color = "lightgreen";

        form.reset();
    });
}