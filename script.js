// Business Plan Interactive Script

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    populateContent();
    initializeAnimations();
});

// Navigation Functions
function initializeNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Smooth scroll and close mobile menu
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }

            // Close mobile menu
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// Populate Content from Data
function populateContent() {
    populateExecutiveSummary();
    populateCompany();
    populateMarket();
    populateProducts();
    populateMarketing();
    populateTeam();
    populateFinancial();
    populateOperations();
    populateRisks();
    populateFuture();
}

// Executive Summary
function populateExecutiveSummary() {
    const data = businessPlanData.executiveSummary;

    document.getElementById('business-concept').textContent = data.concept;
    document.getElementById('market-opportunity').textContent = data.opportunity;

    // Financial snapshot
    const financialDiv = document.getElementById('financial-snapshot');
    financialDiv.innerHTML = `
        <div class="financial-items">
            <p><strong>Startup Capital:</strong> ${data.financial.startup}</p>
            <p><strong>Year 1 Revenue:</strong> ${data.financial.revenue}</p>
            <p><strong>Net Profit:</strong> ${data.financial.profit}</p>
            <p><strong>Profit Margin:</strong> ${data.financial.margin}</p>
            <p><strong>Break-Even:</strong> ${data.financial.breakeven}</p>
        </div>
    `;

    // Competitive advantages
    const advantagesList = document.getElementById('competitive-advantages');
    data.advantages.forEach(advantage => {
        const li = document.createElement('li');
        li.textContent = advantage;
        advantagesList.appendChild(li);
    });
}

// Company Description
function populateCompany() {
    const data = businessPlanData.company;

    document.getElementById('company-mission').textContent = data.mission;

    // Core values
    const valuesList = document.getElementById('core-values');
    data.values.forEach(value => {
        const li = document.createElement('li');
        li.textContent = value;
        valuesList.appendChild(li);
    });

    // Business model
    const modelDiv = document.getElementById('business-model');
    modelDiv.innerHTML = `
        <div class="model-tiers">
            <p><strong>Tier 1:</strong> ${data.businessModel.tier1}</p>
            <p><strong>Tier 2:</strong> ${data.businessModel.tier2}</p>
            <p><strong>Tier 3:</strong> ${data.businessModel.tier3}</p>
            <p><strong>Secondary:</strong> ${data.businessModel.secondary}</p>
        </div>
    `;

    // Key assets
    const assetsList = document.getElementById('key-assets');
    data.assets.forEach(asset => {
        const li = document.createElement('li');
        li.textContent = asset;
        assetsList.appendChild(li);
    });
}

// Market Analysis
function populateMarket() {
    const data = businessPlanData.market;

    // Competitive table
    const table = document.getElementById('competitive-table');
    let tableHTML = `
        <thead>
            <tr>
                <th>Competitor</th>
                <th>Focus</th>
                <th>Pricing</th>
                <th>Language</th>
                <th>Your Advantage</th>
            </tr>
        </thead>
        <tbody>
    `;

    data.competitors.forEach(competitor => {
        tableHTML += `
            <tr>
                <td><strong>${competitor.name}</strong></td>
                <td>${competitor.focus}</td>
                <td>${competitor.pricing}</td>
                <td>${competitor.language}</td>
                <td>${competitor.advantage}</td>
            </tr>
        `;
    });

    tableHTML += '</tbody>';
    table.innerHTML = tableHTML;
}

// Products & Services
function populateProducts() {
    const data = businessPlanData.products;

    // Student features
    const studentList = document.getElementById('student-features');
    data.studentFeatures.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        studentList.appendChild(li);
    });

    // Instructor features
    const instructorList = document.getElementById('instructor-features');
    data.instructorFeatures.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        instructorList.appendChild(li);
    });

    // Course catalog
    const courseGrid = document.getElementById('course-catalog');
    data.courses.forEach(course => {
        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';
        courseCard.innerHTML = `
            <div class="course-category">${course.category}</div>
            <div class="course-title">${course.title}</div>
            <div style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.5rem;">
                ${course.duration}
            </div>
        `;
        courseGrid.appendChild(courseCard);
    });

    // Extra services
    const servicesGrid = document.getElementById('extra-services');
    data.extraServices.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        serviceCard.innerHTML = `
            <div class="service-title">${service.title}</div>
            <div class="service-price">${service.price}</div>
            <div style="color: var(--text-secondary); font-size: 0.9rem;">
                ${service.description}
            </div>
        `;
        servicesGrid.appendChild(serviceCard);
    });
}

