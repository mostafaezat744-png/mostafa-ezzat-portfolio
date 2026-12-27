const nav = document.querySelector(".nav");
const navWrap = document.querySelector(".nav-wrap");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelectorAll(".nav-links a");
const projects = document.querySelector(".projects");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  navWrap.classList.toggle("scrolled", window.scrollY > 20);

  const sections = [...document.querySelectorAll("main section[id]")];
  const current = sections
    .filter((section) => section.getBoundingClientRect().top <= 180)
    .pop();

  if (current) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
    });
  }
});

const standaloneProjects = [
  ["Matt black1.png", "منتجات", "product", "تصميم منتج Matt black"],
  ["Matt black2.png", "منتجات", "product", "تصميم منتج Matt black"],
  ["Air Conditioner Switch.png", "منتجات", "product", "مفتاح تكييف"],
  ["Curtain switch.png", "منتجات", "product", "مفتاح ستائر"],
  ["Doorbell Chime.png", "منتجات", "product", "جرس باب"],
  ["Emergency Light.png", "منتجات", "product", "إنارة طوارئ"],
  ["Emergency Light 2.png", "منتجات", "product", "إنارة طوارئ"],
  ["Fan Dimmer.png", "منتجات", "product", "مفتاح مروحة"],
  ["Fan Dimmer 2.png", "منتجات", "product", "مفتاح مروحة"],
  ["cover1.png", "حملات", "campaign", "غلاف حملة البروشكات"],
  ["cover2.png", "حملات", "campaign", "غلاف حملة توعوية"],
  ["coverr.png", "حملات", "campaign", "غلاف حملة تسويقية"],
  ["cover223.png", "حملات", "campaign", "غلاف فعالية"],
  ["cover lista metal.png", "حملات", "campaign", "غلاف قائمة منتجات"],
  ["marketing 2.png", "سوشيال ميديا", "social", "خطة تسويقية"],
  ["Eid Al-Adha MATS.png", "سوشيال ميديا", "social", "تهنئة عيد الأضحى"],
  ["Labour Day MATS.png", "سوشيال ميديا", "social", "تهنئة عيد العمال"],
  ["Islamic New Year.png", "سوشيال ميديا", "social", "تهنئة رأس السنة الهجرية"]
];

const pdfProjects = Array.from({ length: 34 }, (_, index) => {
  if (index < 22) {
    const page = index + 1;
    const category = page >= 6 && page <= 8 ? ["هوية وشعارات", "branding"]
      : page >= 9 && page <= 12 ? ["منتجات وتعبئة", "product"]
      : page >= 13 && page <= 20 ? ["سوشيال ميديا", "social"]
      : ["بورتفوليو", "campaign"];
    return [`01-${String(page).padStart(2, "0")}.jpg`, category[0], category[1],
      `مشروع من البورتفوليو القديم — صفحة ${page}`];
  }
  const page = index - 21;
  const category = page <= 8 ? ["مجلات وكتب", "campaign"] : ["عروض تقديمية", "campaign"];
  return [`02-${String(page).padStart(2, "0")}.jpg`, category[0], category[1],
    `مشروع من البورتفوليو القديم — صفحة ${page}`];
});

const uniqueDesignProjects = [
  ...pdfProjects,
  ...standaloneProjects.map(([file, category, filter, title]) =>
    [file, category, filter, title])
];

projects.innerHTML = uniqueDesignProjects.map(([file, category, filter, title]) => `
  <article class="project-card" data-category="${filter}">
    <div class="project-preview">
      <img src="${file.startsWith("01-") || file.startsWith("02-")
        ? `assets/extracted/projects/${file}`
        : `assets/designs/${encodeURIComponent(file)}`}" alt="${title}" loading="lazy">
    </div>
    <div class="project-info">
      <p>${category}</p>
      <h3>${title}</h3>
    </div>
  </article>
`).join("");

const modal = document.querySelector("#projectModal");
const modalImage = modal.querySelector("img");

projects.addEventListener("click", (event) => {
  const card = event.target.closest(".project-card");
  if (!card) return;
  const image = card.querySelector("img");
  modalImage.src = image.src;
  modalImage.alt = image.alt;
  document.querySelector("#modalCategory").textContent = card.querySelector(".project-info p").textContent;
  document.querySelector("#modalTitle").textContent = card.querySelector(".project-info h3").textContent;
  modal.showModal();
});

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach((card) => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
