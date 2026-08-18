/**
 * EduHub Pakistan - Data System & Storage Architecture
 * Boards, Universities, Subjects, Notes, MCQs, Past Papers, and AI Knowledge Base
 */

const BoardData = {
    provinces: {
        "Sindh": [
            "BISE Karachi", "BISE Sukkur", "BISE Hyderabad", 
            "BISE Larkana", "BISE Mirpurkhas", "BSEK", "BIEK"
        ],
        "Punjab": [
            "BISE Lahore", "BISE Rawalpindi", "BISE Multan", 
            "BISE Gujranwala", "BISE Faisalabad", "BISE Sargodha", 
            "BISE Sahiwal", "BISE Bahawalpur", "BISE D.G. Khan"
        ],
        "KPK": [
            "BISE Peshawar", "BISE Abbottabad", "BISE Mardan", 
            "BISE Swat", "BISE Kohat", "BISE Bannu", 
            "BISE D.I. Khan", "BISE Malakand"
        ],
        "Balochistan": [
            "BISE Quetta"
        ],
        "Azad Jammu & Kashmir": [
            "BISE Mirpur"
        ],
        "Federal": [
            "FBISE Islamabad"
        ]
    },
    
    // Top 20 Universities of Pakistan for Entry Test Prep
    topUniversities: [
        { name: "NUST Islamabad", test: "NET (NUST Entry Test)", category: "Engineering / CS / Business", location: "Islamabad" },
        { name: "FAST-NUCES", test: "NU Entry Test", category: "Computer Science & AI", location: "Multi-Campus" },
        { name: "GIKI Topi", test: "GIKI Admissions Test", category: "Engineering & Applied Sciences", location: "Swabi, KPK" },
        { name: "LUMS Lahore", test: "LCAT / SAT + SBASSE", category: "Business / CS / Humanities", location: "Lahore" },
        { name: "IBA Karachi", test: "IBA Aptitude Test", category: "Business, Finance & CS", location: "Karachi" },
        { name: "UET Lahore", test: "ECAT (Combined Entry Test)", category: "Engineering & Technology", location: "Lahore" },
        { name: "National MDCAT (NUMS / UHS)", test: "MDCAT Exam", category: "Medical & Dental (MBBS/BDS)", location: "Nationwide" },
        { name: "COMSATS University", test: "NTS NAT / COMSATS Test", category: "CS, IT & Engineering", location: "Islamabad & Campuses" },
        { name: "Aga Khan University (AKU)", test: "AKU Admission Test", category: "Medicine & Nursing", location: "Karachi" },
        { name: "PIEAS Islamabad", test: "PIEAS Written Test", category: "Nuclear & Systems Engineering", location: "Islamabad" },
        { name: "NUTECH Islamabad", test: "NUTECH Entry Test", category: "Technology & CS", location: "Islamabad" },
        { name: "NED University", test: "NED Entry Test", category: "Engineering & Architecture", location: "Karachi" },
        { name: "University of the Punjab (PU)", test: "PU Entry Test (PUCET)", category: "General Sciences & CS", location: "Lahore" },
        { name: "Quaid-i-Azam University (QAU)", test: "QAU Entry Test", category: "Natural & Social Sciences", location: "Islamabad" },
        { name: "Air University", test: "AU Entry Test", category: "Cyber Security, CS & Engineering", location: "Islamabad" },
        { name: "Bahria University", test: "CBT Entry Test", category: "CS, Software & Business", location: "Islamabad/Karachi" },
        { name: "Dow University (DUHS)", test: "MDCAT Sindh", category: "Medicine & Health Sciences", location: "Karachi" },
        { name: "King Edward Medical University", test: "MDCAT Punjab", category: "MBBS / Healthcare", location: "Lahore" },
        { name: "Forman Christian College (FCCU)", test: "FEAT Test", category: "Arts & Sciences", location: "Lahore" },
        { name: "UET Peshawar", test: "ETEA Engineering Test", category: "Engineering & Tech", location: "Peshawar" }
    ],

    grades: [
        { id: "9th", title: "Matric Part 1 (9th Class)", badge: "SSC-I" },
        { id: "10th", title: "Matric Part 2 (10th Class)", badge: "SSC-II" },
        { id: "11th", title: "FSc / FA Part 1 (11th Class)", badge: "HSSC-I" },
        { id: "12th", title: "FSc / FA Part 2 (12th Class)", badge: "HSSC-II" },
        { id: "entrytest", title: "University Entry Test Prep", badge: "NET/ECAT/MDCAT" }
    ],

    subjects: [
        { id: "physics", name: "Physics", icon: "fa-atom", color: "from-amber-500 to-yellow-600", chapters: 12 },
        { id: "chemistry", name: "Chemistry", icon: "fa-flask", color: "from-amber-500 to-yellow-600", chapters: 14 },
        { id: "math", name: "Mathematics", icon: "fa-square-root-variable", color: "from-amber-500 to-yellow-600", chapters: 15 },
        { id: "biology", name: "Biology", icon: "fa-dna", color: "from-amber-500 to-yellow-600", chapters: 13 },
        { id: "computer", name: "Computer Science", icon: "fa-laptop-code", color: "from-amber-500 to-yellow-600", chapters: 10 },
        { id: "english", name: "English & Verbal", icon: "fa-book-open", color: "from-amber-500 to-yellow-600", chapters: 14 },
        { id: "analytical", name: "Quantitative & Analytical", icon: "fa-brain", color: "from-amber-500 to-yellow-600", chapters: 8 }
    ]
};

