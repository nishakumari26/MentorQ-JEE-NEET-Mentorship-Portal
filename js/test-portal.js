document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    const token = localStorage.getItem('mentorq_token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // Load available tests
    try {
        const tests = await mockApi('/tests');
        renderTests(tests);
    } catch (error) {
        console.error('Failed to load tests:', error);
        showAlert('Failed to load tests', 'error');
    }

    // Test category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            const category = this.value;
            filterTests(category);
        });
    }
});

async function mockApi(endpoint) {
    console.log(`Mock API call: GET ${endpoint}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (endpoint === '/tests') {
        return [
            {
                id: 1,
                title: 'JEE Advanced Mock Test #1',
                subject: 'Physics',
                duration: 180,
                questions: 60,
                marks: 240,
                isPremium: false
            },
            {
                id: 2,
                title: 'NEET Biology Full Syllabus Test',
                subject: 'Biology',
                duration: 180,
                questions: 90,
                marks: 360,
                isPremium: true
            },
            {
                id: 3,
                title: 'JEE Main Chemistry Practice',
                subject: 'Chemistry',
                duration: 90,
                questions: 30,
                marks: 120,
                isPremium: false
            }
        ];
    }
    return [];
}

function renderTests(tests) {
    const testsContainer = document.getElementById('testsContainer');
    if (!testsContainer) return;

    if (tests && tests.length > 0) {
        testsContainer.innerHTML = tests.map(test => `
            <div class="test-card ${test.isPremium ? 'premium' : ''}">
                <div class="test-header">
                    <h3>${test.title}</h3>
                    <span class="test-category ${test.subject.toLowerCase()}">${test.subject}</span>
                </div>
                <div class="test-details">
                    <p><i class="fas fa-clock"></i> ${test.duration} mins</p>
                    <p><i class="fas fa-question-circle"></i> ${test.questions} questions</p>
                    <p><i class="fas fa-star"></i> ${test.marks} marks</p>
                </div>
                <div class="test-actions">
                    ${test.isPremium ? 
                        '<span class="premium-badge">Premium</span>' : 
                        '<button class="btn btn-primary start-test" data-id="${test.id}">Start Test</button>'
                    }
                </div>
            </div>
        `).join('');

        // Add event listeners to start buttons
        document.querySelectorAll('.start-test').forEach(button => {
            button.addEventListener('click', function() {
                const testId = this.getAttribute('data-id');
                startTest(testId);
            });
        });
    } else {
        testsContainer.innerHTML = '<p class="no-tests">No tests available at the moment</p>';
    }
}

function filterTests(category) {
    const testCards = document.querySelectorAll('.test-card');
    
    testCards.forEach(card => {
        if (category === 'all' || card.querySelector('.test-category').textContent === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function startTest(testId) {
    // In a real app, this would redirect to the test interface
    alert(`Starting test ${testId} (mock functionality)`);
    // window.location.href = `test.html?id=${testId}`;
}
document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    const token = localStorage.getItem('mentorq_token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // Load available tests
    try {
        const tests = await mockApi('/tests');
        renderTests(tests);
    } catch (error) {
        console.error('Failed to load tests:', error);
        showAlert('Failed to load tests', 'error');
    }

    // Test category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', function() {
            const category = this.value;
            filterTests(category);
        });
    }

    // Difficulty filter
    const difficultyFilter = document.getElementById('difficultyFilter');
    if (difficultyFilter) {
        difficultyFilter.addEventListener('change', function() {
            const difficulty = this.value;
            filterTestsByDifficulty(difficulty);
        });
    }

    // Search functionality
    const testSearch = document.getElementById('testSearch');
    if (testSearch) {
        testSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            searchTests(searchTerm);
        });
    }

    // Category tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter tests
            filterTestsByCategory(category);
        });
    });

    // Start test buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('start-test')) {
            const testCard = e.target.closest('.test-card');
            const testId = testCard ? testCard.getAttribute('data-id') : null;
            startTest(testId);
        }
    });
});

async function mockApi(endpoint) {
    console.log(`Mock API call: GET ${endpoint}`);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (endpoint === '/tests') {
        return [
            {
                id: 1,
                title: 'JEE Advanced Mock Test #1',
                subject: 'Physics',
                duration: 180,
                questions: 60,
                marks: 240,
                difficulty: 'Hard',
                category: 'mock',
                isPremium: false
            },
            {
                id: 2,
                title: 'NEET Biology Full Syllabus Test',
                subject: 'Biology',
                duration: 180,
                questions: 90,
                marks: 360,
                difficulty: 'Hard',
                category: 'full',
                isPremium: true
            },
            {
                id: 3,
                title: 'JEE Main Chemistry Practice',
                subject: 'Chemistry',
                duration: 90,
                questions: 30,
                marks: 120,
                difficulty: 'Medium',
                category: 'chapter',
                isPremium: false
            },
            {
                id: 4,
                title: 'JEE Main 2023 Physics Paper',
                subject: 'Physics',
                duration: 180,
                questions: 30,
                marks: 120,
                difficulty: 'Medium',
                category: 'previous',
                isPremium: false
            },
            {
                id: 5,
                title: 'Thermodynamics Chapter Test',
                subject: 'Physics',
                duration: 60,
                questions: 20,
                marks: 80,
                difficulty: 'Easy',
                category: 'chapter',
                isPremium: false
            }
        ];
    } else if (endpoint === '/mentors') {
        return [
            {
                id: 1,
                name: 'Dr. Amit Kumar',
                subject: 'Physics',
                qualification: 'IIT Delhi',
                experience: 10,
                rating: 5,
                reviews: 42,
                avatar: 'mentor1.jpg'
            },
            {
                id: 2,
                name: 'Dr. Priya Sharma',
                subject: 'Chemistry',
                qualification: 'IIT Bombay',
                experience: 8,
                rating: 4,
                reviews: 35,
                avatar: 'mentor2.jpg'
            },
            {
                id: 3,
                name: 'Prof. Rajesh Patel',
                subject: 'Mathematics',
                qualification: 'IIT Kanpur',
                experience: 12,
                rating: 5,
                reviews: 58,
                avatar: 'mentor3.jpg'
            }
        ];
    }
    return [];
}

function renderTests(tests) {
    const testsContainer = document.getElementById('testsContainer');
    if (!testsContainer) return;

    if (tests && tests.length > 0) {
        testsContainer.innerHTML = tests.map(test => `
            <div class="test-card" data-id="${test.id}" data-category="${test.category}" data-subject="${test.subject}" data-difficulty="${test.difficulty}">
                <div class="test-header">
                    <h3>${test.title}</h3>
                    <span class="test-category ${test.subject.toLowerCase()}">${test.subject}</span>
                    <span class="test-difficulty ${test.difficulty.toLowerCase()}">${test.difficulty}</span>
                </div>
                <div class="test-details">
                    <p><i class="fas fa-clock"></i> ${test.duration} mins</p>
                    <p><i class="fas fa-question-circle"></i> ${test.questions} questions</p>
                    <p><i class="fas fa-star"></i> ${test.marks} marks</p>
                </div>
                <div class="test-actions">
                    ${test.isPremium ? 
                        '<span class="premium-badge">Premium</span>' : 
                        '<button class="btn btn-primary start-test">Start Test</button>'
                    }
                </div>
            </div>
        `).join('');
    } else {
        testsContainer.innerHTML = '<p class="no-tests">No tests available at the moment</p>';
    }
}

function filterTests(category) {
    const testCards = document.querySelectorAll('.test-card');
    const activeCategoryTab = document.querySelector('.category-tab.active').getAttribute('data-category');
    
    testCards.forEach(card => {
        const cardSubject = card.getAttribute('data-subject');
        const cardCategory = card.getAttribute('data-category');
        
        const subjectMatch = category === 'all' || cardSubject === category;
        const categoryMatch = activeCategoryTab === 'all' || cardCategory === activeCategoryTab;
        
        if (subjectMatch && categoryMatch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterTestsByDifficulty(difficulty) {
    const testCards = document.querySelectorAll('.test-card');
    
    testCards.forEach(card => {
        const cardDifficulty = card.getAttribute('data-difficulty');
        
        if (difficulty === 'all' || cardDifficulty === difficulty) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterTestsByCategory(category) {
    const testCards = document.querySelectorAll('.test-card');
    const activeSubjectFilter = document.getElementById('categoryFilter').value;
    
    testCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const cardSubject = card.getAttribute('data-subject');
        
        const categoryMatch = category === 'all' || cardCategory === category;
        const subjectMatch = activeSubjectFilter === 'all' || cardSubject === activeSubjectFilter;
        
        if (categoryMatch && subjectMatch) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function searchTests(term) {
    const testCards = document.querySelectorAll('.test-card');
    
    testCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(term)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function startTest(testId) {
    // In a real app, this would redirect to the test interface
    alert(`Starting test ${testId} (mock functionality)`);
    // window.location.href = `test.html?id=${testId}`;
}