// Marketing & Sales
function populateMarketing() {
    const data = businessPlanData.marketing;
    const timeline = document.getElementById('marketing-timeline');

    data.phases.forEach((phase, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';

        const tacticsHTML = phase.tactics.map(tactic => 
            `<li style="margin-bottom: 0.5rem;">${tactic}</li>`
        ).join('');

        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-title">${phase.title}</div>
                <p style="color: var(--primary-color); font-weight: 600; margin: 0.5rem 0;">
                    Goal: ${phase.goal}
                </p>
                <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--text-secondary);">
                    ${tacticsHTML}
                </ul>
            </div>
        `;

        timeline.appendChild(timelineItem);
    });
}

// Team
function populateTeam() {
    const data = businessPlanData.team;
    const teamGrid = document.getElementById('team-grid');

    data.forEach(member => {
        const teamCard = document.createElement('div');
        teamCard.className = 'team-card';
        teamCard.innerHTML = `
            <div class="team-avatar">${member.icon}</div>
            <div class="team-name">${member.name}</div>
            <div class="team-role">${member.role}</div>
            <div class="team-description">${member.description}</div>
        `;
        teamGrid.appendChild(teamCard);
    });
}

// Financial Plan
function populateFinancial() {
    const data = businessPlanData.financial;

    // Startup costs
    const startupTable = document.getElementById('startup-costs-table');
    let startupHTML = `
        <thead>
            <tr>
                <th>Expense</th>
                <th style="text-align: right;">Amount (TND)</th>
            </tr>
        </thead>
        <tbody>
    `;

    let total = 0;
    data.startupCosts.forEach(cost => {
        startupHTML += `
            <tr>
                <td>${cost.item}</td>
                <td style="text-align: right;">${cost.amount.toLocaleString()}</td>
            </tr>
        `;
        total += cost.amount;
    });

    startupHTML += `
            <tr style="font-weight: 700; background: var(--light-bg);">
                <td>TOTAL</td>
                <td style="text-align: right;">${total.toLocaleString()} TND</td>
            </tr>
        </tbody>
    `;
    startupTable.innerHTML = startupHTML;

    // 3-Year forecast
    const forecastTable = document.getElementById('forecast-table');
    let forecastHTML = `
        <thead>
            <tr>
                <th>Year</th>
                <th>Instructors</th>
                <th>Enrollments</th>
                <th>Revenue</th>
                <th>Profit</th>
                <th>Margin</th>
            </tr>
        </thead>
        <tbody>
    `;

    data.forecast.forEach(year => {
        forecastHTML += `
            <tr>
                <td><strong>${year.year}</strong></td>
                <td>${year.instructors}</td>
                <td>${year.enrollments.toLocaleString()}</td>
                <td>${year.revenue}</td>
                <td>${year.profit}</td>
                <td>${year.margin}</td>
            </tr>
        `;
    });

    forecastHTML += '</tbody>';
    forecastTable.innerHTML = forecastHTML;
}

// Operations
function populateOperations() {
    const data = businessPlanData.operations;

    // Timeline
    const timeline = document.getElementById('operations-timeline');
    data.timeline.forEach(phase => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';

        const tasksHTML = phase.tasks.map(task => 
            `<li style="margin-bottom: 0.5rem;">${task}</li>`
        ).join('');

        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-title">${phase.title}</div>
                <ul style="margin: 1rem 0; padding-left: 1.5rem; color: var(--text-secondary);">
                    ${tasksHTML}
                </ul>
            </div>
        `;

        timeline.appendChild(timelineItem);
    });

    // KPIs
    const kpiGrid = document.getElementById('kpi-grid');
    data.kpis.forEach(kpi => {
        const kpiCard = document.createElement('div');
        kpiCard.className = 'kpi-card';
        kpiCard.innerHTML = `
            <span class="kpi-label">${kpi.label}</span>
            <span class="kpi-value">${kpi.target}</span>
        `;
        kpiGrid.appendChild(kpiCard);
    });
}

// Risk Management
function populateRisks() {
    const data = businessPlanData.risks;
    const riskGrid = document.getElementById('risk-grid');

    data.forEach(risk => {
        const riskCard = document.createElement('div');
        riskCard.className = 'risk-card';
        riskCard.innerHTML = `
            <div class="risk-header">
                <div class="risk-title">${risk.title}</div>
                <span class="risk-priority ${risk.priority}">${risk.priority}</span>
            </div>
            <div class="risk-mitigation">${risk.mitigation}</div>
        `;
        riskGrid.appendChild(riskCard);
    });
}

// Future Improvements
function populateFuture() {
    const data = businessPlanData.future;
    const futureGrid = document.getElementById('future-grid');

    data.forEach(item => {
        const futureCard = document.createElement('div');
        futureCard.className = 'future-card';
        futureCard.innerHTML = `
            <span class="future-phase">${item.phase}</span>
            <div class="future-title">${item.title}</div>
            <div class="future-description">${item.description}</div>
        `;
        futureGrid.appendChild(futureCard);
    });
}

// Animation on Scroll
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const elements = document.querySelectorAll('.card, .market-stat, .course-card, .service-card, .team-card, .kpi-card, .risk-card, .future-card');
    elements.forEach(el => observer.observe(el));
}

// Utility Functions
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Export for use in HTML
window.scrollToTop = scrollToTop;