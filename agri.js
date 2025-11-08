function showSection(sectionId) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
  document.querySelectorAll('.nav-a a').forEach(a => a.classList.remove('active-link'));
  const links = document.querySelectorAll('.nav-a a');
  links.forEach(link => {
    if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(sectionId)) {
      link.classList.add('active-link');
    }
  });
  // Specific rendering for sections
  if (sectionId === 'marketplace') {
    renderProductGrid(farmProducts); // Render all products in marketplace
  } else if (sectionId === 'weather') {
    displayWeatherForecast();
  } else if (sectionId === 'market-prices') {
    renderMarketPrices();
  }
}

window.addEventListener('DOMContentLoaded', () => {
  showSection('home');
  assignRandomAnimClass('.fgbox1-a, .fgbox2-a, .actioncard-a, .title-a');
  renderSlides(); // Initialize crops & seeds slider
  updateCartBadge(); // Initialize cart badge
});

// Header sticky and sidenav logic
const header = document.getElementById('header-a');
let stickyAdded = false;
window.addEventListener('scroll', () => {
  if (window.scrollY > 40 && header) {
    if (!stickyAdded) {
      header.classList.add('header-sticky-a');
      stickyAdded = true;
    }
    document.getElementById('sidenav-a').classList.add('sidenav-active-a');
    header.style.opacity = "0";
  } else {
    if (stickyAdded && header) {
      header.classList.remove('header-sticky-a');
      stickyAdded = false;
    }
    document.getElementById('sidenav-a').classList.remove('sidenav-active-a');
    header.style.opacity = "1";
  }
});
const sidenav = document.getElementById('sidenav-a');
sidenav.classList.remove('sidenav-active-a');

