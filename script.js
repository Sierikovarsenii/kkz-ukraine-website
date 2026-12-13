// const themeToggle = document.getElementById("themeToggle");

// if (localStorage.getItem("theme") === "light") {
//     document.body.classList.add("light-theme");
//     themeToggle.textContent = "☀️";
// } else {
//     themeToggle.textContent = "🌙";
// }

// themeToggle.addEventListener("click", function(e) {
//     e.preventDefault();

//     document.body.classList.toggle("light-theme");

//     if (document.body.classList.contains("light-theme")) {
//         themeToggle.textContent = "☀️";
//         localStorage.setItem("theme", "light");
//     } else {
//         themeToggle.textContent = "🌙";
//         localStorage.setItem("theme", "dark");
//     }
// });



// document.addEventListener("DOMContentLoaded", function () {
//     const gallery = document.getElementById("photoGallery");
//     if (!gallery) return;

//     const multiImages = Array.from(gallery.querySelectorAll("img.multiphotos"));
//     let currentIndex = 0;
//     let isMultiMode = false;

//     const lightbox = document.createElement("div");
//     lightbox.classList.add("lightbox");

//     const closeButton = document.createElement("button");
//     closeButton.classList.add("lightbox-close");
//     closeButton.innerHTML = "&times;";
//     closeButton.setAttribute("aria-label", "Закрити перегляд");

//     const prevButton = document.createElement("button");
//     prevButton.classList.add("lightbox-prev");
//     prevButton.innerHTML = "&#10094;";
//     prevButton.setAttribute("aria-label", "Попереднє фото");

//     const nextButton = document.createElement("button");
//     nextButton.classList.add("lightbox-next");
//     nextButton.innerHTML = "&#10095;";
//     nextButton.setAttribute("aria-label", "Наступне фото");

//     const enlargedImage = document.createElement("img");
//     enlargedImage.alt = "";

//     lightbox.appendChild(closeButton);
//     lightbox.appendChild(prevButton);
//     lightbox.appendChild(enlargedImage);
//     lightbox.appendChild(nextButton);
//     document.body.appendChild(lightbox);

//     function showMultiImage(index) {
//         if (index < 0) {
//             currentIndex = multiImages.length - 1;
//         } else if (index >= multiImages.length) {
//             currentIndex = 0;
//         } else {
//             currentIndex = index;
//         }

//         enlargedImage.src = multiImages[currentIndex].src;
//         enlargedImage.alt = multiImages[currentIndex].alt;
//     }

//     gallery.addEventListener("click", function (event) {
//         if (event.target.tagName !== "IMG") return;

//         if (event.target.classList.contains("multiphotos")) {
//             isMultiMode = true;
//             prevButton.style.display = "block";
//             nextButton.style.display = "block";

//             const clickedIndex = multiImages.indexOf(event.target);
//             showMultiImage(clickedIndex);
//         } else {
//             isMultiMode = false;
//             prevButton.style.display = "none";
//             nextButton.style.display = "none";

//             enlargedImage.src = event.target.src;
//             enlargedImage.alt = event.target.alt;
//         }

//         lightbox.classList.add("active");
//         document.body.style.overflow = "hidden";
//     });

//     prevButton.addEventListener("click", function (event) {
//         event.stopPropagation();
//         showMultiImage(currentIndex - 1);
//     });

//     nextButton.addEventListener("click", function (event) {
//         event.stopPropagation();
//         showMultiImage(currentIndex + 1);
//     });

//     function closeLightbox() {
//         lightbox.classList.remove("active");
//         document.body.style.overflow = "";
//         enlargedImage.src = "";
//     }

//     closeButton.addEventListener("click", closeLightbox);

//     lightbox.addEventListener("click", function (event) {
//         if (event.target === lightbox) {
//             closeLightbox();
//         }
//     });

//     document.addEventListener("keydown", function (event) {
//         if (!lightbox.classList.contains("active")) return;

//         if (event.key === "Escape") {
//             closeLightbox();
//         } else if (isMultiMode && event.key === "ArrowLeft") {
//             showMultiImage(currentIndex - 1);
//         } else if (isMultiMode && event.key === "ArrowRight") {
//             showMultiImage(currentIndex + 1);
//         }
//     });
// });

