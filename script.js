let websiteName = "ElectroTech";
let technology = "Embedded Systems";
let projectCount = 3;

console.log("Website:", websiteName);
console.log("Technology:", technology);
console.log("Projects:", projectCount);
function changeMessage() {

    document.getElementById("message").innerHTML =
    "Explore Embedded Systems, IoT and VLSI!";

}


function showDetails(id) {

    let info = document.getElementById(id);

    info.classList.toggle("show");

}

function toggleMenu() {
    const nav = document.getElementById("navMenu");
    nav.classList.toggle("active");
}

function closeMenu() {
    const nav = document.getElementById("navMenu");
    nav.classList.remove("active");
}

document.addEventListener("click", function(event) {
    const nav = document.getElementById("navMenu");
    const menuBtn = document.getElementById("menuBtn");

    if (
        nav.classList.contains("active") &&
        !nav.contains(event.target) &&
        !menuBtn.contains(event.target)
    ) {
        nav.classList.remove("active");
    }
});

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("userName").value;
    const email = document.getElementById("userEmail").value;
    const message = document.getElementById("userMessage").value;

    if (name && email && message) {

        alert("Thank you, " + name +
        "! Your message has been received.");

        this.reset();

    }

});

