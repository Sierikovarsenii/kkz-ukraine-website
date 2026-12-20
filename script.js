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

        // Якщо це згорнута картка події — не відкриваємо лайтбокс, щоб відкрилася сама картка
        const compactSection = event.target.closest(".hero.compact-card");
        if (compactSection) return;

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

    // 3. Пагінація по роках та відкриття конкретної події
    const prevYearBtn = document.getElementById("prevYearBtn");
    const nextYearBtn = document.getElementById("nextYearBtn");
    const currentYearLabel = document.getElementById("currentYearLabel");
    const paginationControls = document.querySelector(".pagination-controls");

    if (prevYearBtn && nextYearBtn && currentYearLabel) {
        const sections = Array.from(document.querySelectorAll(".hero[data-year]"));
        const years = [...new Set(sections.map(s => s.getAttribute("data-year")))].sort((a, b) => b - a);
        let currentYearIndex = 0;
        let openedSection = null;

        // Створюємо кнопку «Назад до списку»
        const backBtnContainer = document.createElement("div");
        backBtnContainer.style.textAlign = "center";
        backBtnContainer.style.display = "none";

        const backBtn = document.createElement("button");
        backBtn.className = "back-to-events-btn";
        backBtn.textContent = "❮ Назад до списку заходів";
        backBtnContainer.appendChild(backBtn);

        const menuboard = document.querySelector(".Menuboard");
        if (menuboard) {
            menuboard.insertAdjacentElement("afterend", backBtnContainer);
        }

        function updateYearView() {
            openedSection = null;
            backBtnContainer.style.display = "none";
            if (paginationControls) paginationControls.style.display = "flex";

            const activeYear = years[currentYearIndex];
            currentYearLabel.textContent = activeYear;

            sections.forEach(sec => {
                if (sec.getAttribute("data-year") === activeYear) {
                    sec.style.display = "flex";
                    sec.classList.add("compact-card");
                } else {
                    sec.style.display = "none";
                }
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

        // Відкриття конкретної події при кліку на картку
        sections.forEach(sec => {
            sec.addEventListener("click", function (e) {
                if (openedSection === sec) return;
                if (e.target.tagName === "A") return;

                openedSection = sec;
                sections.forEach(s => {
                    s.style.display = (s === sec) ? "flex" : "none";
                });
                sec.classList.remove("compact-card");

                if (paginationControls) paginationControls.style.display = "none";
                backBtnContainer.style.display = "block";
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        });

        backBtn.addEventListener("click", function () {
            updateYearView();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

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
