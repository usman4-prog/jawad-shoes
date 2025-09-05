// ===== DOM Elements =====
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
const navToggle = document.getElementById('navToggle');
const navList = document.querySelector('.nav__list');
const filterButtons = document.querySelectorAll('.filter__btn');
const productsGrid = document.getElementById('productsGrid');
const categoryCards = document.querySelectorAll('.category__card');
const contactForm = document.getElementById('contactForm');
const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
const countdownDays = document.getElementById('days');
const countdownHours = document.getElementById('hours');
const countdownMinutes = document.getElementById('minutes');
const countdownSeconds = document.getElementById('seconds');

// ===== Dark Mode Functionality =====
function toggleDarkMode() {
    body.setAttribute('data-theme', body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    darkModeToggle.innerHTML = body.getAttribute('data-theme') === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', body.getAttribute('data-theme'));
}

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    darkModeToggle.innerHTML = savedTheme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

darkModeToggle.addEventListener('click', toggleDarkMode);

// ===== Mobile Navigation =====
function toggleMobileNav() {
    navList.classList.toggle('active');
    navToggle.classList.toggle('active');
}

navToggle.addEventListener('click', toggleMobileNav);

// Close mobile nav when clicking on a link
document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ===== Products Data =====
const products = [
    {
        id: 1,
        name: "Sprint Runner",
        price: "$89",
        image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1600&auto=format&fit=crop",
        category: "men"
    },
    {
        id: 2,
        name: "Urban Breeze",
        price: "$99",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1600&auto=format&fit=crop",
        category: "women"
    },
    {
        id: 3,
        name: "Color Pop Kids",
        price: "$59",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
        category: "kids"
    },
    {
        id: 4,
        name: "Street High-Top",
        price: "$110",
        image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600&auto=format&fit=crop",
        category: "men"
    },
    {
        id: 5,
        name: "Swift Pink",
        price: "$95",
        image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=1600&auto=format&fit=crop",
        category: "women"
    },
    {
        id: 6,
        name: "Mini Racer",
        price: "$49",
        image: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?q=80&w=1600&auto=format&fit=crop",
        category: "kids"
    },
    {
        id: 7,
        name: "Classic Leather",
        price: "$120",
        image: "https://images.unsplash.com/photo-1542280756-74b2f55e73ab?q=80&w=1600&auto=format&fit=crop",
        category: "men"
    },
    {
        id: 8,
        name: "Elegant Heels",
        price: "$85",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=1600&auto=format&fit=crop",
        category: "women"
    }
];

// ===== Display Products =====
function displayProducts(category = 'all') {
    productsGrid.innerHTML = '';
    
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product__card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product__image">
            <div class="product__info">
                <h3 class="product__name">${product.name}</h3>
                <p class="product__price">${product.price}</p>
                <button class="btn btn--primary btn--small add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

// ===== Filter Products =====
function filterProducts() {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter products
            const filter = button.getAttribute('data-filter');
            displayProducts(filter);
        });
    });
}

// ===== Category Filter =====
function setupCategoryFilters() {
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            
            // Update filter buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-filter') === category) {
                    btn.classList.add('active');
                }
            });
            
            // Filter products
            displayProducts(category);
            
            // Scroll to products section
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ===== Image Slider =====
let currentSlide = 0;

function showSlide(index) {
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }
    
    slider.style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// ===== Countdown Timer =====
function updateCountdown() {
    const now = new Date();
    const targetDate = new Date(now);
    targetDate.setDate(now.getDate() + 7); // 7 days from now
    
    const timeRemaining = targetDate - now;
    
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    countdownDays.textContent = days.toString().padStart(2, '0');
    countdownHours.textContent = hours.toString().padStart(2, '0');
    countdownMinutes.textContent = minutes.toString().padStart(2, '0');
    countdownSeconds.textContent = seconds.toString().padStart(2, '0');
}

// ===== Form Validation =====
function validateForm() {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (name && email && message) {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// ===== Smooth Scrolling =====
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== Initialize Everything =====
function init() {
    // Display all products initially
    displayProducts();
    
    // Setup event listeners
    filterProducts();
    setupCategoryFilters();
    validateForm();
    setupSmoothScrolling();
    
    // Slider functionality
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
    }
    
    // Auto slide
    setInterval(nextSlide, 5000);
    
    // Update countdown every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial update
    
    // Add to cart functionality
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-to-cart')) {
            const productId = e.target.getAttribute('data-id');
            const product = products.find(p => p.id == productId);
            alert(`Added ${product.name} to cart!`);
        }
    });
    
    // Collection dropdown links
    document.querySelectorAll('.dropdown__menu a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.getAttribute('data-filter');
            
            // Update filter buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.getAttribute('data-filter') === filter) {
                    btn.classList.add('active');
                }
            });
            
            // Filter products
            displayProducts(filter);
            
            // Scroll to products section
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// ===== Run when DOM is loaded =====
document.addEventListener('DOMContentLoaded', init);

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});