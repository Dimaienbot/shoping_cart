let cart = [];

const productCards = document.querySelectorAll('.product');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsDiv = document.getElementById('cart-items');
const cartTotalP = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout');
const clearCartButton = document.getElementById('clear-cart');
const woolFilter = document.getElementById('wool-filter');


const saveCartToLocalStorage = () => {
    localStorage.setItem('catCart', JSON.stringify(cart));
};


const loadCartFromLocalStorage = () => {
    const savedCart = localStorage.getItem('catCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart();
    }
};



const addToCart = (product) => {
    cart.push(product);
    saveCartToLocalStorage();  
    renderCart();
};

const removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCartToLocalStorage();  
    renderCart();
};

const calculateTotal = () => cart.reduce((sum, item) => sum + item.price, 0);

const clearCart = () => {
    cart = [];
    saveCartToLocalStorage();  
    renderCart();
};



const renderCart = () => {
    cartItemsDiv.innerHTML = '';

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>Корзина пуста</p>';
    } else {
        cart.forEach((item, index) => {
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <span>${item.name} - ${item.price}$</span>
                <button class="remove-item" data-index="${index}">Удалить</button>
            `;
            cartItemsDiv.appendChild(cartItem);
        });

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const index = parseInt(e.target.dataset.index);
                removeFromCart(index);
            });
        });
    }

    cartTotalP.textContent = `Итого: ${calculateTotal()}$`;
};



addToCartButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const productCard = event.target.closest('.product');
        const name = productCard.dataset.name;
        const price = Number(productCard.dataset.price);
        const image = productCard.dataset.image;
        const category = productCard.dataset.category;

        const product = { name, price, image, category };
        addToCart(product);
    });
});

clearCartButton.addEventListener('click', clearCart);

checkoutButton.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Корзина пуста');
    } else {
        alert('Оплата прошла успешно!');
        clearCart();
    }
});



woolFilter.addEventListener('change', (e) => {
    const selectedCategory = e.target.value;

    productCards.forEach(card => {
        const cardCategory = card.dataset.category;
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});


loadCartFromLocalStorage();