// Notes Database
const NotesDatabase = [
    {
        id: "note-net-01",
        board: "NUST Islamabad",
        province: "Federal",
        grade: "entrytest",
        subject: "math",
        chapter: "NUST NET Series: Conic Sections & Calculus Formulas",
        title: "NET Math High-Yield Formulas & Shortcut Techniques",
        author: "EduHub NUST Alumni Experts",
        date: "2024-03-20",
        type: "University Entry Test Special",
        rating: 5.0,
        downloads: 28400,
        content: `
            <h3>NUST NET Mathematics: High-Yield Shortcuts</h3>
            <p><strong>1. Derivative Shortcuts for Limits:</strong> Always apply L'Hôpital's Rule when encountering $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ indeterminate forms.</p>
            <div style="background: rgba(255, 153, 0, 0.1); border-left: 4px solid #ff9900; padding: 14px; margin: 12px 0; border-radius: 6px;">
                <strong>L'Hôpital's Rule:</strong><br>
                $$\\lim_{x \\to a} \\frac{f(x)}{g(x)} = \\lim_{x \\to a} \\frac{f'(x)}{g'(x)}$$
            </div>
            <h4>2. Integration Quick Trick:</h4>
            <p>$$\\int e^{x} \\left[ f(x) + f'(x) \\right] dx = e^{x} f(x) + C$$</p>
            <h4>Frequently Tested NET Problems:</h4>
            <ol>
                <li><em>Find the radius of circle $x^2 + y^2 - 4x + 6y - 12 = 0$. (Radius $r = \\sqrt{g^2 + f^2 - c} = \\sqrt{4 + 9 + 12} = 5$).</em></li>
                <li><em>Number of subsets of a set with 5 elements is $2^5 = 32$.</em></li>
            </ol>
        `
    },
    {
        id: "note-mdcat-01",
        board: "MDCAT National",
        province: "Federal",
        grade: "entrytest",
        subject: "biology",
        chapter: "MDCAT Bio: Enzymes, Bioenergetics & Respiration",
        title: "National MDCAT Bioenergetics & Glycolysis Summary Chart",
        author: "Dr. Hamza Shah (MDCAT Topper)",
        date: "2024-03-15",
        type: "MDCAT Core Summary",
        rating: 4.9,
        downloads: 31200,
        content: `
            <h3>National MDCAT Biology: Glycolysis & Krebs Cycle</h3>
            <p>Glycolysis occurs in the <strong>cytoplasm</strong> and is an anaerobic process producing a net yield of <strong>2 ATP</strong> and <strong>2 NADH</strong> per glucose molecule.</p>
            <table style="width:100%; border-collapse: collapse; margin-top:10px;" border="1">
                <thead style="background: #1f1f1f; color: #ff9900;">
                    <tr><th style="padding:10px;">Stage</th><th style="padding:10px;">Location</th><th style="padding:10px;">ATP Yield</th></tr>
                </thead>
                <tbody>
                    <tr><td style="padding:8px;">Glycolysis</td><td style="padding:8px;">Cytosol</td><td style="padding:8px;">2 Net ATP + 2 NADH</td></tr>
                    <tr><td style="padding:8px;">Krebs Cycle</td><td style="padding:8px;">Mitochondrial Matrix</td><td style="padding:8px;">2 ATP + 6 NADH + 2 FADH₂</td></tr>
                    <tr><td style="padding:8px;">Electron Transport</td><td style="padding:8px;">Inner Mitochondrial Membrane</td><td style="padding:8px;">32 - 34 ATP</td></tr>
                </tbody>
            </table>
        `
    },
    {
        id: "note-phy-01",
        board: "BISE Lahore",
        province: "Punjab",
        grade: "9th",
        subject: "physics",
        chapter: "Chapter 1: Physical Quantities & Measurement",
        title: "Physical Quantities, Vernier Callipers & Screw Gauge Notes",
        author: "Prof. Ahmad Raza (Punjab Textbook Board)",
        date: "2024-03-10",
        type: "Complete Chapter Notes",
        rating: 4.9,
        downloads: 14200,
        content: `
            <h3>Chapter 1: Physical Quantities & Measurement</h3>
            <p><strong>1.1 Physical Quantities:</strong> All measurable quantities are called physical quantities. A physical quantity possesses at least two characteristics in common: numerical magnitude and unit.</p>
            <ul>
                <li><strong>Base Quantities:</strong> Length (m), Mass (kg), Time (s), Current (A), Temp (K), Light (cd), Amount (mol).</li>
                <li><strong>Derived Quantities:</strong> Area ($m^2$), Volume ($m^3$), Speed ($ms^{-1}$), Force ($N = kg\\cdot ms^{-2}$).</li>
            </ul>
            <h4>Important Instrument Formulas & Least Count</h4>
            <p><strong>Vernier Callipers:</strong> $\\text{Least Count} = \\frac{1\\text{ mm}}{10} = 0.1\\text{ mm} = 0.01\\text{ cm}$.</p>
            <p><strong>Screw Gauge:</strong> $\\text{Least Count} = \\frac{1\\text{ mm}}{100} = 0.01\\text{ mm} = 0.001\\text{ cm}$.</p>
        `
    },
    {
        id: "note-phy-02",
        board: "FBISE Islamabad",
        province: "Federal",
        grade: "10th",
        subject: "physics",
        chapter: "Chapter 10: Simple Harmonic Motion & Waves",
        title: "SHM, Mass Spring System & Wave Equation Derivations",
        author: "Federal Board Master Faculty",
        date: "2024-02-18",
        type: "Comprehensive Solved Notes",
        rating: 5.0,
        downloads: 18900,
        content: `
            <h3>Chapter 10: Simple Harmonic Motion and Waves</h3>
            <p>Simple Harmonic Motion (SHM) occurs when the net force is directly proportional to displacement and directed towards mean position.</p>
            <div style="background: rgba(255, 153, 0, 0.1); border-left: 3px solid #ff9900; padding: 12px; margin: 10px 0; border-radius: 4px;">
                <strong>Key Formula:</strong> $F = -k x$ (Hooke's Law)<br>
                <strong>Time Period of Mass-Spring System:</strong> $T = 2\\pi \\sqrt{\\frac{m}{k}}$<br>
                <strong>Time Period of Simple Pendulum:</strong> $T = 2\\pi \\sqrt{\\frac{L}{g}}$<br>
                <strong>Wave Equation:</strong> $v = f \\lambda$
            </div>
        `
    },
    {
        id: "note-chem-01",
        board: "BISE Karachi",
        province: "Sindh",
        grade: "11th",
        subject: "chemistry",
        chapter: "Chapter 3: Atomic Structure & Quantum Numbers",
        title: "Quantum Numbers, Pauli Exclusion & Aufbau Principle",
        author: "Prof. Tariq Mahmood (Sindh Textbook Board)",
        date: "2024-03-01",
        type: "Detailed Board Notes",
        rating: 4.8,
        downloads: 21300,
        content: `
            <h3>Atomic Structure & Quantum Numbers</h3>
            <p>Quantum numbers describe the state of an electron in an atom.</p>
            <ul>
                <li><strong>Principal Quantum Number ($n$):</strong> Specifies shell ($n = 1, 2, 3, \\dots$).</li>
                <li><strong>Azimuthal Quantum Number ($l$):</strong> Specifies subshell shape ($l = 0$ to $n-1$).</li>
                <li><strong>Magnetic Quantum Number ($m$):</strong> Specifies orbital orientation ($-l$ to $+l$).</li>
                <li><strong>Spin Quantum Number ($s$):</strong> Specifies electron spin ($+\\frac{1}{2}$ or $-\\frac{1}{2}$).</li>
            </ul>
        `
    },
    {
        id: "note-cs-01",
        board: "FAST-NUCES",
        province: "Federal",
        grade: "entrytest",
        subject: "computer",
        chapter: "Arrays, Stacks, Queues & Algorithm Complexity",
        title: "FAST NU Test: Data Structures & Big-O Cheatsheet",
        author: "FAST Computer Science Department",
        date: "2024-03-12",
        type: "University Prep Special",
        rating: 5.0,
        downloads: 19500,
        content: `
            <h3>Big-O Time Complexity Cheatsheet</h3>
            <table style="width:100%; border-collapse: collapse;" border="1">
                <thead style="background:#1f1f1f; color:#ff9900;">
                    <tr><th style="padding:8px;">Data Structure / Algo</th><th style="padding:8px;">Access</th><th style="padding:8px;">Search</th><th style="padding:8px;">Insertion</th></tr>
                </thead>
                <tbody>
                    <tr><td style="padding:6px;">Array</td><td style="padding:6px;">$O(1)$</td><td style="padding:6px;">$O(n)$</td><td style="padding:6px;">$O(n)$</td></tr>
                    <tr><td style="padding:6px;">Binary Search Tree</td><td style="padding:6px;">$O(\\log n)$</td><td style="padding:6px;">$O(\\log n)$</td><td style="padding:6px;">$O(\\log n)$</td></tr>
                    <tr><td style="padding:6px;">Hash Table</td><td style="padding:6px;">N/A</td><td style="padding:6px;">$O(1)$</td><td style="padding:6px;">$O(1)$</td></tr>
                </tbody>
            </table>
        `
    },
    {
        id: "note-math-12",
        board: "BISE Rawalpindi",
        province: "Punjab",
        grade: "12th",
        subject: "math",
        chapter: "Chapter 2: Differentiation & Applications",
        title: "FSc 2nd Year Differentiation Rules & Derivatives Table",
        author: "Prof. Salman Khan (Rawalpindi College)",
        date: "2024-02-25",
        type: "Full Chapter Formula Sheet",
        rating: 4.9,
        downloads: 25700,
        content: `
            <h3>Essential Differentiation Formulas</h3>
            <p>1. Power Rule: $\\frac{d}{dx}(x^n) = n x^{n-1}$</p>
            <p>2. Product Rule: $\\frac{d}{dx}[u \\cdot v] = u \\frac{dv}{dx} + v \\frac{du}{dx}$</p>
            <p>3. Quotient Rule: $\\frac{d}{dx}\\left[\\frac{u}{v}\\right] = \\frac{v \\frac{du}{dx} - u \\frac{dv}{dx}}{v^2}$</p>
            <p>4. Trigonometric: $\\frac{d}{dx}(\\sin x) = \\cos x$, $\\frac{d}{dx}(\\cos x) = -\\sin x$, $\\frac{d}{dx}(\\tan x) = \\sec^2 x$</p>
        `
    }
];