// Smooth animations for cards and buttons
for (let i = 1; i <= 10; i++) {
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes anim-c${i}-a {
      0% { filter: hue-rotate(${i * 2 % 360}deg) brightness(1) scale(1);}
      50% { filter: hue-rotate(${(i * 7) % 360}deg) brightness(1.08) scale(1.01);}
      100% { filter: hue-rotate(${(i * 17) % 360}deg) brightness(1) scale(1);}
    }
    .anim-c${i}-a {
      animation: anim-c${i}-a ${4 + (i % 7)}s infinite alternate;
    }
  `;
  document.head.appendChild(style);
}
function assignRandomAnimClass(selector) {
  document.querySelectorAll(selector).forEach(el => {
    const idx = Math.floor(Math.random() * 10) + 1;
    el.classList.add(`anim-c${idx}-a`);
  });
}

document.querySelectorAll('.actioncard-a').forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.boxShadow = '0 8px 36px 8px rgba(76, 175, 80, 0.13)'; // Green shadow
    card.style.transition = 'box-shadow 0.5s';
  });
  card.addEventListener('mouseout', () => {
    card.style.boxShadow = '';
  });
});

const payBtn = document.querySelector('.payment-a');
if (payBtn) {
  payBtn.addEventListener('mousedown', () => payBtn.style.transform = 'scale(0.96)');
  payBtn.addEventListener('mouseup', () => payBtn.style.transform = '');
  payBtn.addEventListener('mouseleave', () => payBtn.style.transform = '');
}

// Counter animation for home section
document.addEventListener('DOMContentLoaded', function() {
    const counters = document.querySelectorAll('.number');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-count');
            const current = +counter.innerText.replace(/\D/g, '');
            const speed = target > 100 ? 40 : 120;
            const increment = Math.ceil(target / speed);
            if(current < target) {
                counter.innerText = current + increment;
                setTimeout(updateCount, 40);
            } else {
                counter.innerText = target;
            }
        };
        // Only start counting when the section is active or visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(counter); // Stop observing once animation starts
                }
            });
        }, { threshold: 0.5 }); // Trigger when 50% of the element is visible
        observer.observe(counter);
    });
});

// Search form on home page (placeholder)
document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Search functionality is for demo purposes. No actual search is performed.');
});

// Contact section animation
window.addEventListener('DOMContentLoaded', function() {
    const contactHeader = document.querySelector('.contact-header.-a');
    if (contactHeader) {
        contactHeader.style.opacity = '1';
        document.querySelectorAll('.contact-info-item.-a').forEach((el, idx) => {
            setTimeout(() => el.classList.add('show'), 400 + idx * 220);
        });
    }
});

// Crops & Seeds Information (Slider)
const slidesData = [
  {
    img: "img/wheat-crop.jpg",
    title: "Wheat Cultivation",
    desc: "A staple food crop, thrives in temperate climates. Requires well-drained loamy soil.",
    soil: "Well-drained loamy soil, pH 6.0-7.0",
    season: "Rabi (Oct-Dec planting, Mar-May harvesting)",
    fertilizer: "Nitrogen, Phosphorus, Potassium (NPK) in balanced ratios."
  },
  {img: "img/rice-crop.jpg",
    title: "Rice Cultivation",
    desc: "Primary food source for a large population, grown in flooded fields. Needs clayey soil.",
    soil: "Clayey or loamy soil with good water retention, pH 5.0-6.5",
    season: "Kharif (June-July planting, Sep-Oct harvesting)",
    fertilizer: "High Nitrogen, balanced Phosphorus and Potassium."
  },
  {
    img: "img/maize-crop.jpg",
    title: "Maize (Corn) Farming",
    desc: "Versatile crop used for food, feed, and industrial purposes. Adapts to various soils.",
    soil: "Deep, fertile, well-drained loamy soil, pH 6.0-7.5",
    season: "Kharif (June-July planting), also Rabi in some regions",
    fertilizer: "High Nitrogen, adequate Phosphorus and Potassium."
  },
  {
    img: "img/cotton-crop.jpg",
    title: "Cotton Farming",
    desc: "Important fiber crop, requires warm climate and black cotton soil.",
    soil: "Black cotton soil (regur soil), well-drained, pH 6.0-8.0",
    season: "Kharif (April-May planting, Dec-Jan harvesting)",
    fertilizer: "Nitrogen, Phosphorus, Potassium, and micronutrients like Boron."
  },
  {
    img: "img/sugarcane-crop.jpg",
    title: "Sugarcane Cultivation",
    desc: "Major cash crop for sugar production, needs hot and humid climate.",
    soil: "Deep, rich loamy soil, well-drained, pH 6.0-7.5",
    season: "Year-round, depending on region (e.g., Jan-Mar, Oct-Nov)",
    fertilizer: "High Nitrogen, moderate Phosphorus and Potassium."
  }
];

let currentSlide = 0;
let autoSwipeInterval;

function renderSlides() {
  const slider = document.getElementById('slider');
  if (!slider) return;
  slider.innerHTML = '';
  slidesData.forEach((slide, idx) => {
    const slideDiv = document.createElement('div');
    slideDiv.className = 'slide' + (idx === currentSlide ? ' active' : '');
    slideDiv.innerHTML = `
      <div class="image-side">
        <img src="${slide.img}" alt="${slide.title}">
      </div>
      <div class="data-side">
        <div class="title">${slide.title}</div>
        <div class="desc">${slide.desc}</div>
        <div class="qualifications"><b>Soil Requirements:</b> ${slide.soil}</div>
        <div class="experience"><b>Seasonal Information:</b> ${slide.season}</div>
        <div class="specialties"><b>Fertilizer Needs:</b> ${slide.fertilizer}</div>
      </div>
    `;
    slider.appendChild(slideDiv);
  });
}

function showSlide(index) {
  currentSlide = (index + slidesData.length) % slidesData.length;
  const slides = document.querySelectorAll('.slide');
  slides.forEach((slide, idx) => {
    slide.classList.toggle('active', idx === currentSlide);
  });
}

function startAutoSwipe() {
  if (autoSwipeInterval) clearInterval(autoSwipeInterval);
  autoSwipeInterval = setInterval(() => {
    showSlide(currentSlide + 1);
  }, 3500); // Increased interval for better readability
}

function nextSlide() {
  showSlide(currentSlide + 1);
  startAutoSwipe(); // Reset auto-swipe on manual interaction
}

function prevSlide() {
  showSlide(currentSlide - 1);
  startAutoSwipe(); // Reset auto-swipe on manual interaction
}

document.addEventListener('DOMContentLoaded', () => {
  renderSlides();
  showSlide(0);
  startAutoSwipe();
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  if (nextBtn) nextBtn.onclick = nextSlide;
  if (prevBtn) prevBtn.onclick = prevSlide;
});

// Farmer Product Selling Section (Farmer-Sell)
let farmProducts = []; // Array to store listed products

document.addEventListener('DOMContentLoaded', function() {
  const productListingForm = document.getElementById('productListingForm');
  const productImageInput = document.getElementById('productImage');
  const imagePreview = document.getElementById('imagePreview');
  const analysisResult = document.getElementById('analysisResult');
  const listingMsg = document.getElementById('listingMsg');

  if (productListingForm) {
    productImageInput.addEventListener('change', function() {
      const file = this.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          imagePreview.innerHTML = `<img src="${e.target.result}" alt="Product Image Preview">`;
          analyzeProductImage(e.target.result); // Simulate AI analysis
        };
        reader.readAsDataURL(file);
      } else {
        imagePreview.innerHTML = '';
        analysisResult.value = 'Upload image for analysis...';
      }
    });

    productListingForm.addEventListener('submit', function(event) {
      event.preventDefault();

      const productName = document.getElementById('productName').value.trim();
      const productType = document.getElementById('productType').value;
      const productQuantity = parseFloat(document.getElementById('productQuantity').value);
      const quantityUnit = document.getElementById('quantityUnit').value;
      const productPrice = parseFloat(document.getElementById('productPrice').value);
      const productLocation = document.getElementById('productLocation').value.trim();
      const farmerContact = document.getElementById('farmerContact').value.trim();
      const confirmListing = document.getElementById('confirmListing').checked;
      const productImageBase64 = imagePreview.querySelector('img') ? imagePreview.querySelector('img').src : '';

      if (productName && productType && productQuantity && productPrice && productLocation && farmerContact && confirmListing && productImageBase64) {
        const newProduct = {
          id: Date.now(), // Unique ID for the product
          image: productImageBase64,
          name: productName,
          type: productType,
          quantity: productQuantity,
          unit: quantityUnit,
          price: productPrice,
          location: productLocation,
          contact: farmerContact,
          analysis: analysisResult.value // Store the analysis result
        };

        farmProducts.push(newProduct);
        renderProductGrid(farmProducts); // Update the product display grid
        listingMsg.innerText = `"${productName}" listed successfully!`;
        productListingForm.reset();
        imagePreview.innerHTML = '';
        analysisResult.value = 'Upload image for analysis...';
        
        // Optional: Scroll to the listed products section
        document.getElementById('marketplaceGrid').scrollIntoView({ behavior: 'smooth' });

      } else {
        listingMsg.innerText = "Please fill in all required fields and confirm listing.";
        listingMsg.style.color = 'red';
      }
    });
  }
});

function analyzeProductImage(imageData) {
  const analysisResult = document.getElementById('analysisResult');
  const productType = document.getElementById('productType').value; // Get selected type from dropdown

  // Simulate AI analysis based on selected product type
  let detectedType = productType !== "" ? productType : "Agricultural Produce";
  let analysisMessage = `Product verified: ${detectedType} detected. Quality: High.`;

  // Add some random variations for realism
  const random = Math.random();
  if (random < 0.2) {
    analysisMessage = `Product verified: ${detectedType} detected. Quality: Excellent.`;
  } else if (random > 0.8) {
    analysisMessage = `Product verified: ${detectedType} detected. Quality: Good.`;
  }

  analysisResult.value = analysisMessage;
}

function renderProductGrid(productsToRender) {
  const marketplaceGrid = document.getElementById('marketplaceGrid');
  const marketplaceProductsGrid = document.getElementById('marketplaceProductsGrid'); // For the main marketplace section

  // Clear existing products in both grids
  if (marketplaceGrid) marketplaceGrid.innerHTML = '';
  if (marketplaceProductsGrid) marketplaceProductsGrid.innerHTML = '';

  productsToRender.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card'; // Use a new class for product cards

    productCard.innerHTML = `
      <div class="product-carousel">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="product-bottom-content">
        <div class="product-title">${product.name} (${product.type})</div>
        <div class="product-desc">Quantity: ${product.quantity} ${product.unit}</div>
        <div class="product-price">₹${product.price} / ${product.unit}</div>
        <div class="product-location">Location: ${product.location}</div>
        <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    `;
    if (marketplaceGrid) marketplaceGrid.appendChild(productCard.cloneNode(true)); // Add to farmer-sell section
    if (marketplaceProductsGrid) marketplaceProductsGrid.appendChild(productCard); // Add to main marketplace section
  });
}

// Cart functionality (adapted from original)
let cart = [];

function addToCart(productId) {
  const productToAdd = farmProducts.find(p => p.id === productId);
  if (productToAdd) {
    cart.push(productToAdd);
    updateCartBadge();
    renderCart();
    alert(`${productToAdd.name} added to cart!`);
  }
}

function removeFromCart(cartIdx) {
  cart.splice(cartIdx, 1);
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  badge.textContent = cart.length;
  badge.style.display = cart.length > 0 ? 'inline-block' : 'none';
}

function renderCart() {
  const cartDiv = document.getElementById('cartItems');
  const cartTotalDiv = document.getElementById('cartTotal');
  cartDiv.innerHTML = '';
  if (cart.length === 0) {
    cartDiv.innerHTML = '<p>Your cart is empty.</p>';
    cartTotalDiv.textContent = '';
    return;
  }
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price;
    const row = document.createElement('div');
    row.className = 'cart-item-row';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-item-image">
      <span class="cart-item-title">${item.name} (${item.quantity} ${item.unit})</span>
      <span class="cart-item-price">₹${item.price}</span>
      <button class="cart-item-delete" onclick="removeFromCart(${i})">&#128465;</button>
    `;
    cartDiv.appendChild(row);
  });
  cartTotalDiv.textContent = 'Total: ₹' + total.toFixed(2);
}

