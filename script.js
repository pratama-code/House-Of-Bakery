document.addEventListener('DOMContentLoaded', () => {

const products = [
    { id: 1, name: 'Kue Nastar', description: 'Roti lembut dengan isian lezat cokelat dan keju. Cocok untuk sarapan dan camilan sore.', price: 10000, image: 'images/kue_nastar.jpeg', category: 'manis' },
    { id: 2, name: 'Brownies', description: 'Pilihan sehat untuk gaya hidup aktif Anda. Dibuat dari 100% gandum utuh dan biji-bijian.', price: 15000, image: 'images/brownies.jpeg', category: 'gandum' },
    { id: 3, name: 'Donat', description: 'Renyan di luar, lembut di dalam. Cocok untuk sarapan dengan kopi hangat.', price: 12000, image: 'images/donut.jpeg', category: 'kue' },
    { id: 4, name: 'Donat Gula', description: 'Roti klasik dengan tekstur renyah dan interior yang kenyal. Teman sempurna untuk sup.', price: 18000, image: 'images/kue_kuki.jpeg', category: 'gandum' },
    { id: 5, name: 'Mochi', description: 'Donat empuk bertabur gula, teman santai yang sempurna. Manisnya pas di setiap gigitan.', price: 8000, image: 'images/mochi.jpeg', category: 'manis' },
    { id: 6, name: 'Roti Abon Sapi', description: 'Roti gurih dengan topping abon sapi premium, taburan keju, dan mayones. Rasa asin dan manis yang pas.', price: 13500, image: 'https://via.placeholder.com/600x400.png?text=Roti+Abon+Sapi', category: 'gurih' },
    { id: 7, name: 'Pie Buah Segar', description: 'Kulit pie renyah dengan isian krim vanila lembut, dihiasi buah-buahan segar. Manis dan menyegarkan.', price: 25000, image: 'https://via.placeholder.com/600x400.png?text=Pie+Buah+Segar', category: 'kue' },
    { id: 8, name: 'Roti Tawar Pandan', description: 'Roti tawar lembut dengan aroma pandan yang harum. Pilihan unik untuk sarapan atau toast.', price: 11000, image: 'https://via.placeholder.com/600x400.png?text=Roti+Tawar+Pandan', category: 'manis' },
    { id: 9, name: 'Bika Ambon', description: 'Kue tradisional yang kenyal dan bersarang sempurna. Diolah dari santan kelapa pilihan.', price: 9000, image: 'https://via.placeholder.com/600x400.png?text=Bika+Ambon', category: 'manis' },
];
    
    let reviews = [];
    let cart = [];
    
    // Elemen DOM
    const toastContainer = document.getElementById('toast-container');
    const keranjangJumlah = document.getElementById('keranjang-jumlah');
    const keranjangIcon = document.querySelector('.keranjang-icon');
    const cartModal = document.getElementById('cart-modal');
    const reviewModal = document.getElementById('review-modal');
    const closeBtns = document.querySelectorAll('.close-btn');
    const reviewForm = document.getElementById('review-form');
    const produkGrid = document.querySelector('.produk-grid');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const checkoutBtn = document.getElementById('checkout-btn');
    const contactForm = document.getElementById('contact-form');

    let currentProductId = null;

    function saveData() {
        localStorage.setItem('cart', JSON.stringify(cart));
        localStorage.setItem('reviews', JSON.stringify(reviews));
    }

    function loadData() {
        const storedCart = localStorage.getItem('cart');
        const storedReviews = localStorage.getItem('reviews');
        
        if (storedCart) {
            cart = JSON.parse(storedCart);
        }
        
        if (storedReviews) {
            reviews = JSON.parse(storedReviews);
        }
    }

    function formatRupiah(number) {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(number);
    }

    function showToast(message, type = 'success') {
        const toastEl = document.createElement('div');
        toastEl.classList.add('toast', type);
        toastEl.textContent = message;
        toastContainer.appendChild(toastEl);
        setTimeout(() => toastEl.remove(), 3000);
    }
    
    function updateCartCount() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        keranjangJumlah.textContent = totalItems;
    }

    function renderCartItems() {
        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p>Keranjang Anda kosong.</p>';
            checkoutBtn.style.display = 'none';
        } else {
            checkoutBtn.style.display = 'block';
            cart.forEach(item => {
                const cartItemEl = document.createElement('div');
                cartItemEl.classList.add('cart-item');
                const itemTotal = item.price * item.quantity;
                totalPrice += itemTotal;
                
                cartItemEl.innerHTML = `
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>${formatRupiah(item.price)} x ${item.quantity}</p>
                    </div>
                    <div class="cart-item-actions">
                        <button class="btn-decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="btn-increase" data-id="${item.id}">+</button>
                        <button class="btn-remove" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemEl);
            });
        }
        cartTotalPriceEl.textContent = formatRupiah(totalPrice);
    }

    function renderProducts(filteredProducts = products) {
        produkGrid.innerHTML = '';
        
        filteredProducts.forEach(product => {
            const produkItem = document.createElement('div');
            produkItem.classList.add('produk-item');
            produkItem.innerHTML = `
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="produk-info">
                    <h3>${product.name}</h3>
                    <p class="harga">${formatRupiah(product.price)}</p>
                    <button class="btn-add-cart" data-id="${product.id}">Tambah ke Keranjang</button>
                    <button class="btn-review" data-id="${product.id}">Ulas Produk Ini</button>
                </div>
            `;
            produkGrid.appendChild(produkItem);
        });
    }

    function renderReviews(productId) {
        const reviewList = document.getElementById('review-list');
        const productReviews = reviews.filter(r => r.productId == productId);
        reviewList.innerHTML = '';

        if (productReviews.length === 0) {
            reviewList.innerHTML = '<p>Belum ada ulasan untuk produk ini.</p>';
        } else {
            productReviews.forEach(review => {
                const reviewItem = document.createElement('div');
                reviewItem.classList.add('review-item');
                reviewItem.innerHTML = `
                    <h5>${review.author}</h5>
                    <div class="review-rating-stars">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
                    <p>"${review.text}"</p>
                `;
                reviewList.appendChild(reviewItem);
            });
        }
    }
    
    // Event listeners
    if (produkGrid) {
        produkGrid.addEventListener('click', (e) => {
            const btn = e.target;
            if (btn.classList.contains('btn-add-cart')) {
                const productId = btn.dataset.id;
                const product = products.find(p => p.id == productId);
                const existingItem = cart.find(item => item.id == productId);

                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({ ...product, quantity: 1 });
                }
                updateCartCount();
                saveData();
                showToast(`"${product.name}" ditambahkan!`);
            } else if (btn.classList.contains('btn-review')) {
                const productId = btn.dataset.id;
                currentProductId = productId;
                const product = products.find(p => p.id == productId);
                document.getElementById('review-product-name').textContent = `Ulas ${product.name}`;
                renderReviews(productId);
                reviewModal.style.display = 'flex';
            }
        });
    }

    keranjangIcon.addEventListener('click', () => {
        renderCartItems();
        cartModal.style.display = 'flex';
        const modalContent = document.querySelector('#cart-modal .modal-content');
        modalContent.style.animation = 'fadeIn 0.5s forwards';
    });
    
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const modal = btn.closest('.modal');
            const modalContent = modal.querySelector('.modal-content');
            modalContent.style.animation = 'none';
            modal.style.display = 'none';
        });
    });

    const filterControls = document.querySelector('.filter-controls');
    if (filterControls) {
        filterControls.addEventListener('click', (e) => {
            if (e.target.classList.contains('filter-btn')) {
                filterControls.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                const filter = e.target.dataset.filter;
                
                produkGrid.innerHTML = `
                    <div class="skeleton-item">
                        <div class="skeleton-img"></div>
                        <div class="skeleton-info">
                            <div class="skeleton-line-title"></div>
                            <div class="skeleton-line-price"></div>
                            <div class="skeleton-line-button"></div>
                            <div class="skeleton-line-button"></div>
                        </div>
                    </div>
                    <div class="skeleton-item">
                        <div class="skeleton-img"></div>
                        <div class="skeleton-info">
                            <div class="skeleton-line-title"></div>
                            <div class="skeleton-line-price"></div>
                            <div class="skeleton-line-button"></div>
                            <div class="skeleton-line-button"></div>
                        </div>
                    </div>
                `;

                setTimeout(() => {
                    if (filter === 'all') {
                        renderProducts(products);
                    } else {
                        const filtered = products.filter(p => p.category === filter);
                        renderProducts(filtered);
                    }
                }, 1000);
            }
        });
    }

    // Event listener untuk tombol di dalam modal keranjang
    cartItemsContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;
        
        const productId = btn.dataset.id;
        const item = cart.find(i => i.id == productId);
        if (!item) return;

        if (btn.classList.contains('btn-increase')) {
            item.quantity++;
        } else if (btn.classList.contains('btn-decrease')) {
            if (item.quantity > 1) {
                item.quantity--;
            }
        } else if (btn.classList.contains('btn-remove')) {
            cart = cart.filter(i => i.id != productId);
            showToast(`"${item.name}" dihapus dari keranjang.`, 'error');
        }
        
        renderCartItems();
        updateCartCount();
        saveData();
    });

    // --- LOGIKA CHECKOUT (DENGAN FETCH API) ---
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', async () => {
            if (cart.length === 0) {
                showToast('Keranjang Anda kosong, tidak dapat melakukan checkout.', 'error');
                return;
            }

            try {
                const response = await fetch('http://localhost:3000/api/checkout', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        items: cart,
                        totalPrice: cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
                    })
                });

                if (response.ok) {
                    showToast('Pembayaran Berhasil! Pesanan Anda sedang diproses. Terima kasih!', 'success');
                    
                    setTimeout(() => {
                        cart = [];
                        saveData();
                        updateCartCount();
                        renderCartItems();
                        cartModal.style.display = 'none';
                    }, 1000);
                    
                } else {
                    showToast('Maaf, terjadi kesalahan saat memproses pesanan. Silakan coba lagi.', 'error');
                }

            } catch (error) {
                showToast('Maaf, tidak dapat terhubung ke server. Pastikan server backend Anda berjalan.', 'error');
                console.error('Error:', error);
            }
        });
    }

    const reviewRatingStars = document.getElementById('review-rating');
    let selectedRating = 0;

    if (reviewRatingStars) {
        reviewRatingStars.addEventListener('click', (e) => {
            const star = e.target.closest('.star');
            if (star) {
                selectedRating = parseInt(star.dataset.rating);
                updateStarColors();
            }
        });

        reviewRatingStars.addEventListener('mouseover', (e) => {
            const star = e.target.closest('.star');
            if (star) {
                const rating = parseInt(star.dataset.rating);
                updateStarColors(rating);
            }
        });
        
        reviewRatingStars.addEventListener('mouseout', () => {
            updateStarColors(selectedRating);
        });

        function updateStarColors(rating = selectedRating) {
            reviewRatingStars.querySelectorAll('.star').forEach(star => {
                if (parseInt(star.dataset.rating) <= rating) {
                    star.classList.add('selected');
                } else {
                    star.classList.remove('selected');
                }
            });
        }
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const author = document.getElementById('review-author').value;
            const text = document.getElementById('review-text').value;

            if (selectedRating === 0 || author === '' || text === '') {
                showToast('Silakan isi semua kolom dan berikan rating!', 'error');
                return;
            }

            const newReview = {
                productId: parseInt(currentProductId),
                author,
                rating: selectedRating,
                text
            };

            reviews.push(newReview);
            renderReviews(currentProductId);
            reviewForm.reset();
            selectedRating = 0;
            updateStarColors();
            saveData();
            showToast('Ulasan Anda berhasil dikirim!');
        });
    }

    // --- MENANGANI FORMULIR KONTAK DENGAN FETCH API ---
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const nama = document.getElementById('nama').value;
            const email = document.getElementById('email').value;
            const pesan = document.getElementById('pesan').value;

            try {
                const response = await fetch('http://localhost:3000/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ nama, email, pesan })
                });

                if (response.ok) {
                    showToast('Terima kasih! Pesan Anda telah kami terima.', 'success');
                    contactForm.reset();
                } else {
                    showToast('Maaf, terjadi kesalahan saat mengirim pesan. Silakan coba lagi.', 'error');
                }
            } catch (error) {
                showToast('Maaf, tidak dapat terhubung ke server.', 'error');
                console.error('Error:', error);
            }
        });
    }
    
    // Inisialisasi: Panggil loadData() di awal untuk memuat data
    loadData();
    updateCartCount();
    setTimeout(() => {
        renderProducts();
    }, 1500);
});