// 1. Перемикач світлої та темної теми
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-theme");
        themeToggle.textContent = "☀️";
    } else {
        themeToggle.textContent = "🌙";
    }

    themeToggle.addEventListener("click", function (e) {
        e.preventDefault();
        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("light-theme")) {
            themeToggle.textContent = "☀️";
            localStorage.setItem("theme", "light");
        } else {
            themeToggle.textContent = "🌙";
            localStorage.setItem("theme", "dark");
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    // 2. Універсальний лайтбокс для всіх галерей на сторінці
    let currentMultiImages = [];
    let currentIndex = 0;
    let isMultiMode = false;

    const lightbox = document.createElement("div");
    lightbox.classList.add("lightbox");

    const closeButton = document.createElement("button");
    closeButton.classList.add("lightbox-close");
    closeButton.innerHTML = "&times;";
    closeButton.setAttribute("aria-label", "Закрити перегляд");

    const prevButton = document.createElement("button");
    prevButton.classList.add("lightbox-prev");
    prevButton.innerHTML = "❮";
    prevButton.setAttribute("aria-label", "Попереднє фото");

    const nextButton = document.createElement("button");
    nextButton.classList.add("lightbox-next");
    nextButton.innerHTML = "❯";
    nextButton.setAttribute("aria-label", "Наступне фото");

    const enlargedImage = document.createElement("img");
    enlargedImage.alt = "";

    lightbox.appendChild(closeButton);
    lightbox.appendChild(prevButton);
    lightbox.appendChild(enlargedImage);
    lightbox.appendChild(nextButton);
    document.body.appendChild(lightbox);

    function showMultiImage(index) {
        if (index < 0) {
            currentIndex = currentMultiImages.length - 1;
        } else if (index >= currentMultiImages.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }

        enlargedImage.src = currentMultiImages[currentIndex].src;
        enlargedImage.alt = currentMultiImages[currentIndex].alt;
    }

    document.addEventListener("click", function (event) {
        if (event.target.tagName !== "IMG") return;
        const parentGallery = event.target.closest(".gallery");
        if (!parentGallery) return;

        if (event.target.classList.contains("multiphotos")) {
            isMultiMode = true;
            prevButton.style.display = "block";
            nextButton.style.display = "block";

            currentMultiImages = Array.from(parentGallery.querySelectorAll("img.multiphotos"));
            const clickedIndex = currentMultiImages.indexOf(event.target);
            showMultiImage(clickedIndex);
        } else {
            isMultiMode = false;
            prevButton.style.display = "none";
            nextButton.style.display = "none";

            enlargedImage.src = event.target.src;
            enlargedImage.alt = event.target.alt;
        }

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });

    prevButton.addEventListener("click", function (event) {
        event.stopPropagation();
        showMultiImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", function (event) {
        event.stopPropagation();
        showMultiImage(currentIndex + 1);
    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        enlargedImage.src = "";
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeLightbox();
        } else if (isMultiMode && event.key === "ArrowLeft") {
            showMultiImage(currentIndex - 1);
        } else if (isMultiMode && event.key === "ArrowRight") {
            showMultiImage(currentIndex + 1);
        }
    });

    const prevYearBtn = document.getElementById("prevYearBtn");
    const nextYearBtn = document.getElementById("nextYearBtn");
    const currentYearLabel = document.getElementById("currentYearLabel");

    if (prevYearBtn && nextYearBtn && currentYearLabel) {
        const sections = Array.from(document.querySelectorAll(".hero[data-year]"));
        const years = [...new Set(sections.map(s => s.getAttribute("data-year")))].sort((a, b) => b - a);
        let currentYearIndex = 0;

        function updateYearView() {
            const activeYear = years[currentYearIndex];
            currentYearLabel.textContent = activeYear;

            sections.forEach(sec => {
                sec.style.display = (sec.getAttribute("data-year") === activeYear) ? "flex" : "none";
            });

            if (currentYearIndex > 0) {
                prevYearBtn.disabled = false;
                prevYearBtn.textContent = `❮ ${years[currentYearIndex - 1]}`;
            } else {
                prevYearBtn.disabled = true;
                prevYearBtn.textContent = "❮";
            }

            if (currentYearIndex < years.length - 1) {
                nextYearBtn.disabled = false;
                nextYearBtn.textContent = `${years[currentYearIndex + 1]} ❯`;
            } else {
                nextYearBtn.disabled = true;
                nextYearBtn.textContent = "❯";
            }
        }

        prevYearBtn.addEventListener("click", () => {
            if (currentYearIndex > 0) {
                currentYearIndex--;
                updateYearView();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });

        nextYearBtn.addEventListener("click", () => {
            if (currentYearIndex < years.length - 1) {
                currentYearIndex++;
                updateYearView();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });

        if (years.length > 0) {
            updateYearView();
        }
    }
});
