// Drawer móvil
const menuBtn = document.getElementById("menuBtn");
const drawer = document.getElementById("drawer");
const closeDrawer = document.getElementById("closeDrawer");

function toggleDrawer(open) {
  drawer.classList.toggle("open", open);
  drawer.setAttribute("aria-hidden", open ? "false" : "true");
}

if (menuBtn && drawer && closeDrawer) {
  menuBtn.addEventListener("click", () => toggleDrawer(true));
  closeDrawer.addEventListener("click", () => toggleDrawer(false));
  [...drawer.querySelectorAll("a")].forEach(a =>
    a.addEventListener("click", () => toggleDrawer(false))
  );
}

// Copiar correo
const copyMail = document.getElementById("copyMail");
if (copyMail) {
  copyMail.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("fabrizzio.andrews@gmail.com");
      alert("Correo copiado ✅");
    } catch {
      alert("No se pudo copiar.");
    }
  });
}

// Envío demo del formulario
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    alert(`¡Gracias ${data.nombre || ""}! Me pondré en contacto pronto.`);
    e.currentTarget.reset();
  });
}

// Año dinámico
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Aparición por scroll (IntersectionObserver)
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Toggle de tonalidad con persistencia
const toneToggle = document.getElementById("toneToggle");
const savedTone = localStorage.getItem("tone") || "base";
if (savedTone === "alt") {
  document.body.setAttribute("data-tone", "alt");
  if (toneToggle) toneToggle.checked = true;
}

if (toneToggle) {
  toneToggle.addEventListener("change", (e) => {
    const alt = e.currentTarget.checked;
    document.body.setAttribute("data-tone", alt ? "alt" : "base");
    localStorage.setItem("tone", alt ? "alt" : "base");
  });
}


// --- Vista previa en iframe para la sección Prácticas ---
const labFrame = document.getElementById("labFrame");
const closePreview = document.getElementById("closePreview");

document.querySelectorAll(".demo-inframe").forEach(btn => {
  btn.addEventListener("click", () => {
    if (labFrame) {
      labFrame.src = btn.dataset.demo;
      // mostrar tarjeta si estaba oculta por CSS inline opcional
      labFrame.closest(".lab-preview").style.display = "block";
      labFrame.focus();
    }
  });
});

if (closePreview && labFrame) {
  closePreview.addEventListener("click", () => {
    labFrame.src = "about:blank";
    labFrame.closest(".lab-preview").style.display = "none";
  });
}
