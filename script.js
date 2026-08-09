// Tacosito Website - Complete Script
console.log("Bienvenue chez Dream Tacos");

// Menu Card Animations
const menuCards = document.querySelectorAll(".projects-card");

menuCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "scale(1.05)";
        card.style.transition = "0.3s";
        card.style.boxShadow = "0 15px 35px rgba(0,0,0,.3)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "scale(1)";
        card.style.boxShadow = "none";
    });
});

// Variables Cart
let totalPrice = 0;
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Clean Cart structure
cart.forEach(item => {
    if (!item.quantity) item.quantity = 1;
    if (!item.size) item.size = "";
    if (!item.sauce) item.sauce = "";
    if (!item.category) item.category = "Produit";
});
localStorage.setItem("cart", JSON.stringify(cart));

// Bouton Commander (Haut de page)
const button = document.querySelector(".main-btn");
if (button) {
    button.addEventListener("click", async () => {
        if (window.location.pathname.includes("tacos.html")) {
            const popup = document.getElementById("sauce-popup");
            if (popup) popup.style.display = "flex";

            await new Promise((resolve) => {
                const douceBtn = document.getElementById("douce-btn");
                const piquanteBtn = document.getElementById("piquante-btn");

                if (douceBtn) douceBtn.onclick = () => { popup.style.display = "none"; resolve(); };
                if (piquanteBtn) piquanteBtn.onclick = () => { popup.style.display = "none"; resolve(); };
            });
        }
    });
}

function calculateTotale() {
    totalPrice = cart.reduce((sum, item) => {
        const itemPrice = parseFloat(item.price) || 0;
        const itemQty = Number(item.quantity) || 0;
        return sum + (itemQty * itemPrice);
    }, 0);
}

function showCart() {
    const cartContainer = document.getElementById("cart");
    const cartTotal = document.getElementById("cart-total");
    const emptyCart = document.getElementById("empty-cart");

    calculateTotale();
    
    if (cartTotal) {
        cartTotal.textContent = totalPrice + " DH";
        cartTotal.style.display = "block";
    }

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = "block";
    } else {
        if (emptyCart) emptyCart.style.display = "none";

        cart.forEach((item, index) => {
            const hasSauce = item.sauce && item.sauce.trim() !== "";

            cartContainer.innerHTML += `
            <div class="cart-item" style="padding: 15px; text-align: center; color: #000;">
                <div style="font-size: 16px; font-weight: bold; margin-bottom: 8px; width: 100%;">${item.product}</div>
                
                ${hasSauce ? `<div style="font-size: 14px; margin-bottom: 8px; width: 100%;">${item.sauce}</div>` : ''}
                
                <div style="font-size: 14px; margin-bottom: 6px; width: 100%;">Prix : ${item.price} DH</div>
                
                <div style="font-size: 14px; margin-bottom: 15px; width: 100%;">Quantité : ${item.quantity}</div>

                <div class="cart-btn-box" style="display: flex; justify-content: center; align-items: center; gap: 15px; margin: 15px 0;">
                    <button class="minus" style="background-color: #007bff; color: white; padding: 6px 18px; border-radius: 6px; border: none; cursor: pointer;" onclick="decreaseQuantity(${index})">-</button>
                    <button class="plus" style="background-color: #007bff; color: white; padding: 6px 18px; border-radius: 6px; border: none; cursor: pointer;" onclick="increaseQuantity(${index})">+</button>
                </div>

                <button class="delete-btn" onclick="removeFromCart(${index})" style="width: 100%; margin-top: 10px;">Supprimer</button>
            </div>`;
        });
    }
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
    updateCartCount();
    showNotification("Produit supprimé", "error");
}

function increaseQuantity(index) {
    cart[index].quantity++;
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
    updateCartCount();
}

