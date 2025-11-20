// Business Plan Data
const businessPlanData = {
    executiveSummary: {
        concept: "A Tunisian e-learning marketplace connecting professional instructors with students seeking career-focused skills, delivered in Tunisian Arabic (Derja). Platform operates on a tiered commission model (30%→25%→19%) from courses priced 250-1,000 TND.",
        opportunity: "Tunisia's GDP per capita is 4,039 USD (2025), with mobile payments surging 41.7% in 2025. Traditional training centers charge 2,000-5,000 TND, creating demand for affordable, accessible alternatives delivered in native language.",
        financial: {
            startup: "3,000 TND",
            revenue: "630,000 TND",
            profit: "550,000 TND",
            margin: "87%",
            breakeven: "6 months"
        },
        advantages: [
            "Derja-first content (only platform for professional skills in Tunisian Arabic)",
            "Local payment methods (mobile payment, bank transfer, cards)",
            "Career-focused curriculum (freelance-ready skills vs academic theory)",
            "Affordable pricing (50-80% cheaper than training centers)",
            "Production support (in-house studio for course creation)"
        ]
    },

    company: {
        mission: "Democratize professional skills education in Tunisia by providing accessible, high-quality, Derja-delivered courses that empower students to build freelance careers and secure employment in the digital economy.",
        values: [
            "Accessibility: Education in native language at affordable prices",
            "Quality: Expert-reviewed courses with minimum standards",
            "Community: Instructor-student connection through support",
            "Transparency: Clear pricing, honest marketing, fair revenue sharing"
        ],
        businessModel: {
            tier1: "Students 1-300: 30% commission (instructors keep 70%)",
            tier2: "Students 301-1,000: 25% commission (instructors keep 75%)",
            tier3: "Students 1,000+: 19% commission (instructors keep 81%)",
            secondary: "Studio production services: 100 TND per session + editing fees"
        },
        assets: [
            "Professional recording studio with full equipment",
            "VPS KVM 4 on Hostinger (hosting infrastructure)",
            "Marketing team with full equipment (in-house)",
            "Team member with social media following",
            "MERN stack development expertise (in-house)"
        ]
    },

    market: {
        competitors: [
            {
                name: "Abajim",
                focus: "Primary/secondary school",
                pricing: "Unknown",
                language: "Arabic/French",
                advantage: "Different segment (professional adults)"
            },
            {
                name: "Udemy",
                focus: "General skills",
                pricing: "20-50 TND (sales)",
                language: "English",
                advantage: "Derja content, higher quality"
            },
            {
                name: "Coursera",
                focus: "Academic courses",
                pricing: "50-200 TND/month",
                language: "English",
                advantage: "One-time payment, practical"
            },
            {
                name: "Training Centers",
                focus: "In-person bootcamps",
                pricing: "2,000-5,000 TND",
                language: "French/Arabic",
                advantage: "75-90% cost savings"
            },
            {
                name: "Edraak",
                focus: "Arabic MOOC",
                pricing: "Free",
                language: "Modern Standard Arabic",
                advantage: "Derja comprehension, paid model"
            }
        ]
    },

    products: {
        studentFeatures: [
            "Course catalog searchable by category",
            "Multiple payment options (cards, mobile, bank transfer)",
            "Flexible pricing: 1-month or 3-month (51% discount)",
            "Pre-recorded videos in Derja with resources",
            "Course completion certificates",
            "Per-course chat discussion with instructor",
            "Progress tracking and quizzes",
            "Support ticketing system"
        ],
        instructorFeatures: [
            "Course upload interface (video, PDFs, quizzes)",
            "Analytics dashboard (enrollments, revenue, engagement)",
            "Course communication tools (chat with students)",
            "Monthly payouts (real-time withdrawal option)",
            "Performance incentives and featured placements",
            "Tiered commission reduction as sales scale",
            "Marketing support for high-performing courses"
        ],
        courses: [
            {
                category: "Graphic Design",
                title: "Adobe Photoshop Mastery",
                duration: "15-20 hours"
            },
            {
                category: "Graphic Design",
                title: "Adobe Illustrator Complete",
                duration: "15-20 hours"
            },
            {
                category: "Graphic Design",
                title: "Graphic Design Fundamentals",
                duration: "20-25 hours"
            },
            {
                category: "Video Production",
                title: "Adobe Premiere Pro Video Editing",
                duration: "20-25 hours"
            },
            {
                category: "Video Production",
                title: "Adobe After Effects Motion Graphics",
                duration: "25-30 hours"
            },
            {
                category: "Video Production",
                title: "DaVinci Resolve Complete",
                duration: "25-30 hours"
            },
            {
                category: "Web/App Design",
                title: "UI/UX Design: Research to Prototype",
                duration: "20-25 hours"
            },
            {
                category: "Programming",
                title: "Web Development Basics (HTML/CSS/JS/PHP/SQL)",
                duration: "30-40 hours"
            },
            {
                category: "Programming",
                title: "MERN Stack Development Bootcamp",
                duration: "40-50 hours"
            },
            {
                category: "Business/Finance",
                title: "Trading Masterclass (Crypto/Stocks/Forex)",
                duration: "20-30 hours"
            }
        ],
        extraServices: [
            {
                title: "Professional Studio Shooting",
                price: "100 TND per session",
                description: "Studio space, lighting, audio equipment, camera, and professional filming"
            },
            {
                title: "Video Editing Services",
                price: "500-2,000 TND",
                description: "Custom pricing based on course length, complexity, and instructor budget"
            },
            {
                title: "Course Builder Support",
                price: "Bundled with production",
                description: "Guidance on curriculum design, lesson structure, and quiz creation"
            },
            {
                title: "Featured Course Placement",
                price: "200 TND/month",
                description: "Homepage featuring to drive more enrollments"
            },
            {
                title: "Social Media Promotion",
                price: "500 TND",
                description: "Instagram/Facebook content creation and ad campaign"
            }
        ]
    },

    marketing: {
        phases: [
            {
                title: "Month 1-2: Instructor Recruitment",
                goal: "20 qualified instructors",
                tactics: [
                    "Personal network outreach (target: 5 instructors)",
                    "Social media organic content (target: 10 instructors)",
                    "Meta ads 500 TND budget (target: 5 instructors)",
                    "Cold email campaign to 100 professionals",
                    "Training center partnerships (3-5 centers)"
                ]
            },
            {
                title: "Month 3: Launch",
                goal: "300-500 enrollments",
                tactics: [
                    "Waitlist campaign: 1,000 signups with 20% discount",
                    "Influencer marketing: Team member + 3-5 micro-influencers",
                    "Meta ads 500 TND targeting students/freelancers",
                    "Launch promotion: 20% discount first 500 students",
                    "Press outreach to Tunisian tech blogs"
                ]
            },
            {
                title: "Months 4-6: Growth",
                goal: "1,500 total enrollments",
                tactics: [
                    "Monthly ad budget: 250 TND Meta/Google Ads",
                    "SEO content: 2 blog posts per week",
                    "Referral program: 10% discount for referrals",
                    "University partnerships for lead generation",
                    "Instructor-led marketing campaigns"
                ]
            },
            {
                title: "Months 7-12: Scaling",
                goal: "6,000 total enrollments",
                tactics: [
                    "Scale ads to 400-500 TND/month based on ROI",
                    "Launch YouTube channel with previews",
                    "Host physical freelancer meetup in Tunis",
                    "PR campaign for media features",
                    "Alumni job board for graduates"
                ]
            }
        ]
    },

    team: [
        {
            name: "Founder 1 - CEO",
            role: "Operations & Strategy",
            icon: "👨‍💼",
            description: "Business strategy, partnerships, P&L management. Founded Redix Digital Solutions with digital marketing expertise."
        },
        {
            name: "Founder 2 - CTO",
            role: "Technical Development",
            icon: "👨‍💻",
            description: "Platform architecture, MERN stack development, technical scalability, security, and infrastructure management."
        },
        {
            name: "Founder 3 - CMO",
            role: "Growth & Marketing",
            icon: "📱",
            description: "Social media marketing, influencer relations, content creation, student acquisition, and brand building."
        },
        {
            name: "Founder 4 - Creative Director",
            role: "Studio & Production",
            icon: "🎬",
            description: "Video production, instructor support, course quality review, studio operations, and content creation."
        }
    ],

    financial: {
        startupCosts: [
            { item: "Studio decoration (acoustics, backdrop)", amount: 600 },
            { item: "Domain + SSL certificate", amount: 200 },
            { item: "Payment gateway integration", amount: 300 },
            { item: "Marketing materials (branding, templates)", amount: 400 },
            { item: "Legal/contracts (templates)", amount: 500 },
            { item: "Contingency buffer", amount: 1000 }
        ],
        forecast: [
            {
                year: "Year 1",
                instructors: 20,
                enrollments: 6000,
                revenue: "635,500 TND",
                expenses: "85,500 TND",
                profit: "550,000 TND",
                margin: "86.5%"
            },
            {
                year: "Year 2",
                instructors: 50,
                enrollments: 15000,
                revenue: "1,590,000 TND",
                expenses: "242,000 TND",
                profit: "1,348,000 TND",
                margin: "84.8%"
            },
            {
                year: "Year 3",
                instructors: 100,
                enrollments: 30000,
                revenue: "3,030,000 TND",
                expenses: "472,000 TND",
                profit: "2,558,000 TND",
                margin: "84.4%"
            }
        ]
    },

    operations: {
        timeline: [
            {
                title: "Month 1: Foundation",
                tasks: [
                    "Project setup, database schema, authentication system",
                    "Course upload interface and video player integration",
                    "Payment gateway setup",
                    "Studio decoration complete",
                    "5 instructors in recruitment pipeline"
                ]
            },
            {
                title: "Month 2: Core Features",
                tasks: [
                    "Student dashboard and enrollment system",
                    "Instructor analytics and chat features",
                    "Ticketing system for support",
                    "MVP 80% complete",
                    "10 instructors committed"
                ]
            },
            {
                title: "Month 3: Launch",
                tasks: [
                    "Bug fixes and mobile responsiveness",
                    "Soft launch with 20 beta users",
                    "Public launch with all 10 courses",
                    "Marketing campaigns activated",
                    "300-500 students enrolled"
                ]
            },
            {
                title: "Months 4-6: Growth",
                tasks: [
                    "Reach 1,500 enrollments",
                    "Recruit 10 additional instructors",
                    "Add 3-month payment plan feature",
                    "Make first 3 hires",
                    "Implement Course of the Month"
                ]
            },
            {
                title: "Months 7-12: Scaling",
                tasks: [
                    "Achieve 6,000 total enrollments",
                    "Expand to 50 instructors, 60 courses",
                    "Upgrade hosting infrastructure",
                    "Begin mobile app development",
                    "Launch corporate training pilot"
                ]
            }
        ],
        kpis: [
            { label: "Active Instructors", target: "50 by Month 12" },
            { label: "Live Courses", target: "60 by Month 12" },
            { label: "Total Students", target: "6,000 by Month 12" },
            { label: "Completion Rate", target: "45% by Month 12" },
            { label: "Course Rating", target: "4.4/5 average" },
            { label: "CAC", target: "<25 TND by Month 12" },
            { label: "LTV:CAC Ratio", target: "24:1 by Month 12" },
            { label: "Monthly Active Users", target: "2,500 by Month 12" }
        ]
    },

    risks: [
        {
            title: "Low Instructor Adoption",
            priority: "critical",
            mitigation: "Start recruiting 3 months before launch. Offer first 100 instructors permanent 25% commission. Provide free studio services to first 5 instructors. Partner with training centers."
        },
        {
            title: "High Student Acquisition Cost",
            priority: "critical",
            mitigation: "Focus on organic growth first. Test Meta ads in small increments. Target CAC <30 TND. Build referral program early. Monitor weekly and pivot if CAC exceeds 50 TND."
        },
        {
            title: "Payment Gateway Issues",
            priority: "high",
            mitigation: "Integrate multiple payment methods from day 1. Test with 20 beta users. Provide clear instructions. Offer WhatsApp support. Add cash-on-delivery if needed."
        },
        {
            title: "Course Quality Issues",
            priority: "high",
            mitigation: "Strict pre-launch review by experts. Minimum standards: 10+ hours, 1080p video, professional audio. Offer free studio for first 10 courses. Remove courses below 3.5 stars."
        },
        {
            title: "Competitive Response",
            priority: "medium",
            mitigation: "Build instructor loyalty through progressive commissions. Create exclusive content. Move quickly to capture first 50 instructors. Emphasize local Tunisian brand."
        },
        {
            title: "Technical Scalability",
            priority: "medium",
            mitigation: "Use managed video hosting (Vimeo/Cloudflare Stream). Load test before launch. Set up monitoring alerts. Have backup VPS ready. Dev team on-call during launch."
        }
    ],

    future: [
        {
            phase: "Year 1-2",
            title: "Mobile Apps (iOS + Android)",
            description: "React Native development starting Month 10, launch by Month 15 (budget: 20,000 TND)"
        },
        {
            phase: "Year 1-2",
            title: "Gamification Features",
            description: "Badges, completion streaks, leaderboards to increase engagement and completion rates"
        },
        {
            phase: "Year 2-3",
            title: "Corporate Training (B2B)",
            description: "Sell bulk licenses to Tunisian companies for employee upskilling (40-60 TND per seat)"
        },
        {
            phase: "Year 2-3",
            title: "Subscription Model",
            description: "Monthly/annual all-access pass (299 TND/month or 2,500 TND/year) unlimited courses"
        },
        {
            phase: "Year 2-3",
            title: "Live Cohort Bootcamps",
            description: "Premium 8-12 week programs with live sessions, mentorship, job placement (2,000-3,000 TND)"
        },
        {
            phase: "Year 2-3",
            title: "Freelance Marketplace",
            description: "Job board connecting trained students with clients (10-15% commission on projects)"
        },
        {
            phase: "Year 3-5",
            title: "Algeria Launch",
            description: "Localized version with Algerian Darija content (market: 44M people)"
        },
        {
            phase: "Year 3-5",
            title: "Morocco Launch",
            description: "Moroccan Darija content targeting 37M people market"
        },
        {
            phase: "Year 3-5",
            title: "White-Label SaaS",
            description: "License platform to training centers/universities (500-1,000 TND/month per client)"
        },
        {
            phase: "Year 4-5",
            title: "Certification Partnerships",
            description: "Collaborate with Ministry or associations for employer-recognized credentials"
        },
        {
            phase: "Year 4-5",
            title: "AI Course Recommendations",
            description: "Machine learning-based personalized course suggestions and adaptive quizzes"
        },
        {
            phase: "Year 4-5",
            title: "Exit Strategy",
            description: "Acquisition by edtech platform (30-50M TND) or build as profitable lifestyle business"
        }
    ]
};