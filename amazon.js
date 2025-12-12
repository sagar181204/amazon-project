document.addEventListener("DOMContentLoaded", () => {

    // Search highlight
    const searchInput = document.querySelector(".srch-input");
    const searchBox = document.querySelector(".nav-srch");

    searchInput.addEventListener("focus", () => {
        searchBox.style.border = "2px solid orange";
    });
    searchInput.addEventListener("blur", () => {
        searchBox.style.border = "none";
    });

    // Back to top
    document.querySelector(".foot-panel1").addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Cart counter
    let cartCount = 0;
    const cartDisplay = document.querySelector(".nav-cart");

    document.querySelectorAll(".shop-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            cartCount++;
            cartDisplay.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Cart (${cartCount})`;
        });
    });

    // Mobile menu toggle
    document.querySelector(".panel-all").addEventListener("click", () => {
        document.querySelector(".panel-option").classList.toggle("active");
    });

    // Hero redirect
    document.querySelector(".hero-msg a").addEventListener("click", () => {
        window.location.href = "https://www.amazon.in";
    });

    // Hover animation
    document.querySelectorAll(".box").forEach(box => {
        box.addEventListener("mouseover", () => {
            box.style.transform = "scale(1.03)";
            box.style.boxShadow = "0px 0px 12px rgba(0,0,0,0.4)";
        });
        box.addEventListener("mouseout", () => {
            box.style.transform = "scale(1)";
            box.style.boxShadow = "none";
        });
    });

});
