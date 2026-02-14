export const courseCategories = [
  { id: "all", label: "All programs" },
  { id: "foundation", label: "Foundation Courses" },
  { id: "exam-prep", label: "Exam Preparation" },
  { id: "skills", label: "Skills & Enrichment" }
];

export const courses = [
  {
    id: "math-foundation-9",
    title: "Mathematics Foundation (Grade 9)",
    category: "foundation",
    level: "Intermediate",
    duration: "16 weeks · 3 hrs/week",
    format: "Live online + guided self-study",
    overview:
      "A structured program to build strong conceptual understanding in Algebra, Geometry, and Number Systems for Grade 9 learners.",
    outcomes: [
      "Strengthen core mathematical concepts required for school curriculum",
      "Improve problem-solving speed and accuracy",
      "Develop step-by-step reasoning skills for exams",
      "Build confidence through regular practice and feedback"
    ],
    syllabus: [
      {
        title: "Module 1 · Number Systems",
        items: ["Rational & Irrational numbers", "Real numbers and operations", "Important theorems & applications"]
      },
      {
        title: "Module 2 · Algebra Essentials",
        items: ["Linear equations in two variables", "Polynomials and factorisation", "Word problems & strategies"]
      },
      {
        title: "Module 3 · Geometry & Coordinate Geometry",
        items: ["Lines and angles", "Triangles & congruence", "Basics of coordinate geometry"]
      },
      {
        title: "Module 4 · Exam Practice",
        items: ["Past paper solving", "Timed mock tests", "Individual feedback & doubt-clearing"]
      }
    ],
    instructor: {
      name: "Prof. Ananya Mehta",
      role: "Senior Mathematics Faculty",
      experience: "12+ years teaching school and board curriculum",
      credentials: "M.Sc. Mathematics, B.Ed., former CBSE school HOD"
    }
  },
  {
    id: "board-exam-strategy-10",
    title: "Board Exam Strategy Program (Grade 10)",
    category: "exam-prep",
    level: "Advanced",
    duration: "10 weeks · 4 hrs/week",
    format: "Live online",
    overview:
      "A focused program on exam strategy, time management, and smart revision techniques for Grade 10 board aspirants.",
    outcomes: [
      "Learn proven strategies to attempt question papers effectively",
      "Build a realistic revision plan for all subjects",
      "Reduce exam anxiety through guided preparation",
      "Understand common mistakes and how to avoid them"
    ],
    syllabus: [
      {
        title: "Module 1 · Exam Planning",
        items: ["Understanding exam patterns", "Target setting", "Creating a realistic study schedule"]
      },
      {
        title: "Module 2 · Subject-wise Strategy",
        items: ["Scoring sections in each subject", "How to approach long-answer questions", "Presentation techniques"]
      },
      {
        title: "Module 3 · Mock Exams",
        items: ["Full-length mock tests", "Answer sheet evaluation", "Individual performance review"]
      }
    ],
    instructor: {
      name: "Dr. Karan Sethi",
      role: "Academic Mentor",
      experience: "15+ years mentoring board exam toppers",
      credentials: "Ph.D. Education Psychology, Academic Coach"
    }
  },
  {
    id: "communication-skills",
    title: "Effective Communication for Teenagers",
    category: "skills",
    level: "Beginner",
    duration: "8 weeks · 2 hrs/week",
    format: "Live workshops + projects",
    overview:
      "A practical program to help students communicate clearly, listen actively, and present confidently in academic settings.",
    outcomes: [
      "Develop clear verbal and written communication",
      "Improve confidence in group discussions and presentations",
      "Learn active listening and feedback techniques",
      "Build a strong personal presentation style"
    ],
    syllabus: [
      {
        title: "Module 1 · Foundations",
        items: ["Understanding communication styles", "Body language basics", "Listening vs. hearing"]
      },
      {
        title: "Module 2 · Academic Communication",
        items: ["Structuring answers", "Email & formal writing basics", "Presentation frameworks"]
      },
      {
        title: "Module 3 · Practice & Feedback",
        items: ["Short talks & role plays", "Peer feedback", "Final showcase presentation"]
      }
    ],
    instructor: {
      name: "Ritika Sharma",
      role: "Communication Skills Trainer",
      experience: "9+ years working with school and college students",
      credentials: "Certified Communication Coach, ex-Corporate Trainer"
    }
  }
];

export const testimonials = [
  {
    name: "Parent of Grade 9 Student",
    role: "Mathematics Foundation Program",
    quote:
      "The structure, regular feedback, and calm teaching approach made a huge difference. My son now attempts questions with confidence.",
    rating: 5
  },
  {
    name: "Grade 10 Student",
    role: "Board Exam Strategy Program",
    quote:
      "The mock tests and detailed analysis helped me understand exactly where I was losing marks and how to correct it.",
    rating: 5
  },
  {
    name: "Student, Age 15",
    role: "Effective Communication Course",
    quote:
      "I used to avoid speaking in front of the class. The small practice assignments made it easier to participate step by step.",
    rating: 4
  }
];

export const faqs = [
  {
    question: "Are the classes live or recorded?",
    answer:
      "Our core sessions are conducted live in small groups. Every session is recorded and made available within 24 hours for revision."
  },
  {
    question: "What is the batch size?",
    answer:
      "We keep batch sizes intentionally small (typically 12–18 learners) so that each student can receive individual attention and feedback."
  },
  {
    question: "Do you offer trial classes?",
    answer:
      "Yes. For most programs, we offer a no-obligation trial class so that students and parents can experience the teaching approach before enrolling."
  },
  {
    question: "How do refunds work?",
    answer:
      "If you are not satisfied within the first two weeks of a program, you can request a pro-rated refund as per our refund policy."
  }
];


