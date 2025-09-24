 document.querySelectorAll(".filtro-header").forEach(header => {
    header.addEventListener("click", () => {
    const content = header.nextElementSibling;
    const arrow = header.querySelector(".arrow");

    // Alternar visibilidad
    content.style.display = content.style.display === "block" ? "none" : "block";

    // Rotar flecha
    arrow.classList.toggle("rotate");
  });
});