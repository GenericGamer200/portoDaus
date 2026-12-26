//improt
import { gsap } from "gsap";
import paladinModel from "./assets/paladinWaving.glb?url";

//cari logo di assets
const techStack = [
  { name: "HTML5", icon: "html.svg" },
  { name: "CSS3", icon: "css.svg" },
  { name: "Tailwind", icon: "tailwind.svg" },
  { name: "JavaScript", icon: "js.svg" },
  { name: "Java", icon: "java.svg" },
  { name: "mySQL", icon: "mysql.svg" },
  { name: "MariaDB", icon: "mariadb.svg" },
  { name: "Git", icon: "git.svg", extraClass: "invert" },
  { name: "GitHub", icon: "github.svg", extraClass: "invert" },
  { name: "Vite.js", icon: "vitejs.svg" },
  { name: "Python", icon: "python.svg" },
  { name: "Lua", icon: "lua.svg" },
];

const techGrid = document.getElementById("tech-grid");

// looping buat naro logo di seksi tech stack, {tech.extraClass || ""} biar ga error kalo gaada extraClass
techStack.forEach((tech) => {
  const imgUrl = new URL(`./assets/${tech.icon}`, import.meta.url).href; // buat dapetin path gambar yang bener, karena nanti bakal di deploy di github pages jadi pathnya beda, pake URL constructor biar otomatis sesuaikan pathnya sesuai lokasi file js ini berada

  const card = `
    <div class="group p-8 border border-border rounded-2xl bg-bg/40 hover:border-accent transition-all duration-300 flex flex-col items-center justify-center gap-4">
      <img src="${imgUrl}" 
           alt="${tech.name}" 
           class="w-12 h-12 md:grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all ${tech.extraClass || ""}"> 
      <span class="text-xs font-bold text-text/40 group-hover:text-text tracking-widest uppercase">
        ${tech.name}
      </span>
    </div>
  `;
  techGrid.innerHTML += card;
});

//tunggu sampe DOM loaded baru set src model viewer, biar ga error karena model viewernya belum ada pas script ini jalan
document.addEventListener("DOMContentLoaded", () => {
  const mv = document.querySelector("model-viewer");
  if (mv) {
    mv.src = paladinModel;
  }
});

//logika tahun dinamis di footer
document.getElementById("year").textContent = new Date().getFullYear();

//logika hamburger menu
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const line1 = document.getElementById("line1");
const line2 = document.getElementById("line2");
const line3 = document.getElementById("line3");
const mobileLinks = document.querySelectorAll(".mobile-link");

function toggleMenu() {
  // Slide menu in/out
  mobileMenu.classList.toggle("translate-x-full");
  mobileMenu.classList.toggle("translate-x-0");

  // animasi hamburger menu
  line1.classList.toggle("rotate-45");
  line1.classList.toggle("translate-y-2");

  line2.classList.toggle("opacity-0");

  line3.classList.toggle("-rotate-45");
  line3.classList.toggle("-translate-y-2");
}

menuBtn.addEventListener("click", toggleMenu);

// tutup menu pas link di klik
mobileLinks.forEach((link) => {
  link.addEventListener("click", toggleMenu);
});

// logika preloader

document.body.classList.add("overflow-hidden"); // biar ga bisa scroll pas preloader

gsap.set(["#bracket-left", "#bracket-right", "#loader-text", "#progress-fill"], { opacity: 0 });

gsap
  .timeline({
    onComplete: () =>
      gsap.to("#preloader", {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          document.body.classList.remove("overflow-hidden"); // biar bisa scroll lagi setelah preloader hilang
          gsap.set("#preloader", { pointerEvents: "none" });
          initScrollReveal();
        },
      }),
  })
  //logika animasi preloader
  .to("#bracket-left", { x: -50, opacity: 1, duration: 1.3, ease: "power2.inOut" }, 0.4)
  .to("#bracket-right", { x: 50, opacity: 1, duration: 1.3, ease: "power2.inOut" }, "<")
  .to("#progress-fill", { width: "100%", opacity: 1, duration: 1.3, ease: "power2.inOut" }, "<")
  .to("#loader-text", { opacity: 1, duration: 0.7, ease: "power3.out" }, 1.8)
  .to("#loader-text", { scale: 1, duration: 0.55, ease: "elastic.out(1.05,0.5)" }, "-=0.35")
  .to({}, { duration: 0.3 });

// logika scroll reveal, pake IntersectionObserver API buat deteksi elemen yang masuk viewport, terus kasih animasi fade in sesuai arah masuknya

function initScrollReveal() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        let anim = "animate-fade-in-up"; // default animasi kalo masuk dari bawah

        if (el.classList.contains("-translate-x-[30px]")) anim = "animate-fade-in-left";
        if (el.classList.contains("translate-x-[30px]")) anim = "animate-fade-in-right";

        el.classList.remove("opacity-0", "translate-y-[30px]", "-translate-x-[30px]", "translate-x-[30px]");
        el.classList.add(anim);
        obs.unobserve(el);
      });
    },
    { threshold: 0.15 }, // trigger animasi saat 15% elemen terlihat di viewport
  );

  document.querySelectorAll(".will-reveal").forEach((el) => obs.observe(el)); // observe semua elemen dengan class will-reveal
}

//logika popup window buat project kalo link kosong
import { projects } from "./projects.js";

const projectsGrid = document.getElementById("projects-grid");
const modal = document.getElementById("unpublished-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

function openModal() {
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeModal() {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

if (projectsGrid) {
  projects.forEach((project) => {
    const hasLink = project.link && project.link.trim() !== "";

    const card = document.createElement("article");
    card.className =
      "group bg-border/10 border border-border rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-accent/60 hover:-translate-y-1";

    card.innerHTML = `
      <div>
        <div class="w-full h-48 overflow-hidden border-b border-border bg-bg">
          <img
            src="${project.img}"
            alt="${project.title}"
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div class="p-6">
          <h3 class="text-text font-black text-xl tracking-tight mb-2">
            ${project.title}
          </h3>
          <p class="text-text/70 text-sm leading-relaxed">
            ${project.summary}
          </p>
        </div>
      </div>
      <div class="px-6 pb-6 pt-2">
        <a
          href="${hasLink ? project.link : "#"}"
          ${hasLink ? 'target="_blank" rel="noopener noreferrer"' : ""}
          class="project-link inline-flex items-center justify-center w-full border border-border text-text px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-text hover:text-bg transition-all"
        >
          Lihat Project
        </a>
      </div>
    `;

    // Show popup if link is empty
    const linkBtn = card.querySelector(".project-link");
    linkBtn.addEventListener("click", (e) => {
      if (!hasLink) {
        e.preventDefault();
        openModal();
      }
    });

    projectsGrid.appendChild(card);
  });
}

// Close modal handlers
if (modal && closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);

  // Close when clicking the backdrop
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  // Close with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}
