
document.getElementById("year").textContent = new Date().getFullYear();


const faders = document.querySelectorAll(".fade");

function reveal() {
    faders.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.classList.add("visible");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal();


const toggle = document.getElementById("mode-toggle");
const body = document.body;

toggle.addEventListener("change", () => {
    if (toggle.checked) {
        body.classList.remove("dark");
        body.classList.add("light");
    } else {
        body.classList.remove("light");
        body.classList.add("dark");
    }
});