function decreaseQuantity(index) {
    if (cart[index].quantity > 1) {
        cart[index].quantity--;
    } else {
        cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
    updateCartCount();
}

function clearCart() {
    cart = [];
    totalPrice = 0;
    localStorage.removeItem("cart");
    showCart();
    updateCartCount();
    showNotification("Panier vidé", "error");
}

const clearCartBtn = document.getElementById("clear-cart");
if (clearCartBtn) {
    clearCartBtn.addEventListener("click", clearCart);
}

function getCartCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    if (cartCount) {
        cartCount.textContent = getCartCount();
    }
}

function orderNow() {
    const customerName = document.getElementById("customer-name")?.value || "";
    const customerPhone = document.getElementById("customer-phone")?.value.trim() || "";

    const now = new Date();
    const date = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()} ${now.getHours()}:${now.getMinutes()}`;

    let message = `Bonjour Dream Tacos,\n\nNom : ${customerName}\nTéléphone : ${customerPhone}\nCommande :\n`;

    cart.forEach(item => {
        message += `• [${item.category || 'Menu'}] ${item.product} (${item.quantity}x)`;
        if (item.sauce) message += ` | ${item.sauce}`;
        message += "\n";
    });

    message += `\n📅 Date : ${date}`;
    message += `\n💰 Total : ${totalPrice} DH`;

    const whatsappPhone = "212615138064";
    const whatsappURL = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}

const orderBtn = document.getElementById("order-btn");
if (orderBtn) {
    orderBtn.addEventListener("click", () => {
        const customerPopup = document.getElementById("customer-popup");
        if (customerPopup) {
            customerPopup.style.display = "flex";
        } else {
            orderNow();
        }
    });
}

const closeOrderPopup = document.getElementById("close-order-popup");
if (closeOrderPopup) {
    closeOrderPopup.onclick = () => {
        const customerPopup = document.getElementById("customer-popup");
        if (customerPopup) customerPopup.style.display = "none";
    };
}

const confirmOrder = document.getElementById("confirm-order");
if (confirmOrder) {
    confirmOrder.onclick = () => {
        const customerNameInput = document.getElementById("customer-name");
        const customerPhoneInput = document.getElementById("customer-phone");
        const customerName = customerNameInput ? customerNameInput.value.trim() : "";
        const customerPhone = customerPhoneInput ? customerPhoneInput.value.trim() : "";

        if (!customerName) {
            showNotification("Veuillez entrer votre nom", "error");
            return; 
        }

        if (customerPhone.length !== 10 || isNaN(customerPhone)) {
            showNotification("Numéro inconnu", "error");
            return; 
        }

        const customerPopup = document.getElementById("customer-popup");
        if (customerPopup) customerPopup.style.display = "none";
        orderNow();
    };
}

// Ajout des Produits au Panier
const addButtons = document.querySelectorAll(".add-cart");
addButtons.forEach((button) => {
    button.addEventListener("click", async () => {
        const product = button.dataset.name;
        const actions = button.parentElement;
        
        const quantityElem = actions.querySelector(".quantity");
        const quantity = quantityElem ? Number(quantityElem.textContent) : 0;

        if (quantity <= 0) {
            showNotification("Veuillez choisir votre quantité !", "error");
            return;
        }

        let category = button.dataset.category || document.title.split("-")[0].trim();
        let price = Number(button.dataset.price);
        let size = "";
        let sauce = "";

        if (window.location.pathname.includes("tacos.html")) {
            const popup = document.getElementById("sauce-popup");
            const douceBtn = document.getElementById("douce-btn");
            const piquanteBtn = document.getElementById("piquante-btn");

            if (popup) popup.style.display = "flex";

            await new Promise((resolve) => {
                if (douceBtn) douceBtn.onclick = () => { if (popup) popup.style.display = "none"; sauce = "Sauce douce"; resolve(); };
                if (piquanteBtn) piquanteBtn.onclick = () => { if (popup) popup.style.display = "none"; sauce = "Sauce piquante"; resolve(); };
            });
        }

        const existingItem = cart.find(item =>
            item.product === product && item.size === size && item.sauce === sauce
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ category, product, size, sauce, price, quantity });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        showCart();
        updateCartCount();
        
        showNotification(product + " ajouté au panier", "success");
    });
});

const plusButtons = document.querySelectorAll(".plus");
const minusButtons = document.querySelectorAll(".minus");

plusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const quantity = btn.parentElement.querySelector(".quantity");
        if (quantity) quantity.textContent = Number(quantity.textContent) + 1;
    });
});

minusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        const quantity = btn.parentElement.querySelector(".quantity");
        if (quantity && Number(quantity.textContent) > 0) {
            quantity.textContent = Number(quantity.textContent) - 1;
        }
    });
});

const closePopup = document.getElementById("close-popup");
if (closePopup) {
    closePopup.onclick = () => {
        const saucePopup = document.getElementById("sauce-popup");
        if (saucePopup) saucePopup.style.display = "none";
    };
}

// Search Functionality
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
if (searchInput && searchResults) {
    const pages = [
        { name: "tacos", url: "tacos.html" },
        { name: "burger", url: "burger.html" },
        { name: "pizza", url: "pizza.html" },
        { name: "sandwich", url: "Sandwich.html" },
        { name: "crip", url: "crip.html" },
        { name: "plats", url: "plats.html" },
        { name: "boissons", url: "boissons.html" },
        { name: "wrap", url: "wrap.html" },
        { name: "salade", url: "salade.html" },
        { name: "pakito", url: "pakito.html" },
        { name: "jus", url: "jus.html" },
        { name: "tacos bowl", url: "tacosbowl.html" },
        { name: "simplement", url: "simplement.html" },
        { name: "mini pain cakes", url: "minipaincake.html" },
        { name: "plat", url: "plat.html" }
    ];

    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase().trim();
        searchResults.innerHTML = "";

        if (value === "") {
            searchResults.style.display = "none";
            return;
        }

        const result = pages.filter(item => item.name.includes(value));
        result.forEach(item => {
            searchResults.innerHTML += `<a href="${item.url}">${item.name}</a>`;
        });

        searchResults.style.display = result.length ? "block" : "none";
    });
}

// Reviews Section & Rendering
let selectedRating = 5; 
let reviews = JSON.parse(localStorage.getItem("reviews")) || [];

const stars = document.querySelectorAll(".star");
stars.forEach((star) => {
    star.addEventListener("click", function () {
        selectedRating = parseInt(this.dataset.value) || parseInt(this.getAttribute('data-value')) || 5;
        stars.forEach((s) => {
            const val = parseInt(s.dataset.value) || parseInt(s.getAttribute('data-value')) || 0;
            s.style.color = val <= selectedRating ? "#FFD700" : "#777";
        });
    });
});

const addReviewBtn = document.getElementById("add-review-btn");
if (addReviewBtn) {
    addReviewBtn.addEventListener("click", () => {
        const nameInput = document.getElementById("review-name");
        const textInput = document.getElementById("review-text");
        const name = nameInput ? nameInput.value.trim() : "";
        const text = textInput ? textInput.value.trim() : "";

        if (!name || !text) {
            showNotification("Veuillez remplir tous les champs", "error");
            return;
        }

        reviews.unshift({ name, text, rating: selectedRating, date: new Date().toLocaleDateString() });
        localStorage.setItem("reviews", JSON.stringify(reviews));

        nameInput.value = "";
        textInput.value = "";
        selectedRating = 5;
        stars.forEach(s => s.style.color = "#FFD700");

        showNotification("Avis envoyé avec succès", "success");
        
        showReviews();
        updateReviewsSummary();
    });
}

function showReviews() {
    const reviewsContainer = document.getElementById("reviews-container");
    
    if (reviewsContainer) {
        reviewsContainer.innerHTML = "";
        if (reviews.length === 0) {
            reviewsContainer.innerHTML = `<p style="color: #888; font-style: italic;">Aucun avis pour le moment. Soyez le premier !</p>`;
            return;
        }

        reviews.forEach((r, index) => {
            let starsHtml = "";
            for (let i = 0; i < 5; i++) {
                starsHtml += `<span style="color: ${i < r.rating ? '#FFD700' : '#777'}; font-size: 13px;">★</span>`;
            }

            reviewsContainer.innerHTML += `
                <div class="projects-card" style="padding: 15px; margin-bottom: 15px; border-radius: 8px; text-align: center; background: #1a1a1a; color: #fff; border: 1px solid rgba(255,255,255,0.1);">
                    <div style="margin-bottom: 8px;">${starsHtml}</div>
                    <p style="margin-bottom: 8px; font-style: italic; font-size: 14px;">"${r.text}"</p>
                    <h4 style="color: #ff9800; font-size: 13px; font-weight: bold; margin-bottom: 10px;">- ${r.name}</h4>
                    <button class="delete-review-btn" onclick="deleteReview(${index})">Supprimer</button>
                </div>
            `;
        });
    } else {
        document.querySelectorAll(".dynamic-review-card").forEach(el => el.remove());
        
        const addReviewDiv = document.querySelector(".add-review");
        if (addReviewDiv) {
            reviews.forEach((r, index) => {
                let starsHtml = "";
                for (let i = 0; i < 5; i++) {
                    starsHtml += `<span style="color: ${i < r.rating ? '#FFD700' : '#777'}; font-size: 13px;">★</span>`;
                }
                const reviewCard = document.createElement("div");
                reviewCard.className = "dynamic-review-card";
                reviewCard.style.cssText = "background: #1a1a1a !important; border: 1px solid rgba(255,255,255,0.1); padding: 15px; border-radius: 8px; margin-bottom: 15px; color: #fff !important; text-align: center;";
                reviewCard.innerHTML = `
                    <div style="margin-bottom: 8px;">${starsHtml}</div>
                    <p style="margin-bottom: 8px; font-style: italic; font-size: 14px;">"${r.text}"</p>
                    <h4 style="color: #ff9800; font-size: 13px; font-weight: bold; margin-bottom: 10px;">- ${r.name}</h4>
                    <button class="delete-review-btn" onclick="deleteReview(${index})">Supprimer</button>
                `;
                addReviewDiv.insertAdjacentElement("afterend", reviewCard);
            });
        }
    }
}

function deleteReview(index) {
    reviews.splice(index, 1);
    localStorage.setItem("reviews", JSON.stringify(reviews));
    showReviews();
    updateReviewsSummary();
    showNotification("Avis supprimé", "error");
}

function updateReviewsSummary() {
    const averageElement = document.getElementById("average-rating");
    const countElement = document.getElementById("reviews-count");

    if (countElement) {
        countElement.textContent = reviews.length;
    }
    if (averageElement) {
        if (reviews.length === 0) {
            averageElement.textContent = "0.0";
        } else {
            const total = reviews.reduce((sum, r) => sum + r.rating, 0);
            averageElement.textContent = (total / reviews.length).toFixed(1);
        }
    }
}

// UI & Load Events
window.addEventListener("load", () => {
    showCart();
    updateCartCount();
    updateReviewsSummary();
    showReviews();

    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => { loader.style.display = "none"; }, 1000);
    }
});

const darkModeBtn = document.getElementById("dark-mode-btn");
if (darkModeBtn) {
    darkModeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
    });
}

const backToTop = document.getElementById("backToTop");
if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.style.display = window.scrollY > 300 ? "block" : "none";
    });
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

function showNotification(message, type) {
    const box = document.getElementById("notification-box");

    if (!box) return;

    box.textContent = message;
    box.className = "";
    box.classList.add("notification");
    box.classList.add(type);
    
    box.classList.add("show");

    setTimeout(() => {
        box.classList.remove("show");
    }, 2000);
}