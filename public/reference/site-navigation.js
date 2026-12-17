(() => {
  const nav = document.querySelector("header .nav nav");
  if (!nav) return;

  const groups = [
    ["Treatments", "/treatments", [["All Treatments", "/treatments"], ["Cataract Surgery", "/treatments/cataract-surgery"], ["LASIK & SMILE", "/treatments/lasik-smile"], ["Retina", "/treatments/retina"], ["Glaucoma", "/treatments/glaucoma"]]],
    ["Patient Services", "/suman-pharma", [["Suman Pharma", "/suman-pharma"], ["Suman Opticals", "/suman-opticals"], ["Laboratory", "/laboratory"], ["Insurance & Cashless", "/insurance-cashless"], ["International Patients", "/international-patients"], ["Send a Query", "/queries"]]],
    ["About", "/about", [["About Nethradhama", "/about"], ["Education & Training", "/education"], ["Our Equipment", "/equipment"], ["News & Media", "/news-media"], ["Careers", "/careers"], ["Annual Reports", "/annual-report"], ["CME Events", "/cme-events"], ["Eye Donation", "/eye-donation"], ["Contact Us", "/contact-us"]]],
  ];
  const groupMarkup = ([label, href, links]) => `<div class="site-menu"><a href="${href}">${label}</a><button type="button" aria-expanded="false" aria-label="Open ${label} menu">⌄</button><div class="site-submenu">${links.map(([text, url]) => `<a href="${url}">${text}</a>`).join("")}</div></div>`;
  nav.innerHTML = `${groupMarkup(groups[0])}<a href="/doctors">Doctors</a><a href="/locations">Locations</a>${groupMarkup(groups[1])}<a href="/blog">Blog</a>${groupMarkup(groups[2])}`;

  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "site-mobile-toggle";
  toggle.setAttribute("aria-label", "Open navigation menu");
  toggle.setAttribute("aria-expanded", "false");
  toggle.innerHTML = "<span></span><span></span><span></span>";
  nav.before(toggle);

  const closeSubmenus = () => nav.querySelectorAll(".site-menu.open").forEach((menu) => {
    menu.classList.remove("open");
    menu.querySelector("button")?.setAttribute("aria-expanded", "false");
  });
  nav.querySelectorAll(".site-menu > button").forEach((button) => button.addEventListener("click", (event) => {
    event.stopPropagation();
    const menu = button.parentElement;
    const open = !menu.classList.contains("open");
    closeSubmenus();
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  }));
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("mobile-open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && event.target !== toggle) closeSubmenus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeSubmenus();
    nav.classList.remove("mobile-open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
})();
