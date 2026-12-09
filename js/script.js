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