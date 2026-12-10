// ---------- HELPER FUNCTIONS ----------

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const peso = (amount) =>
    "₱" + Number(amount).toLocaleString("en-PH");

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadData(key, fallback) {
    try {
        return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
        return fallback;
    }
}

function showToast(message) {
    const toast = $("#toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

function openDialog(dialog) {
    if (dialog && !dialog.open) {
        dialog.showModal();
    }
}

function closeDialog(dialog) {
    if (dialog?.open) {
        dialog.close();
    }
}

// ---------- APPLICATION DATA ----------

const menuItems = [
    // DRINKS
    {
        id: 1,
        name: "Moonbyte Latte",
        category: "drinks",
        price: 120,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
        description: "Smooth espresso with creamy milk."
    },
    {
        id: 2,
        name: "Iced Americano",
        category: "drinks",
        price: 95,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600",
        description: "Bold espresso served over ice."
    },
    {
        id: 3,
        name: "Matcha Cloud",
        category: "drinks",
        price: 135,
        image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600",
        description: "Refreshing matcha with creamy milk."
    },
    {
        id: 4,
        name: "Chocolate Frappe",
        category: "drinks",
        price: 145,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600",
        description: "Rich chocolate blended to perfection."
    },
    {
        id: 5,
        name: "Energy Boost",
        category: "drinks",
        price: 110,
        image: "https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=600",
        description: "A refreshing energy drink."
    },
    {
        id: 6,
        name: "Caramel Macchiato",
        category: "drinks",
        price: 140,
        image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600",
        description: "Espresso, milk, and caramel."
    },

    // MEALS
    {
        id: 7,
        name: "Chicken Rice Bowl",
        category: "meals",
        price: 165,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600",
        description: "A filling rice meal with chicken."
    },
    {
        id: 8,
        name: "Creamy Carbonara",
        category: "meals",
        price: 180,
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600",
        description: "Creamy pasta with a savory sauce."
    },
    {
        id: 9,
        name: "Club Sandwich",
        category: "meals",
        price: 145,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
        description: "Toasted sandwich with fresh fillings."
    },
    {
        id: 10,
        name: "Cheesy Burger",
        category: "meals",
        price: 170,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
        description: "Juicy burger with melted cheese."
    },
    {
        id: 11,
        name: "Garlic Fries",
        category: "meals",
        price: 100,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
        description: "Crispy fries with garlic seasoning."
    },
    {
        id: 12,
        name: "Tuna Pasta",
        category: "meals",
        price: 155,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600",
        description: "A tasty and satisfying pasta meal."
    },

    // DESSERTS
    {
        id: 13,
        name: "Chocolate Cake",
        category: "desserts",
        price: 115,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600",
        description: "Moist chocolate cake with frosting."
    },
    {
        id: 14,
        name: "Blueberry Cheesecake",
        category: "desserts",
        price: 135,
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600",
        description: "Creamy cheesecake with blueberry topping."
    },
    {
        id: 15,
        name: "Cookies",
        category: "desserts",
        price: 65,
        image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600",
        description: "Freshly baked chocolate chip cookies."
    },
    {
        id: 16,
        name: "Waffles",
        category: "desserts",
        price: 125,
        image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600",
        description: "Golden waffles with sweet toppings."
    },
    {
        id: 17,
        name: "Cinnamon Roll",
        category: "desserts",
        price: 90,
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600",
        description: "Soft cinnamon roll with icing."
    },
    {
        id: 18,
        name: "Brownie Bites",
        category: "desserts",
        price: 80,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
        description: "Rich and fudgy chocolate brownies."
    }
];

const zones = {
    quiet: {
        name: "Quiet Study Zone",
        prefix: "Q",
        units: 8,
        price: 40
    },
    group: {
        name: "Group Work Tables",
        prefix: "T",
        units: 4,
        price: 120
    },
    gaming: {
        name: "Gaming Lounge",
        prefix: "PC",
        units: 10,
        price: 60
    }
};

// ---------- SAVED INFORMATION ----------

let users = loadData("moonbyte_users", []);
let currentUser = loadData("moonbyte_currentUser", null);

let cart = loadData("moonbyte_cart", []);
let bookings = loadData("moonbyte_bookings", []);
let orders = loadData("moonbyte_orders", []);

let activeCategory = "drinks";
let showAllItems = false;
let selectedUnit = null;
let selectedZone = "quiet";

// ---------- MENU DISPLAY ----------

function renderMenu() {
    const grid = $("#menuGrid");

    if (!grid) return;

    const filteredItems = menuItems.filter(
        item => item.category === activeCategory
    );

    const visibleItems = showAllItems
        ? filteredItems
        : filteredItems.slice(0, 3);

    grid.innerHTML = visibleItems.map(item => `
        <article class="menu-card">
            <img
                src="${item.image}"
                alt="${item.name}"
                loading="lazy"
            >

            <div class="menu-card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>

                <div class="menu-card-bottom">
                    <strong>${peso(item.price)}</strong>

                    <button
                        class="btn btn-solid"
                        type="button"
                        data-add-cart="${item.id}"
                    >
                        Add to Order
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    const viewMore = $("#viewMore");

    if (viewMore) {
        viewMore.textContent = showAllItems
            ? "Show less"
            : "View more";

        viewMore.hidden = filteredItems.length <= 3;
    }
}

// Menu category buttons

$$("[data-cat]").forEach(button => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.cat;
        showAllItems = false;

        $$("[data-cat]").forEach(tab => {
            const active = tab === button;

            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
        });

        renderMenu();
    });
});

$("#viewMore")?.addEventListener("click", () => {
    showAllItems = !showAllItems;
    renderMenu();
});

// ---------- SHOPPING CART ----------

function saveCart() {
    saveData("moonbyte_cart", cart);
    renderCart();
}

function addToCart(id) {
    const item = menuItems.find(product => product.id === Number(id));

    if (!item) return;

    const existing = cart.find(product => product.id === item.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: 1
        });
    }

    saveCart();
    showToast(item.name + " added to your order!");
}

function renderCart() {
    const cartItems = $("#cartItems");
    const cartCount = $("#cartCount");
    const cartTotal = $("#cartTotal");
    const cartEmpty = $("#cartEmpty");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    if (cartCount) cartCount.textContent = totalQuantity;
    if (cartTotal) cartTotal.textContent = peso(totalPrice);

    if (cartEmpty) {
        cartEmpty.hidden = cart.length > 0;
    }

    if (!cartItems) return;

    cartItems.innerHTML = cart.map(item => `
        <li class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <p>${peso(item.price)} each</p>
            </div>

            <div class="quantity-controls">
                <button
                    type="button"
                    data-cart-change="${item.id}"
                    data-change="-1"
                    aria-label="Decrease quantity"
                >−</button>

                <span>${item.quantity}</span>

                <button
                    type="button"
                    data-cart-change="${item.id}"
                    data-change="1"
                    aria-label="Increase quantity"
                >+</button>
            </div>

            <strong>${peso(item.price * item.quantity)}</strong>
        </li>
    `).join("");
}

function changeCartQuantity(id, change) {
    const item = cart.find(product => product.id === Number(id));

    if (!item) return;

    item.quantity += Number(change);

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== Number(id));
    }

    saveCart();
}

$("#cartBtn")?.addEventListener("click", () => {
    renderCart();
    openDialog($("#cartDialog"));
});

$("#placeOrder")?.addEventListener("click", () => {
    if (!currentUser) {
        showToast("Please sign in before placing an order.");
        openDialog($("#authDialog"));
        return;
    }

    if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
    }

    const unit = $("#deliverUnit")?.value.trim();

    if (!unit) {
        $("#cartMsg").textContent = "Please enter your unit number.";
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    orders.push({
        id: Date.now(),
        userId: currentUser.id,
        items: [...cart],
        unit,
        total,
        date: new Date().toLocaleString()
    });

    saveData("moonbyte_orders", orders);

    cart = [];
    saveCart();

    $("#deliverUnit").value = "";
    $("#cartMsg").textContent = "";

    closeDialog($("#cartDialog"));

    renderAccount();
    showToast("Order placed successfully! Pay at the counter.");
});

// ---------- ACCOUNT / SIGN IN ----------

function switchAuthMode(mode) {
    const signup = mode === "signup";

    $("#nameWrap").hidden = !signup;
    $("#authSubmit").textContent = signup
        ? "Create account"
        : "Sign in";

    $("#authMsg").textContent = "";

    $$("[data-auth]").forEach(button => {
        button.classList.toggle(
            "is-active",
            button.dataset.auth === mode
        );
    });
}

$$("[data-auth]").forEach(button => {
    button.addEventListener("click", () => {
        switchAuthMode(button.dataset.auth);
    });
});

$("#accountBtn")?.addEventListener("click", () => {
    if (currentUser) {
        renderAccount();
        openDialog($("#accountDialog"));
    } else {
        switchAuthMode("signup");
        openDialog($("#authDialog"));
    }
});

$("#authForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const name = $("#authName").value.trim();
    const loginId = $("#authId").value.trim().toLowerCase();
    const pin = $("#authPin").value.trim();

    const signupMode = !$("#nameWrap").hidden;
    const message = $("#authMsg");

    if (!loginId || !/^\d{4}$/.test(pin)) {
        message.textContent = "Enter your email or phone and a valid 4-digit PIN.";
        return;
    }

    if (signupMode) {
        if (!name) {
            message.textContent = "Please enter your full name.";
            return;
        }

        const alreadyExists = users.find(
            user => user.loginId === loginId
        );

        if (alreadyExists) {
            message.textContent = "This account already exists. Please sign in.";
            return;
        }

        const newUser = {
            id: Date.now(),
            name,
            loginId,
            pin,
            minutes: 0,
            sessionEnd: null,
            sessionStart: null,
            sessionDuration: 0
        };

        users.push(newUser);
        currentUser = newUser;

        saveData("moonbyte_users", users);
        saveData("moonbyte_currentUser", currentUser);

        $("#authForm").reset();
        closeDialog($("#authDialog"));

        updateHeader();
        renderAccount();

        showToast("Welcome to Moonbyte Café, " + name + "!");
    } else {
        const user = users.find(
            account =>
                account.loginId === loginId &&
                account.pin === pin
        );

        if (!user) {
            message.textContent = "Incorrect account details. Please try again.";
            return;
        }

        currentUser = user;

        saveData("moonbyte_currentUser", currentUser);

        $("#authForm").reset();
        closeDialog($("#authDialog"));

        updateHeader();
        renderAccount();

        showToast("Welcome back, " + user.name + "!");
    }
});

function updateHeader() {
    const button = $("#accountBtn");

    if (!button) return;

    button.textContent = currentUser
        ? "My Account"
        : "Sign in";
}

$("#logoutBtn")?.addEventListener("click", () => {
    currentUser = null;

    saveData("moonbyte_currentUser", null);

    closeDialog($("#accountDialog"));
    updateHeader();

    showToast("You have signed out.");
});

// ---------- ACCOUNT STATUS / TIME LEFT ----------

function updateUser() {
    if (!currentUser) return;

    const index = users.findIndex(
        user => user.id === currentUser.id
    );

    if (index !== -1) {
        users[index] = currentUser;
    }

    saveData("moonbyte_users", users);
    saveData("moonbyte_currentUser", currentUser);
}

function getRemainingMinutes() {
    if (!currentUser) return 0;

    let minutes = Number(currentUser.minutes) || 0;

    if (currentUser.sessionEnd) {
        const remaining =
            (currentUser.sessionEnd - Date.now()) / 60000;

        minutes = Math.max(0, remaining);
    }

    return minutes;
}

function formatTime(minutes) {
    const total = Math.max(0, Math.ceil(minutes));
    const hours = Math.floor(total / 60);
    const mins = total % 60;

    return `${hours}h ${String(mins).padStart(2, "0")}m`;
}

function renderAccount() {
    if (!currentUser) return;

    const remaining = getRemainingMinutes();

    $("#accName").textContent = currentUser.name + "'s Account";
    $("#timeLeft").textContent = formatTime(remaining);

    const bar = $("#timeBar");

    if (bar) {
        const total = currentUser.sessionDuration || 480;

        bar.style.width = Math.min(
            100,
            (remaining / total) * 100
        ) + "%";
    }

    const isActive = Boolean(
        currentUser.sessionEnd && remaining > 0
    );

    $("#sessionNote").textContent = isActive
        ? "Your session is currently active."
        : "No active session.";

    $("#sessionBtn").textContent = isActive
        ? "End session"
        : "Start session";

    renderAccountBookings();
    renderAccountOrders();
}

function renderAccountBookings() {
    const list = $("#accBookings");

    if (!list) return;

    const mine = bookings.filter(
        booking => booking.userId === currentUser.id
    );

    list.innerHTML = mine.length
        ? mine.map(booking => `
            <li>
                <strong>${booking.zoneName}</strong>
                <span>Unit: ${booking.unit}</span>
                <p>${booking.date} at ${booking.time}</p>
                <p>${booking.hours} hour(s) · ${peso(booking.total)}</p>
            </li>
        `).join("")
        : "<li>No reservations yet.</li>";
}

function renderAccountOrders() {
    const list = $("#accOrders");

    if (!list) return;

    const mine = orders.filter(
        order => order.userId === currentUser.id
    );

    list.innerHTML = mine.length
        ? mine.map(order => `
            <li>
                <strong>Order #${String(order.id).slice(-5)}</strong>
                <p>Deliver to: ${order.unit}</p>
                <p>${peso(order.total)}</p>
                <small>${order.date}</small>
            </li>
        `).join("")
        : "<li>No orders yet.</li>";
}

$("#sessionBtn")?.addEventListener("click", () => {
    if (!currentUser) return;

    const remaining = getRemainingMinutes();

    if (currentUser.sessionEnd && remaining > 0) {
        currentUser.minutes = Math.ceil(remaining);
        currentUser.sessionEnd = null;
        currentUser.sessionStart = null;
        currentUser.sessionDuration = 0;

        updateUser();
        renderAccount();

        showToast("Your session has ended.");
        return;
    }

    if (remaining <= 0) {
        showToast("You have no time left. Please buy a pass.");
        return;
    }

    currentUser.sessionDuration = remaining;
    currentUser.sessionStart = Date.now();
    currentUser.sessionEnd = Date.now() + remaining * 60000;

    updateUser();
    renderAccount();

    showToast("Your session has started. Enjoy Moonbyte!");
});

// ---------- BUY PASSES ----------

$$("[data-buy]").forEach(button => {
    button.addEventListener("click", () => {
        if (!currentUser) {
            switchAuthMode("signup");
            openDialog($("#authDialog"));

            showToast("Create an account to purchase a pass.");
            return;
        }

        const minutes = Number(button.dataset.buy);
        const price = Number(button.dataset.price);

        currentUser.minutes =
            getRemainingMinutes() + minutes;

        updateUser();
        renderAccount();

        showToast(
            `${minutes / 60} hour(s) added to your account!`
        );
    });
});

// ---------- RESERVATIONS ----------

function getUnitName(zone, number) {
    return zones[zone].prefix + number;
}

function getZoneBookings(zone, date) {
    return bookings.filter(
        booking =>
            booking.zone === zone &&
            booking.date === date
    );
}

function getAvailableUnits(zone, date) {
    const reserved = getZoneBookings(zone, date).map(
        booking => booking.unit
    );

    return Array.from(
        { length: zones[zone].units },
        (_, index) => getUnitName(zone, index + 1)
    ).filter(unit => !reserved.includes(unit));
}

function renderUnits() {
    const grid = $("#unitGrid");

    if (!grid) return;

    const date = $("#resDate").value;
    const zone = selectedZone;

    const available = getAvailableUnits(zone, date);

    if (!available.includes(selectedUnit)) {
        selectedUnit = null;
    }

    const allUnits = Array.from(
        { length: zones[zone].units },
        (_, index) => getUnitName(zone, index + 1)
    );

    grid.innerHTML = allUnits.map(unit => {
        const taken = !available.includes(unit);
        const picked = selectedUnit === unit;

        return `
            <button
                type="button"
                class="unit ${taken ? "is-taken" : ""} ${picked ? "is-selected" : ""}"
                data-unit="${unit}"
                ${taken ? "disabled" : ""}
                aria-pressed="${picked}"
            >
                ${unit}
            </button>
        `;
    }).join("");

    updateReservationSummary();
    updateZoneAvailability();
}

function updateZoneAvailability() {
    Object.keys(zones).forEach(zone => {
        const count = getAvailableUnits(
            zone,
            $("#resDate").value
        ).length;

        const display = $(`[data-free="${zone}"]`);

        if (display) {
            display.textContent = count;
        }
    });
}

function updateReservationSummary() {
    const summary = $("#resSummary");
    const priceDisplay = $("#resPrice");

    if (!summary || !priceDisplay) return;

    const hours = Number($("#resHours")?.value || 1);

    if (!selectedUnit) {
        summary.textContent = "Pick a unit to continue";
        priceDisplay.textContent = peso(0);
        return;
    }

    const total = zones[selectedZone].price * hours;

    summary.textContent =
        `${zones[selectedZone].name} · ${selectedUnit} · ${hours} hour(s)`;

    priceDisplay.textContent = peso(total);
}

function renderMyBookings() {
    const list = $("#myBookings");

    if (!list) return;

    const mine = currentUser
        ? bookings.filter(
            booking => booking.userId === currentUser.id
        )
        : [];

    list.innerHTML = mine.length
        ? mine.map(booking => `
            <li>
                <strong>${booking.unit} · ${booking.zoneName}</strong>
                <p>${booking.date} at ${booking.time}</p>
                <small>${booking.hours} hour(s) · ${peso(booking.total)}</small>
            </li>
        `).join("")
        : "<li>No reservations yet. Book your first unit!</li>";
}

function setupReservationForm() {
    const dateInput = $("#resDate");
    const timeInput = $("#resTime");
    const hoursInput = $("#resHours");

    if (!dateInput || !timeInput || !hoursInput) return;

    // Use today's local date as the minimum date.
    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;
    dateInput.value = localToday;

    // Business operates 24/7.
    timeInput.innerHTML = Array.from(
        { length: 24 },
        (_, hour) => {
            const value = String(hour).padStart(2, "0") + ":00";

            return `<option value="${value}">${value}</option>`;
        }
    ).join("");

    hoursInput.innerHTML = Array.from(
        { length: 12 },
        (_, index) => {
            const hours = index + 1;

            return `<option value="${hours}">${hours} hour(s)</option>`;
        }
    ).join("");

    selectedZone = $("input[name='zone']:checked")?.value || "quiet";

    renderUnits();
}

$$("input[name='zone']").forEach(input => {
    input.addEventListener("change", () => {
        selectedZone = input.value;
        selectedUnit = null;

        renderUnits();
    });
});

$("#resDate")?.addEventListener("change", () => {
    selectedUnit = null;
    renderUnits();
});

$("#resHours")?.addEventListener("change", updateReservationSummary);

$("#resTime")?.addEventListener("change", updateReservationSummary);

$$("[data-reserve]").forEach(button => {
    button.addEventListener("click", () => {
        const zone = button.dataset.reserve;

        selectedZone = zone;
        selectedUnit = null;

        const radio = $(`input[name='zone'][value='${zone}']`);

        if (radio) radio.checked = true;

        renderUnits();

        $("#reserve").scrollIntoView({
            behavior: "smooth"
        });
    });
});

$("#reserveForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const message = $("#resMsg");

    if (!currentUser) {
        message.textContent = "Please create an account or sign in first.";
        openDialog($("#authDialog"));
        return;
    }

    if (!selectedUnit) {
        message.textContent = "Please select an available unit.";
        return;
    }

    const date = $("#resDate").value;
    const time = $("#resTime").value;
    const hours = Number($("#resHours").value);

    if (!date || date < $("#resDate").min) {
        message.textContent = "Please select a valid date.";
        return;
    }

    const available = getAvailableUnits(selectedZone, date);

    if (!available.includes(selectedUnit)) {
        message.textContent = "This unit is no longer available. Please choose another.";
        selectedUnit = null;
        renderUnits();
        return;
    }

    const total = zones[selectedZone].price * hours;

    const booking = {
        id: Date.now(),
        userId: currentUser.id,
        zone: selectedZone,
        zoneName: zones[selectedZone].name,
        unit: selectedUnit,
        date,
        time,
        hours,
        total
    };

    bookings.push(booking);

    saveData("moonbyte_bookings", bookings);

    message.textContent = "Reservation successful! Pay at the counter.";

    selectedUnit = null;

    renderUnits();
    renderMyBookings();

    renderAccount();

    showToast("Your unit has been reserved!");
});

// ---------- UNIT BUTTON SELECTION ----------

$("#unitGrid")?.addEventListener("click", event => {
    const button = event.target.closest("[data-unit]");

    if (!button || button.disabled) return;

    selectedUnit = button.dataset.unit;

    renderUnits();
});


// ---------- EVENT DELEGATION ----------

// Handles dynamically created menu and cart buttons.

document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add-cart]");

    if (addButton) {
        addToCart(addButton.dataset.addCart);
    }

    const quantityButton = event.target.closest("[data-cart-change]");

    if (quantityButton) {
        changeCartQuantity(
            quantityButton.dataset.cartChange,
            quantityButton.dataset.change
        );
    }
});

// ---------- DIALOG CLOSE BUTTONS ----------

$$(".dlg-close button").forEach(button => {
    button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        closeDialog(dialog);
    });
});


// ---------- LIVE SESSION TIMER ----------

function updateSessionTimer() {
    if (!currentUser) return;

    if (currentUser.sessionEnd) {
        const remaining = getRemainingMinutes();

        if (remaining <= 0) {
            currentUser.minutes = 0;
            currentUser.sessionEnd = null;
            currentUser.sessionStart = null;
            currentUser.sessionDuration = 0;

            updateUser();

            showToast("Your session time has ended.");
        }

        if ($("#accountDialog")?.open) {
            renderAccount();
        }
    }
}



// ---------- INITIALIZATION ----------

function initializeMoonbyte() {
    renderMenu();
    renderCart();

    setupReservationForm();

    renderMyBookings();

    updateHeader();

    if (currentUser) {
        renderAccount();
    }

    // Update account session status every second.
    setInterval(updateSessionTimer, 1000);

    console.log("MOONBYTE CAFÉ is ready!");
}

initializeMoonbyte();

// Require login before adding items to cart
document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add-cart]");

    if (addButton && !currentUser) {
        event.preventDefault();
        event.stopImmediatePropagation();

        showToast("Please sign in before ordering.");
        switchAuthMode("signup");
        openDialog($("#authDialog"));
    }
}, true);

// Require login before opening cart
$("#cartBtn")?.addEventListener("click", event => {
    if (!currentUser) {
        event.preventDefault();
        event.stopImmediatePropagation();

        showToast("Please sign in first.");
        switchAuthMode("signup");
        openDialog($("#authDialog"));
    }
}, true);

// Require login before starting a reservation
document.addEventListener("click", event => {
    const reserveButton = event.target.closest("[data-reserve]");

    if (reserveButton && !currentUser) {
        event.preventDefault();
        event.stopImmediatePropagation();

        showToast("Please sign in before booking.");
        switchAuthMode("signup");
        openDialog($("#authDialog"));
    }
}, true);

// Check account before submitting reservation
$("#reserveForm")?.addEventListener("submit", event => {
    if (!currentUser) {
        event.preventDefault();
        event.stopImmediatePropagation();

        showToast("Please sign in before making a reservation.");
        switchAuthMode("signup");
        openDialog($("#authDialog"));
    }
}, true);



// =========================================
// MOONBYTE CAFÉ — CYBERPUNK INTERACTIONS
// Add this below your existing JavaScript
// =========================================


// 1. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    "main > section, .menu-card, .feature, .price-card, .highlight-card"
);

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add("reveal-on-scroll");
        revealObserver.observe(element);
    });
}


// 2. BACK TO TOP BUTTON

const topButton = document.createElement("button");

topButton.id = "moonbyteTopButton";
topButton.type = "button";
topButton.innerHTML = "↑";
topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    topButton.classList.toggle(
        "is-visible",
        window.scrollY > 400
    );
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 3. ACTIVE NAVIGATION HIGHLIGHT

const navLinks = document.querySelectorAll(
    'nav a[href^="#"]'
);

const navSections = [...navLinks]
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(section => section);

if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    const active =
                        link.getAttribute("href") ===
                        "#" + entry.target.id;

                    link.classList.toggle("is-active", active);
                });
            }
        });
    }, {
        rootMargin: "-30% 0px -60% 0px"
    });

    navSections.forEach(section => {
        navObserver.observe(section);
    });
}

console.log("MOONBYTE Cyberpunk effects activated!");