// MCQ Question Bank
const MCQQuestionBank = [
    {
        id: "mcq-net-1",
        subject: "math",
        grade: "entrytest",
        board: "NUST Islamabad",
        chapter: "NUST NET Math: Calculus & Trigonometry",
        question: "What is the derivative of f(x) = sin²(3x) with respect to x?",
        options: [
            "3 sin(6x)",
            "6 sin(3x) cos(3x)",
            "3 cos²(3x)",
            "Both A and B are correct"
        ],
        correct: 3,
        explanation: "By chain rule, d/dx[sin²(3x)] = 2 sin(3x) · cos(3x) · 3 = 6 sin(3x) cos(3x). Since sin(6x) = 2 sin(3x) cos(3x), 6 sin(3x) cos(3x) = 3 sin(6x). Thus both A and B are correct!"
    },
    {
        id: "mcq-net-2",
        subject: "math",
        grade: "entrytest",
        board: "NUST Islamabad",
        chapter: "Vectors & 3D Geometry",
        question: "If vector A = 2i + 3j - k and vector B = i - j + 2k, what is the dot product A · B?",
        options: [
            "1",
            "-3",
            "3",
            "-1"
        ],
        correct: 1,
        explanation: "A · B = (2)(1) + (3)(-1) + (-1)(2) = 2 - 3 - 2 = -3."
    },
    {
        id: "mcq-fast-1",
        subject: "computer",
        grade: "entrytest",
        board: "FAST-NUCES",
        chapter: "FAST CS Test: Data Structures & Logic",
        question: "Which data structure follows the Last In First Out (LIFO) order?",
        options: [
            "Queue",
            "Stack",
            "Linked List",
            "Binary Tree"
        ],
        correct: 1,
        explanation: "A Stack operates on LIFO order where the last pushed element is popped first (e.g. function call stack)."
    },
    {
        id: "mcq-fast-2",
        subject: "computer",
        grade: "12th",
        board: "BISE Lahore",
        chapter: "Database Management & SQL",
        question: "Which SQL command is used to remove a table and all its data permanently?",
        options: [
            "DELETE TABLE",
            "REMOVE TABLE",
            "DROP TABLE",
            "TRUNCATE TABLE"
        ],
        correct: 2,
        explanation: "DROP TABLE removes the structure and data completely from the database."
    },
    {
        id: "mcq-phy-1",
        subject: "physics",
        grade: "9th",
        board: "BISE Lahore",
        chapter: "Chapter 1: Physical Quantities & Measurement",
        question: "Which of the following is a base quantity in System International (SI)?",
        options: [
            "Speed",
            "Electric Current",
            "Force",
            "Work"
        ],
        correct: 1,
        explanation: "Electric current is one of the seven base quantities in SI, measured in Amperes (A)."
    },
    {
        id: "mcq-phy-2",
        subject: "physics",
        grade: "entrytest",
        board: "UET Lahore",
        chapter: "Electrostatics & Capacitance",
        question: "The work done in moving a unit positive charge from one point to another against an electric field is called:",
        options: [
            "Electric Intensity",
            "Electric Potential Difference",
            "Capacitance",
            "Electric Flux"
        ],
        correct: 1,
        explanation: "Electric potential difference V = W / q is the work done per unit charge."
    },
    {
        id: "mcq-phy-3",
        subject: "physics",
        grade: "10th",
        board: "FBISE Islamabad",
        chapter: "Chapter 10: Simple Harmonic Motion",
        question: "If the length of a simple pendulum is quadrupled (4L), its time period will:",
        options: [
            "Remain the same",
            "Become double (2T)",
            "Become four times (4T)",
            "Be halved (T/2)"
        ],
        correct: 1,
        explanation: "Since T = 2π √(L/g), if L becomes 4L, √(4L) = 2√L. Therefore, the time period doubles (2T)."
    },
    {
        id: "mcq-chem-1",
        subject: "chemistry",
        grade: "11th",
        board: "BISE Karachi",
        chapter: "Stoichiometry & Chemical Calculations",
        question: "What volume does 1 mole of any ideal gas occupy at STP (Standard Temperature and Pressure)?",
        options: [
            "22.4 dm³",
            "24.0 dm³",
            "10.0 dm³",
            "100 dm³"
        ],
        correct: 0,
        explanation: "Molar volume of any gas at STP (0°C, 1 atm) is 22.414 dm³ (or liters)."
    },
    {
        id: "mcq-chem-2",
        subject: "chemistry",
        grade: "entrytest",
        board: "MDCAT National",
        chapter: "Organic Chemistry: Hydrocarbons & Alcohols",
        question: "Which test is used to distinguish between Primary, Secondary, and Tertiary Alcohols?",
        options: [
            "Fehling's Test",
            "Tollen's Test",
            "Lucas Test",
            "Biuret Test"
        ],
        correct: 2,
        explanation: "Lucas reagent (ZnCl₂ + conc. HCl) reacts immediately with 3° alcohols, slowly with 2°, and not at room temp with 1°."
    },
    {
        id: "mcq-bio-1",
        subject: "biology",
        grade: "entrytest",
        board: "MDCAT National",
        chapter: "Cell Biology & Bioenergetics",
        question: "How many net ATP molecules are produced during Glycolysis from one molecule of glucose?",
        options: [
            "36 ATP",
            "2 ATP",
            "4 ATP",
            "38 ATP"
        ],
        correct: 1,
        explanation: "Glycolysis consumes 2 ATP and produces 4 ATP, giving a net yield of 2 ATP."
    },
    {
        id: "mcq-bio-2",
        subject: "biology",
        grade: "9th",
        board: "BISE Peshawar",
        chapter: "Enzymes & Biological Catalysts",
        question: "The non-protein organic part loosely attached to an enzyme is called:",
        options: [
            "Prosthetic Group",
            "Coenzyme",
            "Apoenzyme",
            "Holoenzyme"
        ],
        correct: 1,
        explanation: "A coenzyme is a non-protein organic compound (often derived from vitamins) loosely attached to the enzyme."
    }
];

