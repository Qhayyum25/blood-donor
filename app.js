// ==========================================================================
// Mock Data
// ==========================================================================
const mockDonors = [
    { id: 1, name: "Sarah Johnson", group: "A+", location: "New York", distance: "2.5 miles away", lastDonated: "4 months ago" },
    { id: 2, name: "Michael Chen", group: "O-", location: "New York", distance: "3.1 miles away", lastDonated: "6 months ago" },
    { id: 3, name: "Emily Davis", group: "A+", location: "Brooklyn", distance: "5.0 miles away", lastDonated: "8 months ago" },
    { id: 4, name: "James Wilson", group: "B+", location: "Queens", distance: "7.2 miles away", lastDonated: "3 months ago" },
    { id: 5, name: "Robert Taylor", group: "O+", location: "New York", distance: "1.5 miles away", lastDonated: "5 months ago" },
    { id: 6, name: "Jessica Brown", group: "AB+", location: "Staten Island", distance: "12 miles away", lastDonated: "1 year ago" },
    { id: 7, name: "William Miller", group: "A-", location: "Bronx", distance: "8.4 miles away", lastDonated: "7 months ago" },
    { id: 8, name: "David Martinez", group: "O-", location: "New York", distance: "4.2 miles away", lastDonated: "11 months ago" },
    { id: 9, name: "Amanda Lee", group: "O+", location: "Boston", distance: "215 miles away", lastDonated: "2 months ago" },
    { id: 10, name: "Christopher Davis", group: "AB-", location: "New York", distance: "6.7 miles away", lastDonated: "9 months ago" }
];

// ==========================================================================
// DOM Elements
// ==========================================================================
const searchForm = document.getElementById('search-form');
const resultsContainer = document.getElementById('results-container');
const donorList = document.getElementById('donor-list');
const resultsCount = document.getElementById('results-count');
const loadingSpinner = document.getElementById('loading-spinner');
const registerForm = document.getElementById('register-form');
const registerSuccess = document.getElementById('register-success');
const navLinks = document.querySelectorAll('.nav-link');

// ==========================================================================
// Event Listeners
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {

    // Header Scroll Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.glass-header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.08)';
            header.style.padding = '10px 0';
        } else {
            header.style.boxShadow = 'none';
            header.style.padding = '15px 0';
        }

        // Active Nav Link updating based on scroll position
        const sections = document.querySelectorAll('section');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Search Form Submit
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const bloodGroup = document.getElementById('blood-group').value;
            const location = document.getElementById('location').value;

            performSearch(bloodGroup, location);
        });
    }

    // Register Form Submit
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // In a real app, this would send data to a backend
            // Here, we just show the success message
            registerForm.style.display = 'none';
            registerSuccess.classList.remove('hidden');
        });
    }
});

// ==========================================================================
// Functions
// ==========================================================================

// Smooth scrolling function
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        // Calculate header offset
        const yOffset = -80;
        const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }

    // Update active state
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
        }
    });
}

// Reset the registration form
function resetRegisterForm() {
    registerForm.reset();
    registerForm.style.display = 'block';
    registerSuccess.classList.add('hidden');
}

// Perform search with mock data
function performSearch(bloodGroup, location) {
    // Hide previous results
    resultsContainer.classList.add('hidden');

    // Show spinner
    loadingSpinner.classList.remove('hidden');

    // Simulate API call delay
    setTimeout(() => {
        // Filter mock data
        // For prototype, we do a simple includes match on location and exact on group
        const normalizedLocation = location.toLowerCase();

        const results = mockDonors.filter(donor => {
            const matchGroup = donor.group === bloodGroup;
            const matchLocation = donor.location.toLowerCase().includes(normalizedLocation) ||
                normalizedLocation.includes(donor.location.toLowerCase());

            // Prioritize matching group, if location is empty match all in group
            if (location.trim() === '') return matchGroup;
            return matchGroup && matchLocation;
        });

        displayResults(results);

        // Hide spinner, show results
        loadingSpinner.classList.add('hidden');
        resultsContainer.classList.remove('hidden');

    }, 1200); // 1.2s delay for realistic feel
}

// Render the results
function displayResults(results) {
    donorList.innerHTML = '';

    if (results.length === 0) {
        resultsCount.textContent = 'Found 0 Donors';
        donorList.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: #F8F9FA; border-radius: 16px;">
                <i class="fa-solid fa-face-frown text-muted" style="font-size: 3rem; margin-bottom: 15px;"></i>
                <h4 style="font-size: 1.2rem; color: #1D3557; margin-bottom: 10px;">No donors found nearby</h4>
                <p class="text-muted">Try expanding your search location or lowering the exact match criteria.</p>
            </div>
        `;
        return;
    }

    resultsCount.textContent = `Found ${results.length} Donor${results.length > 1 ? 's' : ''}`;

    results.forEach(donor => {
        const card = document.createElement('div');
        card.className = 'donor-card';
        card.innerHTML = `
            <div class="donor-header">
                <div class="donor-info">
                    <h4>${donor.name}</h4>
                    <div class="donor-meta">
                        <i class="fa-solid fa-location-dot"></i> ${donor.location}
                    </div>
                </div>
                <div class="blood-type-badge">${donor.group}</div>
            </div>
            
            <div style="margin-bottom: 15px;">
                <div class="donor-meta mb-2" style="margin-bottom: 8px;">
                    <i class="fa-solid fa-route" style="width: 16px;"></i> ${donor.distance}
                </div>
                <div class="donor-meta">
                    <i class="fa-solid fa-clock-rotate-left" style="width: 16px;"></i> Last donated: ${donor.lastDonated}
                </div>
            </div>
            
            <div class="contact-button">
                <button class="btn btn-outline" style="width: 100%;" onclick="contactDonor('${donor.name}')">
                    <i class="fa-regular fa-envelope"></i> Request Blood
                </button>
            </div>
        `;
        donorList.appendChild(card);
    });
}

function contactDonor(name) {
    alert(`A notification has been sent to ${name}. They will contact you shortly if they are available to donate.`);
}
