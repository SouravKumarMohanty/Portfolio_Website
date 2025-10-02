function showMenu() {
  hideAll();
  document.getElementById("menu").classList.add("active");
  document.getElementById("menu").classList.remove("hidden");
}

function openSection(id) {
  hideAll();
  document.getElementById(id).classList.add("active");
  document.getElementById(id).classList.remove("hidden");
}

function goHome() {
  hideAll();
  document.getElementById("hero").classList.add("active");
}

function hideAll() {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
    sec.classList.add("hidden");
  });
}
