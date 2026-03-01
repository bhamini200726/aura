// GlamAura Beauty - Core JavaScript

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Navigation ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- State Management (LocalStorage) ---
    // Initialize or get Cart & Wishlist from localStorage
    let cart = JSON.parse(localStorage.getItem('glamaura_cart')) || [];
    let wishlist = JSON.parse(localStorage.getItem('glamaura_wishlist')) || [];

    const cartCountEl = document.getElementById('cart-count');
    const wishlistCountEl = document.getElementById('wishlist-count');

    function updateBadgeCounts() {
        if (cartCountEl) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCountEl.textContent = totalItems;
        }
        if (wishlistCountEl) {
            wishlistCountEl.textContent = wishlist.length;
        }
    }

    // Call on load
    updateBadgeCounts();

    // --- Add to Cart & Wishlist Functionality (Home Page / Product Grids) ---
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const addToWishlistBtns = document.querySelectorAll('.add-to-wishlist');

    // A simple mock product database matching the home page
    const mockProducts = {
        '1': { id: '1', name: 'Luminous Silk Foundation', price: 48.00, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=150&q=80', category: 'Face' },
        '2': { id: '2', name: 'Velvet Matte Lipstick', price: 32.00, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=150&q=80', category: 'Lips' },
        '3': { id: '3', name: 'Radiance Eyeshadow Palette', price: 54.00, image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=150&q=80', category: 'Eyes' },
        '4': { id: '4', name: 'Perfecting Concealer', price: 28.00, image: 'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=150&q=80', category: 'Face' },
    };

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = btn.getAttribute('data-id');
            const product = mockProducts[productId];
            if (product) {
                // Check if already in cart
                const existingItem = cart.find(item => item.id === productId);
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ ...product, quantity: 1 });
                }
                localStorage.setItem('glamaura_cart', JSON.stringify(cart));
                updateBadgeCounts();
                
                // UX Feedback
                const originalIcon = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i>';
                btn.style.backgroundColor = 'var(--success)';
                btn.style.color = 'white';
                btn.style.borderColor = 'var(--success)';
                setTimeout(() => {
                    btn.innerHTML = originalIcon;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    btn.style.borderColor = '';
                }, 1000);
            }
        });
    });

    addToWishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = btn.getAttribute('data-id');
            const product = mockProducts[productId];
            if (product) {
                // If already in wishlist, remove it, else add it
                const existingIndex = wishlist.findIndex(item => item.id === productId);
                if (existingIndex > -1) {
                    wishlist.splice(existingIndex, 1);
                    btn.querySelector('i').classList.remove('fas');
                    btn.querySelector('i').classList.add('far');
                    btn.style.color = '';
                } else {
                    wishlist.push(product);
                    btn.querySelector('i').classList.remove('far');
                    btn.querySelector('i').classList.add('fas');
                    btn.style.color = 'var(--primary-color)';
                }
                localStorage.setItem('glamaura_wishlist', JSON.stringify(wishlist));
                updateBadgeCounts();
            }
        });
    });

    // Handle initial wishlist icon states based on localStorage
    addToWishlistBtns.forEach(btn => {
        const productId = btn.getAttribute('data-id');
        if (wishlist.some(item => item.id === productId)) {
            btn.querySelector('i').classList.remove('far');
            btn.querySelector('i').classList.add('fas');
            btn.style.color = 'var(--primary-color)';
        }
    });

    // --- Newsletter Form ---
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = newsletterForm.querySelector('button');
            const originalText = btn.textContent;
            btn.textContent = 'Subscribed!';
            btn.style.backgroundColor = 'var(--success)';
            btn.style.color = 'white';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.style.color = '';
                newsletterForm.reset();
            }, 3000);
        });
    }

});

// Utility function attached to window for pages to use
window.formatCurrency = (amount) => {
    return '$' + parseFloat(amount).toFixed(2);
};
