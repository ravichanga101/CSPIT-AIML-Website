export interface StudentAchievement {
    img: string;
    imgPos?: string;
    framed?: boolean;
    fallback: string;
    badge: string;
    badgeColor: string;
    name: string;
    course: string;
    desc: string;
}

/**
 * FIXED TOP 3 ACHIEVEMENTS
 * Always keep these 3 entries pinned at the top of Student Achievements.
 * Add any new achievements at the top of `recentStudentAchievements` below.
 */
export const fixedTopStudentAchievements: StudentAchievement[] = [
    {
        img: '/img/students/student24.jpg',
        fallback: '/img/photos/1.jpg',
        badge: 'Winner',
        badgeColor: '#0c2e8a',
        name: 'Tirth, Nil & Manan',
        course: 'SAMATRIX ResumeForge 2026',
        desc: 'Winner at SAMATRIX RESUMEFORGE 2026 – Resume Intelligence Hackathon, organized by Samatrix.io at CSPIT-AIML on 5th October 2026. Engineered an advanced AI-driven Resume Classification System to accurately categorize resumes into career domains.'
    },
    {
        img: '/img/students/student23.jpg',
        fallback: '/img/photos/2.jpg',
        badge: '1st Runner-Up',
        badgeColor: '#7c3aed',
        name: 'Dhairya, Krish & Mayur',
        course: 'SAMATRIX ResumeForge 2026',
        desc: 'Secured 1st Runner-Up at SAMATRIX RESUMEFORGE 2026 – Resume Intelligence Hackathon, organized by Samatrix.io at CSPIT-AIML on 5th October 2026. Developed an intelligent Resume Classification System, focusing on using AI to make resume analysis and classification more efficient.'
    },
    {
        img: '/img/students/student22.jpg',
        fallback: '/img/photos/3.jpg',
        badge: '2nd Runner-Up',
        badgeColor: '#d97706',
        name: 'Rudra, Jiya & Harshil',
        course: 'SAMATRIX ResumeForge 2026',
        desc: 'Secured Second Runner-Up at SAMATRIX ResumeForge 2026 Hackathon organized by Samatrix.io at CSPIT-AIML. Experimented with and evaluated multiple AI models to develop ResumeForge AI for classifying resumes into relevant career categories.'
    },
];

/**
 * SUBSEQUENT / NEW STUDENT ACHIEVEMENTS
 * Add new achievements at the top of this array so they appear right after the fixed top 3.
 */
