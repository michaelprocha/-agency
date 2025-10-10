const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
	if (nav.classList.contains("hidden")) {
		nav.classList.remove("hidden");
		nav.classList.add("menu");
		return;
	}
	nav.classList.add("hidden");
	nav.classList.remove("menu");
});
