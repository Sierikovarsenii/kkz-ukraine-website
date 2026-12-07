const themeToggle = document.getElementById("themeToggle");
  
  themeToggle.addEventListener("click", function(e) {
      e.preventDefault();
  
      document.body.classList.toggle("light-theme");
  
      if (document.body.classList.contains("light-theme")) {
          themeToggle.textContent = "☀️";
      } else {
          themeToggle.textContent = "🌙";
      }
  });


// =================================
// ПЕРЕГЛЯД ФОТОГРАФІЙ (LIGHTBOX)
// =================================

document.addEventListener("DOMContentLoaded", function () {

    const gallery = document.getElementById("photoGallery");

    if (!gallery) return;

    // Створюємо вікно перегляду
    const lightbox = document.createElement("div");
    lightbox.classList.add("lightbox");

    // Кнопка закриття
    const closeButton = document.createElement("button");
    closeButton.classList.add("lightbox-close");
    closeButton.innerHTML = "&times;";
    closeButton.setAttribute("aria-label", "Закрити перегляд");

    // Збільшена фотографія
    const enlargedImage = document.createElement("img");
    enlargedImage.alt = "";

    lightbox.appendChild(closeButton);
    lightbox.appendChild(enlargedImage);

    document.body.appendChild(lightbox);

    // Відкриття фотографії
    gallery.addEventListener("click", function (event) {

        if (event.target.tagName !== "IMG") return;

        enlargedImage.src = event.target.src;
        enlargedImage.alt = event.target.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });

    // Закриття фотографії
    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        enlargedImage.src = "";
    }

    // Кнопка закриття
    closeButton.addEventListener("click", closeLightbox);

    // Натискання на затемнений фон
    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    // Закриття клавішею Esc
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && lightbox.classList.contains("active")) {
            closeLightbox();
        }
    });

});