// Past Papers Database
const PastPapersDatabase = [
    {
        id: "pp-net-01",
        board: "NUST Islamabad",
        grade: "entrytest",
        subject: "math",
        year: 2024,
        group: "NET-1 / NET-2 Series",
        type: "NUST Original Memory Papers",
        fileSize: "6.2 MB"
    },
    {
        id: "pp-mdcat-01",
        board: "National MDCAT",
        grade: "entrytest",
        subject: "biology",
        year: 2023,
        group: "UHS / NUMS Combined",
        type: "Complete Solved MDCAT Paper",
        fileSize: "8.4 MB"
    },
    {
        id: "pp-ecat-01",
        board: "UET Lahore",
        grade: "entrytest",
        subject: "physics",
        year: 2024,
        group: "ECAT Engineering",
        type: "ECAT Solved Scanner",
        fileSize: "4.5 MB"
    },
    {
        id: "pp-fast-01",
        board: "FAST-NUCES",
        grade: "entrytest",
        subject: "computer",
        year: 2024,
        group: "BS CS & AI Series",
        type: "FAST Entrance Solved Paper",
        fileSize: "5.1 MB"
    },
    {
        id: "pp-01",
        board: "BISE Lahore",
        grade: "10th",
        subject: "physics",
        year: 2024,
        group: "Group 1",
        type: "Objective & Subjective",
        fileSize: "2.4 MB"
    },
    {
        id: "pp-02",
        board: "FBISE Islamabad",
        grade: "12th",
        subject: "math",
        year: 2023,
        group: "Federal Board Federal",
        type: "Solved Past Paper",
        fileSize: "3.8 MB"
    }
];

