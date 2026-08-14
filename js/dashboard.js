document.addEventListener('DOMContentLoaded', async function() {
    // Check authentication
    const token = localStorage.getItem('mentorq_token');
    if (!token) {
        window.location.href = '../login.html';
        return;
    }

    // Load user data
    try {
        const userData = await mockApi('/auth/user');
        document.getElementById('username').textContent = userData.user.name;
        document.getElementById('userrole').textContent = userData.user.role.charAt(0).toUpperCase() + userData.user.role.slice(1);
        document.getElementById('greetingName').textContent = userData.user.name;
    } catch (error) {
        console.error('Failed to load user data:', error);
        showAlert('Failed to load user data', 'error');
    }

    // Load dashboard stats
    try {
        const stats = await mockApi('/dashboard/stats');
        renderDashboardStats(stats);
    } catch (error) {
        console.error('Failed to load dashboard data:', error);
        showAlert('Failed to load dashboard data', 'error');
    }

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('mentorq_token');
        window.location.href = '../index.html';
    });

    // Join session buttons
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('join-btn')) {
            const sessionId = e.target.getAttribute('data-id');
            alert(`Joining session ${sessionId} (mock functionality)`);
        }
    });
});

function renderDashboardStats(stats) {
    // Update stats grid
    const statsContainer = document.getElementById('statsContainer');
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-book"></i>
                </div>
                <div class="stat-info">
                    <h3>${stats.testsTaken}</h3>
                    <p>Tests Taken</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="stat-info">
                    <h3>${stats.averageScore}%</h3>
                    <p>Average Score</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-user-tie"></i>
                </div>
                <div class="stat-info">
                    <h3>${stats.mentorSessions}</h3>
                    <p>Mentor Sessions</p>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-medal"></i>
                </div>
                <div class="stat-info">
                    <h3>${stats.rank}</h3>
                    <p>Current Rank</p>
                </div>
            </div>
        `;
    }

    // Update recent tests
    const recentTests = document.getElementById('recentTests');
    if (recentTests) {
        if (stats.recentTests && stats.recentTests.length > 0) {
            recentTests.innerHTML = stats.recentTests.map(test => `
                <div class="test-item">
                    <div class="test-info">
                        <h4>${test.testName}</h4>
                        <p>${test.subject} • ${test.date}</p>
                    </div>
                    <div class="test-score ${getScoreClass(test.score)}">
                        ${test.score}%
                    </div>
                </div>
            `).join('');
        } else {
            recentTests.innerHTML = '<p class="no-data">No recent tests found</p>';
        }
    }

    // Update upcoming sessions
    const upcomingSessions = document.getElementById('upcomingSessions');
    if (upcomingSessions) {
        if (stats.upcomingSessions && stats.upcomingSessions.length > 0) {
            upcomingSessions.innerHTML = stats.upcomingSessions.map(session => `
                <div class="session-item">
                    <div class="session-info">
                        <h4>Session with ${session.mentor}</h4>
                        <p>${session.date} • ${session.time}</p>
                    </div>
                    <button class="btn btn-primary join-btn" data-id="${session.id}">
                        Join
                    </button>
                </div>
            `).join('');
        } else {
            upcomingSessions.innerHTML = '<p class="no-data">No upcoming sessions</p>';
        }
    }
}

function getScoreClass(score) {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
}
// Mentorship Page Functionality
if (document.querySelector('.mentorship-container')) {
    document.addEventListener('DOMContentLoaded', async function() {
        try {
            const mentors = await mockApi('/mentors');
            renderMentors(mentors);
        } catch (error) {
            console.error('Failed to load mentors:', error);
            showAlert('Failed to load mentors', 'error');
        }
    });

    function renderMentors(mentors) {
        const mentorsList = document.getElementById('mentorsList');
        if (!mentorsList) return;

        if (mentors && mentors.length > 0) {
            mentorsList.innerHTML = mentors.map(mentor => `
                <div class="mentor-card">
                    <div class="mentor-info">
                        <div class="mentor-avatar">
                            <img src="../images/${mentor.avatar || 'mentor-default.jpg'}" alt="${mentor.name}">
                        </div>
                        <div class="mentor-details">
                            <h3>${mentor.name}</h3>
                            <p class="mentor-subject">${mentor.subject} Mentor | ${mentor.qualification}</p>
                            <p class="mentor-bio">${mentor.experience} years experience</p>
                            <div class="mentor-rating">
                                <span class="stars">${'★'.repeat(mentor.rating)}${'☆'.repeat(5 - mentor.rating)}</span>
                                <span class="rating-count">(${mentor.reviews} reviews)</span>
                            </div>
                        </div>
                    </div>
                    <div class="mentor-actions">
                        <button class="btn btn-primary request-mentor-btn" data-id="${mentor.id}">
                            <i class="fas fa-user-plus"></i> Request Mentorship
                        </button>
                        <button class="btn btn-outline view-profile-btn" data-id="${mentor.id}">
                            <i class="fas fa-eye"></i> View Profile
                        </button>
                    </div>
                </div>
            `).join('');

            // Add event listeners to buttons
            document.querySelectorAll('.request-mentor-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const mentorId = this.getAttribute('data-id');
                    requestMentorship(mentorId);
                });
            });

            document.querySelectorAll('.view-profile-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const mentorId = this.getAttribute('data-id');
                    viewMentorProfile(mentorId);
                });
            });
        } else {
            mentorsList.innerHTML = '<p class="no-data">No mentors available at the moment</p>';
        }
    }

    function requestMentorship(mentorId) {
        alert(`Request sent to mentor ${mentorId} (mock functionality)`);
    }

    function viewMentorProfile(mentorId) {
        alert(`Viewing profile of mentor ${mentorId} (mock functionality)`);
    }
}

// Profile Page Functionality
if (document.querySelector('.profile-container')) {
    document.addEventListener('DOMContentLoaded', function() {
        // Tab switching
        const tabBtns = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and contents
                tabBtns.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                this.classList.add('active');
                document.getElementById(`${tabId}-tab`).classList.add('active');
            });
        });

        // Form submissions
        const forms = document.querySelectorAll('form');
        forms.forEach(form => {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                showAlert('Changes saved successfully!', 'success');
            });
        });

        // Change avatar button
        const changeAvatarBtn = document.querySelector('.change-avatar-btn');
        if (changeAvatarBtn) {
            changeAvatarBtn.addEventListener('click', function() {
                alert('Avatar change functionality would go here');
            });
        }
    });
}