document.querySelectorAll(".nav__toggle").forEach((toggle) => {
	const menu = document.getElementById(toggle.getAttribute("aria-controls"));
	if (!menu) return;

	toggle.addEventListener("click", () => {
		const isOpen = toggle.getAttribute("aria-expanded") === "true";
		toggle.setAttribute("aria-expanded", String(!isOpen));
		menu.classList.toggle("is-open", !isOpen);
	});

	menu.querySelectorAll(".nav__menu-link").forEach((link) => {
		link.addEventListener("click", () => {
			toggle.setAttribute("aria-expanded", "false");
			menu.classList.remove("is-open");
		});
	});
});