export const recentStudentAchievements: StudentAchievement[] = [
    {
        img: '/img/students/student27.jpg',
        framed: true,
        fallback: '/img/photos/1.jpg',
        badge: 'Runner-Up',
        badgeColor: '#7c3aed',
        name: 'Mayur, Deep & Bhakti',
        course: 'Markup Mania Hackathon · Eye Coders Club',
        desc: 'Secured a Runner-Up (3rd Prize) finish at the Markup Mania Hackathon organized by Eye Coders Club — showcasing strong frontend craftsmanship, creativity, and collaborative problem-solving.'
    },
    {
        img: '/img/students/student25.jpg',
        imgPos: 'center',
        fallback: '/img/photos/1.jpg',
        badge: 'NPTEL Topper',
        badgeColor: '#d97706',
        name: 'Nyasia Pritesh Patel',
        course: 'B.Tech AI-ML · 4 NPTEL Courses',
        desc: 'Emerged as a topper across four NPTEL courses — ranking in the Top 1% in Cyber Security and Privacy, Top 1% in Database Management System, Top 5% in Introduction to Machine Learning, and earning an Elite certification in Artificial Intelligence: Concepts and Techniques.'
    },
    {
        img: '/img/students/student26.jpg',
        imgPos: 'center 42%',
        fallback: '/img/photos/2.jpg',
        badge: 'Mentor & Judge',
        badgeColor: '#059669',
        name: 'Anshu Trivedi',
        course: 'AI Hackathon · TOPS Technologies',
        desc: 'Transitioned from an AI learner to serving as a Mentor and Judge at an AI Hackathon held at TOPS Technologies on 20 July 2026 — reflecting the strong technical foundation, leadership, and continuous growth fostered by the Department of AI & ML, CSPIT.'
    },
    { img: '/img/students/student20.jpg', fallback: '/img/photos/1.jpg', badge: 'MathFlow AI', badgeColor: '#6366f1', name: 'AIML Students', course: 'B.Tech AI-ML', desc: 'Strong fundamentals meet effective AI education — students demonstrated outstanding performance at MathFlow AI, conducted by the Math for AI Club at CSPIT.' },
    { img: '/img/students/student21.jpg', fallback: '/img/photos/2.jpg', badge: 'Top 2%', badgeColor: '#e11d48', name: 'India AI Summit Finalists', course: 'India AI Summit 2026', desc: 'Rising as Top 2% Finalists at India AI Summit 2026, Bharat Mandapam, New Delhi — a remarkable achievement among thousands of participants across the country.' },
    { img: '/img/students/student7.jpg', fallback: '/img/photos/1.jpg', badge: '1st Prize', badgeColor: '#d97706', name: 'Tirth, Manan & Nil', course: 'B.Tech AI-ML, 2024', desc: '1st Prize winners at MathFlow AI — connecting mathematical thinking with AI, coding, and creative problem-solving at CHARUSAT.' },
    { img: '/img/students/student8.jpg', fallback: '/img/photos/2.jpg', badge: 'NEF 2025', badgeColor: '#059669', name: 'Jugal, Anshu, Jash & Devansh', course: 'B.Tech AI-ML, 2023', desc: 'Showcased "Veerdhristi: Drone System for Defensive Strategy During Combat" at NEF Innovation 2025 — AI-powered defense tech guided by Dr. Nirav Bhatt.' },
    { img: '/img/students/student9.jpg', fallback: '/img/photos/3.jpg', badge: 'NEF 2025', badgeColor: '#6366f1', name: 'Vaanimitra Team', course: 'B.Tech AI-ML, 2023', desc: 'Presented "Vaanimitra: Multilingual Interactive Tutor for Indian Languages" at NEF Innovation 2025 — making education inclusive through AI, mentored by Mr. Deep Mendha.' },
    { img: '/img/students/student10.jpg', fallback: '/img/photos/4.jpg', badge: 'NEF 2025', badgeColor: '#ea580c', name: 'TejaLens Team', course: 'B.Tech AI-ML, 2023', desc: 'Presented "TejaLens" at NEF Innovation 2025 — purpose-driven innovation designed to make a meaningful difference, mentored by Mr. Deep Mendha.' },
    { img: '/img/students/student11.jpg', fallback: '/img/photos/5.jpg', badge: 'NEF 2025', badgeColor: '#059669', name: 'Smart Trolly Team', course: 'B.Tech AI-ML, 2023', desc: 'Presented "Smart Trolly" at NEF Innovation 2025 — transforming everyday convenience through intelligent, practical AI-driven design.' },
    { img: '/img/students/student12.jpg', fallback: '/img/photos/6.jpg', badge: 'GATE', badgeColor: '#2563eb', name: 'Devarshi Dave & Kaushal Savaliya', course: 'B.Tech AI-ML, 2022–23', desc: 'GATE qualified — Devarshi Dave (22AIML007) scored 362 and Kaushal Savaliya (23AIML063) scored 395 in Computer Science.' },
    { img: '/img/students/student13.jpg', fallback: '/img/photos/7.jpg', badge: 'GATE', badgeColor: '#2563eb', name: 'Hiren, Harsh & Krushna', course: 'B.Tech AI-ML, 2022–23', desc: 'GATE qualified — Hiren Modhvadia (DA:339, CS:447), Harsh Kakadiya (DA:357, CS:355), Krushna Parmar (DA:345, CS:318).' },
    { img: '/img/students/student14.jpg', fallback: '/img/photos/8.jpg', badge: 'GATE', badgeColor: '#2563eb', name: 'Devang Dhandhukiya & Kunjalben Vala', course: 'B.Tech AI-ML, 2022–23', desc: 'GATE qualified — Devang Dhandhukiya (23AIML014) scored 635 in DA, Kunjalben Vala (22AIML058) scored 321 in DA.' },
    { img: '/img/students/student15.jpg', fallback: '/img/photos/9.jpg', badge: 'GATE', badgeColor: '#2563eb', name: 'Yash Davda & Hari Patel', course: 'B.Tech AI-ML, 2023', desc: 'GATE qualified — Yash Davda (23AIML012) scored 518 and Hari Patel (23AIML049) scored 377, reflecting discipline and consistent effort.' },
    { img: '/img/students/student16.jpg', fallback: '/img/photos/1.jpg', badge: '₹4.7L Grant', badgeColor: '#e11d48', name: 'Hasti Bhalodia & Mahi Patel', course: 'B.Tech AI-ML', desc: 'Awarded ₹4.7 Lakhs grant under MeitY Startup Hub – GENESIS Scheme\'s EiR Program in Biomedical Imaging — turning entrepreneurial vision into reality.' },
    { img: '/img/students/student17.jpg', fallback: '/img/photos/2.jpg', badge: '2nd Place', badgeColor: '#7c3aed', name: 'Team HACKICONICS', course: 'B.Tech AI-ML', desc: '2nd place at WiBD GenAI Builders Hackathon 2026 (7th Feb 2026) — showcasing innovation, teamwork, and excellence in Generative AI.' },
    { img: '/img/students/student18.jpg', fallback: '/img/photos/3.jpg', badge: '1st Place', badgeColor: '#d97706', name: 'Hriday, Anshu & Jugal', course: 'B.Tech AI-ML, 2023', desc: '1st place & ₹45,000 cash prize at Odoo Gujarat Vidyapith 24-hour Hackathon 2026 — a proud moment for CSPIT AIML, CHARUSAT.' },
    { img: '/img/students/student19.jpg', fallback: '/img/photos/4.jpg', badge: 'Winner', badgeColor: '#0c2e8a', name: 'Team Coding Chimps', course: 'B.Tech AI-ML', desc: 'Achievement at DECODE X 24hr Hackathon by N L Dalmia Institute (Feb 28 – Mar 1, 2026) — demonstrating real-world problem-solving and technical excellence.' },
    { img: '/img/students/student1.jpg', fallback: '/img/photos/2.jpg', badge: 'Winner', badgeColor: '#0c2e8a', name: 'Pankil, Neel and Sneh', course: 'B.Tech AI-ML, 2022', desc: 'Winner Maverick Effect AI Challenge 2024 — innovative ML solution for healthcare diagnostics.' },
    { img: '/img/students/student2.jpg', fallback: '/img/photos/3.jpg', badge: 'Winner', badgeColor: '#0c2e8a', name: 'AIML Girls Team', course: 'B.Tech AI-ML, 2023', desc: 'Winner of Cricket tournament at CHARUSAT Spoural competition.' },
    { img: '/img/students/student3.jpg', fallback: '/img/photos/4.jpg', badge: 'Winner', badgeColor: '#0c2e8a', name: 'Letscode', course: 'B.Tech AI-ML, 2023', desc: 'Winner CVM University Hackathon 3.0 2024 — innovative solution for Life Science and Agriculture.' },
    { img: '/img/students/student4.jpg', fallback: '/img/photos/5.jpg', badge: 'Topper', badgeColor: '#d97706', name: 'Hari, Puja and Smit', course: 'B.Tech AI-ML, 2023', desc: 'Toppers in JUL-OCT-2024 NPTEL Course "DSA using JAVA".' },
    { img: '/img/students/student5.jpg', fallback: '/img/photos/6.jpg', badge: 'Topper', badgeColor: '#d97706', name: 'Kashak and Yash', course: 'B.Tech AI-ML, 2024', desc: 'Toppers in JAN-APR-2025 NPTEL Course "Database Management System".' },
    { img: '/img/students/student6.jpg', fallback: '/img/photos/7.jpg', badge: 'Runner-up', badgeColor: '#7c3aed', name: 'Pradeep Chandravadiya', course: 'B.Tech AI-ML, 2023', desc: 'First Runner-up in Hackathon by Odoo x Amalthea at IIT Gandhinagar.' },
];

export const studentAchievements: StudentAchievement[] = [
    ...fixedTopStudentAchievements,
    ...recentStudentAchievements,
];