// AI Tutor Knowledge Base Matrix
const AITutorKnowledge = {
    presets: [
        {
            topic: "NUST NET Prep Strategy",
            query: "How to prepare for NUST NET (NET 1, 2, 3, 4) to get 150+ marks?",
            response: `
                <strong>NUST NET Preparation Blueprint (Target 150+ Marks):</strong><br>
                1. <strong>Mathematics (80 Marks):</strong> Master Conic Sections, Calculus, Trigonometric Identities, and Vectors. Practice speed solving (under 1 min per question).<br>
                2. <strong>Physics (60 Marks):</strong> Focus on Electrostatics, Oscillations, Optics, and Modern Physics numerical shortcuts.<br>
                3. <strong>Chemistry / CS (30 Marks):</strong> Revise HSSC textbook definitions & key reactive series.<br>
                4. <strong>English & Intelligence (30 Marks):</strong> Practice analytical reasoning sequences and basic vocabulary.<br>
                <em>Pro Tip: Focus on L'Hopital's Rule for limits and integration shortcuts to save 20 minutes!</em>
            `
        },
        {
            topic: "MDCAT High Yield Topics",
            query: "What are the most repeated MDCAT Biology & Chemistry topics?",
            response: `
                <strong>High-Yield MDCAT Topics (UHS / NUMS / DUHS):</strong><br>
                • <strong>Biology:</strong> Bioenergetics (ATP yield, Glycolysis), Cell Structure, Enzymes, Circulation & Immunity.<br>
                • <strong>Chemistry:</strong> Organic Reaction Mechanisms, Chemical Equilibrium, Electrochemistry, and Stoichiometry.<br>
                • <strong>Physics:</strong> Work & Energy, Simple Harmonic Motion, Current Electricity, and Nuclear Physics.<br>
                <em>Tip: Read FSc Sindh & Punjab textbooks word-for-word as options are directly taken from textbook lines.</em>
            `
        },
        {
            topic: "Newton's 2nd Law",
            query: "Explain Newton's Second Law of Motion with formula.",
            response: `
                <strong>Newton's Second Law of Motion:</strong><br>
                <em>"When a net force acts on a body, it produces acceleration in the body in the direction of the net force."</em><br><br>
                $$\\mathbf{F = ma}$$<br>
                SI Unit: Newton (N). $1\\text{ N} = 1\\text{ kg}\\cdot\\text{m/s}^2$.
            `
        },
        {
            topic: "Quadratic Formula",
            query: "Derive quadratic formula by completing square.",
            response: `
                <strong>Quadratic Formula Derivation:</strong><br>
                $$ax^2 + bx + c = 0 \\implies \\mathbf{x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}}$$
            `
        }
    ]
};