// Marketplace search and filter (adapted from original medicine search)
function filterProducts() {
  const searchValue = document.getElementById('productSearch').value.trim().toLowerCase();
  const filtered = farmProducts.filter(product =>
    product.name.toLowerCase().includes(searchValue) ||
    product.type.toLowerCase().includes(searchValue) ||
    product.location.toLowerCase().includes(searchValue)
  );
  renderProductGrid(filtered);
}

// Weather Forecast Section (Placeholder)
function displayWeatherForecast() {
  const currentTemp = document.getElementById('currentTemp');
  const currentCondition = document.getElementById('currentCondition');
  const currentHumidity = document.getElementById('currentHumidity');
  const rainfallToday = document.getElementById('rainfallToday');
  const rainfallWeek = document.getElementById('rainfallWeek');
  const windSpeed = document.getElementById('windSpeed');
  const soilMoisture = document.getElementById('soilMoisture');

  // Simulate API call delay
  setTimeout(() => {
    currentTemp.textContent = `Temperature: ${Math.floor(Math.random() * 15) + 20}°C`; // 20-35°C
    const conditions = ['Sunny', 'Partly Cloudy', 'Light Rain', 'Cloudy'];
    currentCondition.textContent = `Condition: ${conditions[Math.floor(Math.random() * conditions.length)]}`;
    currentHumidity.textContent = `Humidity: ${Math.floor(Math.random() * 40) + 50}%`; // 50-90%
    rainfallToday.textContent = `Today: ${Math.floor(Math.random() * 10)} mm`; // 0-9 mm
    rainfallWeek.textContent = `Next 7 Days: ${Math.floor(Math.random() * 50) + 10} mm`; // 10-60 mm
    windSpeed.textContent = `Wind Speed: ${Math.floor(Math.random() * 15) + 5} km/h`; // 5-20 km/h
    soilMoisture.textContent = `Soil Moisture: ${Math.floor(Math.random() * 40) + 30}%`; // 30-70%
  }, 1000);
}

