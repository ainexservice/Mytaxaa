const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});


const form = document.getElementById("leadForm");

form.addEventListener("submit", function(e) {
  
  e.preventDefault();
  
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  
  const whatsappMessage =
    `Hello My Taxaa,

Name: ${name}
Mobile: ${phone}
Service: ${service}
Requirement: ${message || "Not specified"}`;
  
  const url =
    "https://wa.me/916393803009?text=" +
    encodeURIComponent(whatsappMessage);
  
  window.open(url, "_blank");
  
});
