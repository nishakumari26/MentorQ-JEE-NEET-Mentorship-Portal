document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }

    // Dropdown functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        const menu = dropdown.querySelector('.dropdown-menu');
        
        link.addEventListener('click', function(e) {
            e.preventDefault();
            menu.classList.toggle('show');
        });
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.classList.remove('show');
            });
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Check if user is logged in
    checkAuthState();
});

function checkAuthState() {
    const token = localStorage.getItem('mentorq_token');
    const loginBtn = document.querySelector('.btn-login');
    const navLinks = document.querySelector('.nav-links');
    
    if (token && navLinks) {
        // Replace login with dashboard link
        const loginLi = navLinks.querySelector('li:last-child');
        if (loginLi) {
            loginLi.innerHTML = `
                <a href="dashboard/" class="btn btn-primary">
                    <i class="fas fa-tachometer-alt"></i> Dashboard
                </a>
            `;
        }
    }
}

// Show alert notification
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;
    
    document.body.prepend(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// Mock API function
async function mockApi(endpoint, method = 'GET', data = null) {
    console.log(`Mock API call: ${method} ${endpoint}`);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Return mock responses based on endpoint
    switch(endpoint) {
        case '/auth/login':
            if (method === 'POST') {
                return {
                    token: 'mock_token_123',
                    user: {
                        id: 1,
                        name: 'Test User',
                        email: data ? data.email : 'test@mentorq.com',
                        role: 'student'
                    }
                };
            }
            break;
        case '/auth/register':
            if (method === 'POST') {
                return {
                    token: 'mock_token_123',
                    user: {
                        id: 2,
                        name: data.name,
                        email: data.email,
                        role: data.role || 'student'
                    }
                };
            }
            break;
        case '/auth/user':
            return {
                user: {
                    id: 1,
                    name: 'Test User',
                    email: 'test@mentorq.com',
                    role: 'student'
                }
            };
        case '/dashboard/stats':
            return {
                testsTaken: 12,
                averageScore: 85,
                mentorSessions: 3,
                rank: 24,
                recentTests: [
                    { testName: 'JEE Advanced Mock #1', subject: 'Physics', date: '2023-06-15', score: 78 },
                    { testName: 'NEET Biology Quiz', subject: 'Biology', date: '2023-06-10', score: 92 }
                ],
                upcomingSessions: [
                    { id: 1, mentor: 'Dr. Amit Kumar', date: '2023-06-20', time: '14:00 - 15:00' }
                ]
            };
        default:
            return { error: 'Endpoint not found' };
    }
}