// Market Price Dashboard (Placeholder)
const marketPricesData = {
    wheat: {
        delhi: { min: 2000, max: 2200, modal: 2100, date: '2024-07-20' },
        mumbai: { min: 2100, max: 2300, modal: 2200, date: '2024-07-20' },
        bengaluru: { min: 2200, max: 2400, modal: 2300, date: '2024-07-20' },
        hyderabad: { min: 2050, max: 2250, modal: 2150, date: '2024-07-20' }
    },
    rice: {
        delhi: { min: 3000, max: 3500, modal: 3250, date: '2024-07-20' },
        mumbai: { min: 3100, max: 3600, modal: 3350, date: '2024-07-20' },
        bengaluru: { min: 3200, max: 3700, modal: 3450, date: '2024-07-20' },
        hyderabad: { min: 3050, max: 3550, modal: 3300, date: '2024-07-20' }
    },
    maize: {
        delhi: { min: 1800, max: 2000, modal: 1900, date: '2024-07-20' },
        mumbai: { min: 1850, max: 2050, modal: 1950, date: '2024-07-20' },
        bengaluru: { min: 1900, max: 2100, modal: 2000, date: '2024-07-20' },
        hyderabad: { min: 1820, max: 2020, modal: 1920, date: '2024-07-20' }
    },
    potato: {
        delhi: { min: 1500, max: 1700, modal: 1600, date: '2024-07-20' },
        mumbai: { min: 1550, max: 1750, modal: 1650, date: '2024-07-20' },
        bengaluru: { min: 1600, max: 1800, modal: 1700, date: '2024-07-20' },
        hyderabad: { min: 1520, max: 1720, modal: 1620, date: '2024-07-20' }
    },
    onion: {
        delhi: { min: 1200, max: 1400, modal: 1300, date: '2024-07-20' },
        mumbai: { min: 1250, max: 1450, modal: 1350, date: '2024-07-20' },
        bengaluru: { min: 1300, max: 1500, modal: 1400, date: '2024-07-20' },
        hyderabad: { min: 1220, max: 1420, modal: 1320, date: '2024-07-20' }
    }
};

function renderMarketPrices() {
    const cropSelect = document.getElementById('cropSelect');
    const locationSelect = document.getElementById('locationSelect');
    const priceTableBody = document.getElementById('priceTableBody');

    // Set default values if not already set
    if (!cropSelect.value) cropSelect.value = 'wheat';
    if (!locationSelect.value) locationSelect.value = 'delhi';

    function updateTable() {
        const selectedCrop = cropSelect.value;
        const selectedLocation = locationSelect.value;
        const data = marketPricesData[selectedCrop][selectedLocation];

        priceTableBody.innerHTML = `
            <tr>
                <td>${selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1)}</td>
                <td>Standard</td>
                <td>${data.min}</td>
                <td>${data.max}</td>
                <td>${data.modal}</td>
                <td>${data.date}</td>
            </tr>
        `;
    }

    cropSelect.addEventListener('change', updateTable);
    locationSelect.addEventListener('change', updateTable);

    updateTable(); // Initial render
}

