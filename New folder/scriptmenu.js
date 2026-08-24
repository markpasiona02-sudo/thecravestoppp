/* =====================================================
   THE CRAVE STOP
   FOOD ORDERING SYSTEM
===================================================== */


/* =========================
   CART DATA
========================= */

let cart = [];


/* =========================
   FILTER FOOD
========================= */

function filterFood(category, button) {

    const cards =
        document.querySelectorAll(".food-card");

    const buttons =
        document.querySelectorAll(".category");


    buttons.forEach(btn => {
        btn.classList.remove("active");
    });


    button.classList.add("active");


    cards.forEach(card => {

        const cardCategory =
            card.dataset.category;

        if (
            category === "all" ||
            cardCategory === category
        ) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}


/* =========================
   SEARCH FOOD
========================= */

function searchFood() {

    const searchInput =
        document.getElementById("search");

    const searchValue =
        searchInput.value.toLowerCase().trim();


    const cards =
        document.querySelectorAll(".food-card");


    cards.forEach(card => {

        const name =
            card.dataset.name.toLowerCase();


        if (name.includes(searchValue)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}


/* =========================
   ADD TO CART
========================= */

function addToCart(name, price) {

    const existingItem =
        cart.find(item => item.name === name);


    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            name: name,
            price: price,
            quantity: 1
        });

    }


    updateCart();

    showToast(
        name + " added to cart! 🎉"
    );

}


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    const cartItems =
        document.getElementById("cart-items");

    const cartCount =
        document.getElementById("cart-count");

    const cartTotal =
        document.getElementById("cart-total");


    let total = 0;

    let count = 0;


    cart.forEach(item => {

        total +=
            item.price * item.quantity;

        count += item.quantity;

    });


    cartCount.textContent = count;

    cartTotal.textContent =
        total.toLocaleString();


    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <div>🛒</div>

                <p>Your cart is empty.</p>

                <small>
                    Add some delicious food!
                </small>

            </div>

        `;

        return;
    }


    cartItems.innerHTML = "";


    cart.forEach((item, index) => {

        const cartItem =
            document.createElement("div");

        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <div>

                <div class="cart-item-name">
                    ${item.name}
                </div>

                <div class="cart-item-price">
                    ₱${item.price}
                </div>

                <div class="quantity">

                    <button
                        onclick="decreaseQuantity(${index})"
                    >
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="increaseQuantity(${index})"
                    >
                        +
                    </button>

                </div>

            </div>


            <button
                class="delete"
                onclick="removeFromCart(${index})"
            >
                🗑
            </button>

        `;


        cartItems.appendChild(cartItem);

    });

}


/* =========================
   INCREASE QUANTITY
========================= */

function increaseQuantity(index) {

    cart[index].quantity++;

    updateCart();

}


/* =========================
   DECREASE QUANTITY
========================= */

function decreaseQuantity(index) {

    cart[index].quantity--;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    updateCart();

}


/* =========================
   REMOVE ITEM
========================= */

function removeFromCart(index) {

    const removed =
        cart[index].name;

    cart.splice(index, 1);

    updateCart();

    showToast(
        removed + " removed."
    );

}


/* =========================
   OPEN CART
========================= */

function openCart() {

    const modal =
        document.getElementById("cart-modal");

    modal.classList.add("show");

}


/* =========================
   CLOSE CART
========================= */

function closeCart() {

    const modal =
        document.getElementById("cart-modal");

    modal.classList.remove("show");

}


/* =========================
   CHECKOUT
========================= */

function checkout() {

    if (cart.length === 0) {

        showToast(
            "Your cart is empty! 🛒"
        );

        return;
    }


    closeCart();


    const modal =
        document.getElementById("checkout-modal");

    modal.classList.add("show");

}


/* =========================
   CLOSE CHECKOUT
========================= */

function closeCheckout() {

    const modal =
        document.getElementById("checkout-modal");

    modal.classList.remove("show");

}


/* =========================
   CONFIRM ORDER
========================= */

function confirmOrder(event) {

    event.preventDefault();


    const name =
        document.getElementById(
            "customer-name"
        ).value;


    const payment =
        document.getElementById(
            "payment"
        ).value;


    if (cart.length === 0) {

        showToast(
            "Your cart is empty!"
        );

        return;

    }


    alert(
        "Thank you, " +
        name +
        "! 🍔\n\n" +
        "Your order has been confirmed.\n" +
        "Payment: " +
        payment +
        "\n\n" +
        "The Crave Stop is preparing your food!"
    );


    cart = [];


    updateCart();

    closeCheckout();


    document
        .getElementById("checkout-form")
        .reset();

}


/* =========================
   TOAST
========================= */

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent = message;


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);

}


/* =========================
   CLOSE MODALS
   WHEN CLICKING OUTSIDE
========================= */

window.addEventListener(
    "click",
    function(event) {

        const cartModal =
            document.getElementById("cart-modal");

        const checkoutModal =
            document.getElementById(
                "checkout-modal"
            );


        if (event.target === cartModal) {

            closeCart();

        }


        if (event.target === checkoutModal) {

            closeCheckout();

        }

    }
);


/* =========================
   INITIALIZE
========================= */

updateCart();
/* =========================================
   DROPDOWN NAVIGATION
========================================= */

function toggleNav() {

    const navMenu =
        document.querySelector(".nav-menu");

    navMenu.classList.toggle("active");

}


/* CLOSE DROPDOWN WHEN CLICKING OUTSIDE */

document.addEventListener("click", function(event) {

    const navMenu =
        document.querySelector(".nav-menu");


    if (
        navMenu &&
        !navMenu.contains(event.target)
    ) {

        navMenu.classList.remove("active");

    }

});