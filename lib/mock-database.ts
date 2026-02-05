// Mock database for QuestLearn LMS
export interface User {
  id: string
  email: string
  password: string
  name: string
  role: "student" | "teacher"
  avatar?: string
  createdAt: Date
  xp: number
  level: number
  rank: string
  achievements: string[]
}

export interface StudentProgress {
  userId: string
  courseId: string
  completedLessons: string[]
  currentLesson: string
  progress: number
  startedAt: Date
  lastAccessedAt: Date
}

export interface StudentData {
  userId: string
  enrolledCourses: string[]
  completedQuizzes: number
  averageScore: number
  totalStudyHours: number
  currentStage: "beginner" | "intermediate" | "advanced"
  currentLevel: number
  learningSpeed: "fast" | "slow"
  attentionScore: number
  streak: number
  xp: number
  rank: string
  achievements: string[]
  courseProgress: { [courseId: string]: StudentProgress }
}

export interface TeacherData {
  userId: string
  coursesCreated: number
  totalStudents: number
  averageRating: number
  department: string
}

export interface Course {
  id: string
  title: string
  description: string
  thumbnail: string
  instructor: string
  instructorId: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: string
  totalLessons: number
  xpReward: number
  rating: number
  studentsEnrolled: number
  lessons: Lesson[]
  tags: string[]
  createdAt: Date
}

export interface Lesson {
  id: string
  courseId: string
  title: string
  description: string
  type: "video" | "pdf" | "quiz" | "interactive"
  duration: string
  content: LessonContent
  order: number
  isLocked: boolean
  xpReward: number
}

export interface LessonContent {
  videoUrl?: string
  pdfUrl?: string
  pdfPages?: number
  quizId?: string
  interactiveUrl?: string
  notes?: string
}

// Mock Users Database
const users: User[] = [
  {
    id: "student-1",
    email: "john@student.edu",
    password: "student123",
    name: "John Smith",
    role: "student",
    createdAt: new Date("2024-01-15"),
    xp: 2450,
    level: 12,
    rank: "Silver Knight",
    achievements: ["First Blood", "Quiz Master", "7-Day Streak"],
  },
  {
    id: "student-2",
    email: "sarah@student.edu",
    password: "student123",
    name: "Sarah Johnson",
    role: "student",
    createdAt: new Date("2024-02-10"),
    xp: 1200,
    level: 6,
    rank: "Bronze Warrior",
    achievements: ["First Blood", "Early Bird"],
  },
  {
    id: "student-3",
    email: "mike@student.edu",
    password: "student123",
    name: "Mike Davis",
    role: "student",
    createdAt: new Date("2024-03-05"),
    xp: 5800,
    level: 24,
    rank: "Gold Champion",
    achievements: ["First Blood", "Quiz Master", "30-Day Streak", "Course Completer", "Speed Demon"],
  },
  {
    id: "teacher-1",
    email: "prof.wilson@edu.com",
    password: "teacher123",
    name: "Prof. Emily Wilson",
    role: "teacher",
    createdAt: new Date("2023-08-20"),
    xp: 0,
    level: 0,
    rank: "Game Master",
    achievements: [],
  },
  {
    id: "teacher-2",
    email: "dr.brown@edu.com",
    password: "teacher123",
    name: "Dr. Robert Brown",
    role: "teacher",
    createdAt: new Date("2023-06-15"),
    xp: 0,
    level: 0,
    rank: "Game Master",
    achievements: [],
  },
]

// Mock Student Data
const studentData: StudentData[] = [
  {
    userId: "student-1",
    enrolledCourses: ["course-1", "course-2", "course-3", "course-4"],
    completedQuizzes: 24,
    averageScore: 87,
    totalStudyHours: 156,
    currentStage: "intermediate",
    currentLevel: 12,
    learningSpeed: "fast",
    attentionScore: 92,
    streak: 12,
    xp: 2450,
    rank: "Silver Knight",
    achievements: ["First Blood", "Quiz Master", "7-Day Streak"],
    courseProgress: {
      "course-1": {
        userId: "student-1",
        courseId: "course-1",
        completedLessons: ["lesson-1-1", "lesson-1-2", "lesson-1-3"],
        currentLesson: "lesson-1-4",
        progress: 50,
        startedAt: new Date("2024-01-20"),
        lastAccessedAt: new Date(),
      },
      "course-2": {
        userId: "student-1",
        courseId: "course-2",
        completedLessons: ["lesson-2-1"],
        currentLesson: "lesson-2-2",
        progress: 33,
        startedAt: new Date("2024-02-15"),
        lastAccessedAt: new Date(),
      },
    },
  },
  {
    userId: "student-2",
    enrolledCourses: ["course-1", "course-3"],
    completedQuizzes: 15,
    averageScore: 78,
    totalStudyHours: 89,
    currentStage: "beginner",
    currentLevel: 6,
    learningSpeed: "slow",
    attentionScore: 76,
    streak: 5,
    xp: 1200,
    rank: "Bronze Warrior",
    achievements: ["First Blood", "Early Bird"],
    courseProgress: {
      "course-1": {
        userId: "student-2",
        courseId: "course-1",
        completedLessons: ["lesson-1-1"],
        currentLesson: "lesson-1-2",
        progress: 17,
        startedAt: new Date("2024-01-25"),
        lastAccessedAt: new Date(),
      },
      "course-3": {
        userId: "student-2",
        courseId: "course-3",
        completedLessons: ["lesson-3-1"],
        currentLesson: "lesson-3-2",
        progress: 14,
        startedAt: new Date("2024-02-20"),
        lastAccessedAt: new Date(),
      },
    },
  },
  {
    userId: "student-3",
    enrolledCourses: ["course-1", "course-3", "course-5"],
    completedQuizzes: 42,
    averageScore: 94,
    totalStudyHours: 234,
    currentStage: "advanced",
    currentLevel: 24,
    learningSpeed: "fast",
    attentionScore: 98,
    streak: 30,
    xp: 5800,
    rank: "Gold Champion",
    achievements: ["First Blood", "Quiz Master", "30-Day Streak", "Course Completer", "Speed Demon"],
    courseProgress: {
      "course-1": {
        userId: "student-3",
        courseId: "course-1",
        completedLessons: ["lesson-1-1", "lesson-1-2", "lesson-1-3"],
        currentLesson: "lesson-1-4",
        progress: 50,
        startedAt: new Date("2024-01-10"),
        lastAccessedAt: new Date(),
      },
      "course-3": {
        userId: "student-3",
        courseId: "course-3",
        completedLessons: ["lesson-3-1", "lesson-3-2"],
        currentLesson: "",
        progress: 100,
        startedAt: new Date("2024-02-01"),
        lastAccessedAt: new Date(),
      },
      "course-5": {
        userId: "student-3",
        courseId: "course-5",
        completedLessons: ["lesson-5-1"],
        currentLesson: "lesson-5-2",
        progress: 50,
        startedAt: new Date("2024-03-05"),
        lastAccessedAt: new Date(),
      },
    },
  },
]

// Mock Teacher Data
const teacherData: TeacherData[] = [
  {
    userId: "teacher-1",
    coursesCreated: 8,
    totalStudents: 245,
    averageRating: 4.8,
    department: "Computer Science",
  },
  {
    userId: "teacher-2",
    coursesCreated: 12,
    totalStudents: 389,
    averageRating: 4.6,
    department: "Mathematics",
  },
]

// Mock Courses Database
const courses: Course[] = [
  {
    id: "course-1",
    title: "JavaScript Mastery: From Zero to Hero",
    description:
      "Master JavaScript from the ground up. Learn ES6+, async programming, DOM manipulation, and build real-world projects.",
    thumbnail: "/javascript-programming-neon-cyberpunk.jpg",
    instructor: "Prof. Emily Wilson",
    instructorId: "teacher-1",
    category: "Programming",
    difficulty: "Beginner",
    duration: "24 hours",
    totalLessons: 12,
    xpReward: 2400,
    rating: 4.9,
    studentsEnrolled: 1250,
    tags: ["JavaScript", "Web Development", "ES6", "Programming"],
    createdAt: new Date("2024-01-15"),
    lessons: [
      {
        id: "lesson-1-1-1",
        courseId: "course-1",
        title: "JavaScript Lesson 1 — Part 1",
        description: "Introduction Part 1",
        type: "video",
        duration: "0:34",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770287636/videoplayback-00.00.00.000-00.00.34.816-seg1_mgwimg.mp4" },
        order: 1,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-1-2",
        courseId: "course-1",
        title: "JavaScript Lesson 1 — Part 2",
        description: "Introduction Part 2",
        type: "video",
        duration: "0:53",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770287762/videoplayback-00.00.34.816-00.01.27.016-seg2_mnswt9.mp4" },
        order: 2,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-1-3",
        courseId: "course-1",
        title: "JavaScript Lesson 1 — Part 3",
        description: "Introduction Part 3",
        type: "video",
        duration: "0:24",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770287834/videoplayback-00.01.27.016-00.01.51.300-seg3_s92cmo.mp4" },
        order: 3,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-1-4",
        courseId: "course-1",
        title: "JavaScript Lesson 1 — Part 4",
        description: "Introduction Part 4",
        type: "video",
        duration: "0:56",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770288118/videoplayback-00.01.51.300-00.02.47.456-seg4_vrqh0j.mp4" },
        order: 4,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-1-5",
        courseId: "course-1",
        title: "JavaScript Lesson 1 — Part 5",
        description: "Introduction Part 5",
        type: "video",
        duration: "0:53",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770288129/videoplayback-00.02.47.456-00.03.40.576-seg5_ei6ah8.mp4" },
        order: 5,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-1-6",
        courseId: "course-1",
        title: "JavaScript Lesson 1 — Part 6",
        description: "Introduction Part 6",
        type: "video",
        duration: "0:49",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770288143/videoplayback-00.03.40.576-00.04.29.144-seg6_iyu8dk.mp4" },
        order: 6,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-1-7",
        courseId: "course-1",
        title: "JavaScript Lesson 1 — Part 7",
        description: "Introduction Part 7",
        type: "video",
        duration: "1:57",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770288166/videoplayback-00.04.29.144-00.06.26.009-seg7_kurwlh.mp4" },
        order: 7,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-2",
        courseId: "course-1",
        title: "Variables and Data Types",
        description: "Deep dive into JavaScript variables, const, let, var, and all data types.",
        type: "pdf",
        duration: "30 min",
        content: {
          pdfUrl: "/pdfs/javascript-variables.pdf",
          pdfPages: 15,
          notes:
            "Understanding variables is fundamental to programming. Learn the differences between var, let, and const.",
        },
        order: 8,
        isLocked: false,
        xpReward: 80,
      },
      {
        id: "lesson-1-3-1",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 1",
        description: "Functions & Scope Part 1",
        type: "video",
        duration: "2:47",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294478/videojavascript-00.00.00.000-00.02.47.266-seg1_dagy8a.mp4" },
        order: 9,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-2",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 2",
        description: "Functions & Scope Part 2",
        type: "video",
        duration: "1:38",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294491/videojavascript-00.02.47.266-00.04.25.309-seg2_b0e14t.mp4" },
        order: 10,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-3",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 3",
        description: "Functions & Scope Part 3",
        type: "video",
        duration: "2:03",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294508/videojavascript-00.04.25.309-00.06.28.249-seg3_qwhaz6.mp4" },
        order: 11,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-4",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 4",
        description: "Functions & Scope Part 4",
        type: "video",
        duration: "4:28",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294525/videojavascript-00.06.28.249-00.10.56.890-seg4_e4warw.mp4" },
        order: 12,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-5",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 5",
        description: "Functions & Scope Part 5",
        type: "video",
        duration: "7:15",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294547/videojavascript-00.10.56.890-00.18.11.312-seg5_rcljz6.mp4" },
        order: 13,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-6",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 6",
        description: "Functions & Scope Part 6",
        type: "video",
        duration: "8:24",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294809/videojavascript-00.18.11.312-00.26.35.376-seg6_uh3lrx.mp4" },
        order: 14,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-7",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 7",
        description: "Functions & Scope Part 7",
        type: "video",
        duration: "7:22",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294824/videojavascript-00.26.35.376-00.33.57.450-seg7_m5uama.mp4" },
        order: 15,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-8",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 8",
        description: "Functions & Scope Part 8",
        type: "video",
        duration: "4:18",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294837/videojavascript-00.33.57.450-00.38.15.419-seg8_x8zknn.mp4" },
        order: 16,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-3-9",
        courseId: "course-1",
        title: "JavaScript Lesson 3 — Part 9",
        description: "Functions & Scope Part 9",
        type: "video",
        duration: "5:18",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770294870/videojavascript-00.38.15.419-00.43.33.894-seg9_aumsgz.mp4" },
        order: 17,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-1-4",
        courseId: "course-1",
        title: "JavaScript Quiz: Basics",
        description: "Test your knowledge of JavaScript fundamentals.",
        type: "quiz",
        duration: "20 min",
        content: {
          quizId: "quiz-js-basics",
        },
        order: 18,
        isLocked: true,
        xpReward: 200,
      },
      {
        id: "lesson-1-5",
        courseId: "course-1",
        title: "DOM Manipulation Guide",
        description: "Complete guide to manipulating the Document Object Model.",
        type: "pdf",
        duration: "40 min",
        content: {
          pdfUrl: "/pdfs/dom-manipulation.pdf",
          pdfPages: 25,
          notes: "The DOM is your gateway to creating dynamic web pages.",
        },
        order: 19,
        isLocked: true,
        xpReward: 150,
      },
      {
        id: "lesson-1-6-1",
        courseId: "course-1",
        title: "JavaScript Lesson 4 — Part 1",
        description: "Async JavaScript & Promises Part 1",
        type: "video",
        duration: "1:19",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770296598/videoplaychapt6-00.00.00.000-00.01.19.659-seg1_rdwtvt.mp4" },
        order: 20,
        isLocked: true,
        xpReward: 30,
      },
      {
        id: "lesson-1-6-2",
        courseId: "course-1",
        title: "JavaScript Lesson 4 — Part 2",
        description: "Async JavaScript & Promises Part 2",
        type: "video",
        duration: "2:33",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770296720/videoplaychapt6-00.01.19.659-00.03.52.000-seg2_nbl1v6.mp4" },
        order: 21,
        isLocked: true,
        xpReward: 30,
      },
      {
        id: "lesson-1-6-3",
        courseId: "course-1",
        title: "JavaScript Lesson 4 — Part 3",
        description: "Async JavaScript & Promises Part 3",
        type: "video",
        duration: "3:19",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770296749/videoplaychapt6-00.03.52.000-00.07.11.525-seg3_e8rhkv.mp4" },
        order: 22,
        isLocked: true,
        xpReward: 30,
      },
      {
        id: "lesson-1-6-4",
        courseId: "course-1",
        title: "JavaScript Lesson 4 — Part 4",
        description: "Async JavaScript & Promises Part 4",
        type: "video",
        duration: "3:24",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770296822/videoplaychapt6-00.07.11.525-00.10.35.485-seg4_whcvme.mp4" },
        order: 23,
        isLocked: true,
        xpReward: 30,
      },
      {
        id: "lesson-1-6-5",
        courseId: "course-1",
        title: "JavaScript Lesson 4 — Part 5",
        description: "Async JavaScript & Promises Part 5",
        type: "video",
        duration: "11:38",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770296867/videoplaychapt6-00.10.35.485-00.22.13.504-seg5_d5o8hz.mp4" },
        order: 24,
        isLocked: true,
        xpReward: 30,
      },
      {
        id: "lesson-1-6-6",
        courseId: "course-1",
        title: "JavaScript Lesson 4 — Part 6",
        description: "Async JavaScript & Promises Part 6",
        type: "video",
        duration: "2:17",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770296883/videoplaychapt6-00.22.13.504-00.24.30.404-seg6_mvcfxd.mp4" },
        order: 25,
        isLocked: true,
        xpReward: 30,
      },
    ],
  },
  {
    id: "course-2",
    title: "React.js: Build Modern UIs",
    description:
      "Learn React from scratch. Build component-based UIs, manage state, and create production-ready applications.",
    thumbnail: "/react-programming-neon-futuristic.jpg",
    instructor: "Prof. Emily Wilson",
    instructorId: "teacher-1",
    category: "Programming",
    difficulty: "Intermediate",
    duration: "32 hours",
    totalLessons: 16,
    xpReward: 3200,
    rating: 4.8,
    studentsEnrolled: 890,
    tags: ["React", "JavaScript", "Frontend", "UI"],
    createdAt: new Date("2024-02-10"),
    lessons: [
      {
        id: "lesson-2-1",
        courseId: "course-2",
        title: "React Lesson 1 — Part 1",
        description: "React Fundamentals Part 1",
        type: "video",
        duration: "0:10",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770280710/react_video-00.00.00.000-00.00.10.494-seg1_kfvg8j.mp4" },
        order: 1,
        isLocked: false,
        xpReward: 30,
      },
      {
        id: "lesson-2-1-2",
        courseId: "course-2",
        title: "React Lesson 1 — Part 2",
        description: "React Fundamentals Part 2",
        type: "video",
        duration: "0:06",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770280721/react_video-00.00.10.494-00.00.16.662-seg2_k1bgkc.mp4" },
        order: 2,
        isLocked: false,
        xpReward: 30,
      },
      {
        id: "lesson-2-1-3",
        courseId: "course-2",
        title: "React Lesson 1 — Part 3",
        description: "React Fundamentals Part 3",
        type: "video",
        duration: "1:38",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770280739/react_video-00.00.16.662-00.01.54.505-seg3_moxrnx.mp4" },
        order: 3,
        isLocked: false,
        xpReward: 40,
      },
      {
        id: "lesson-2-2",
        courseId: "course-2",
        title: "Components & Props Deep Dive",
        description: "Master React components, props, and composition patterns.",
        type: "pdf",
        duration: "35 min",
        content: {
          pdfUrl: "/pdfs/react-components.pdf",
          pdfPages: 20,
          notes: "Components are the heart of React applications.",
        },
        order: 4,
        isLocked: false,
        xpReward: 90,
      },
      {
        id: "lesson-2-3-1",
        courseId: "course-2",
        title: "React Lesson 3 — Part 1",
        description: "State & Hooks Part 1",
        type: "video",
        duration: "0:33",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770282338/React-00.00.00.000-00.00.33.712-seg1_qrsdhh.mp4" },
        order: 5,
        isLocked: false,
        xpReward: 30,
      },
      {
        id: "lesson-2-3-2",
        courseId: "course-2",
        title: "React Lesson 3 — Part 2",
        description: "State & Hooks Part 2",
        type: "video",
        duration: "1:47",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770282361/React-00.00.33.712-00.02.20.912-seg2_n7tbmf.mp4" },
        order: 6,
        isLocked: false,
        xpReward: 30,
      },
      {
        id: "lesson-2-3-3",
        courseId: "course-2",
        title: "React Lesson 3 — Part 3",
        description: "State & Hooks Part 3",
        type: "video",
        duration: "1:25",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770282380/React-00.02.20.912-00.03.45.704-seg3_khptrs.mp4" },
        order: 7,
        isLocked: false,
        xpReward: 30,
      },
      {
        id: "lesson-2-3-4",
        courseId: "course-2",
        title: "React Lesson 3 — Part 4",
        description: "State & Hooks Part 4",
        type: "video",
        duration: "5:05",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770282433/React-00.03.45.704-00.08.50.343-seg4_jo1u5h.mp4" },
        order: 8,
        isLocked: false,
        xpReward: 30,
      },
      {
        id: "lesson-2-3-5",
        courseId: "course-2",
        title: "React Lesson 3 — Part 5",
        description: "State & Hooks Part 5",
        type: "video",
        duration: "6:54",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770282467/React-00.08.50.343-00.15.44.750-seg5_vimjwg.mp4" },
        order: 9,
        isLocked: false,
        xpReward: 30,
      },
    ],
  },
  {
    id: "course-3",
    title: "Python for Data Science",
    description:
      "Learn Python programming and data science fundamentals. Work with pandas, numpy, and create data visualizations.",
    thumbnail: "/python-data-science-neon-digital.jpg",
    instructor: "Dr. Robert Brown",
    instructorId: "teacher-2",
    category: "Data Science",
    difficulty: "Beginner",
    duration: "28 hours",
    totalLessons: 14,
    xpReward: 2800,
    rating: 4.7,
    studentsEnrolled: 1580,
    tags: ["Python", "Data Science", "Pandas", "NumPy"],
    createdAt: new Date("2024-01-20"),
    lessons: [
      {
        id: "lesson-3-1",
        courseId: "course-3",
        title: "Lesson 1 — Introduction",
        description: "Introduction to Python programming.",
        type: "video",
        duration: "0:30",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274393/python_videos-00.00.00.000-00.00.29.720-seg01_lcqcfn.mp4" },
        order: 1,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-2",
        courseId: "course-3",
        title: "Lesson 2 — What You Can Do With Python",
        description: "Overview of Python capabilities.",
        type: "video",
        duration: "0:01",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274407/python_videos-00.00.29.720-00.00.30.011-seg02_yyserh.mp4" },
        order: 2,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-3",
        courseId: "course-3",
        title: "Lesson 3 — Your First Python Program",
        description: "Writing your first script.",
        type: "video",
        duration: "0:45",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274489/python_videos-00.00.30.011-00.01.15.013-seg03_kdqxqb.mp4" },
        order: 3,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-4",
        courseId: "course-3",
        title: "Lesson 4 — Variables",
        description: "Understanding variables.",
        type: "video",
        duration: "3:54",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274509/python_videos-00.01.15.013-00.05.09.191-seg04_wg7tgg.mp4" },
        order: 4,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-5",
        courseId: "course-3",
        title: "Lesson 5 — Receiving Input",
        description: "How to take user input.",
        type: "video",
        duration: "3:58",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274526/python_videos-00.05.09.191-00.09.07.030-seg05_mccg3c.mp4" },
        order: 5,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-6",
        courseId: "course-3",
        title: "Lesson 6 — Type Conversion",
        description: "Converting data types.",
        type: "video",
        duration: "1:40",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274538/python_videos-00.09.07.030-00.10.47.534-seg06_lm8ni2.mp4" },
        order: 6,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-7",
        courseId: "course-3",
        title: "Lesson 7 — Strings",
        description: "Working with text strings.",
        type: "video",
        duration: "8:01",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274568/python_videos-00.10.47.534-00.18.48.986-seg07_pylrbc.mp4" },
        order: 7,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-8",
        courseId: "course-3",
        title: "Lesson 8 — Arithmetic Operators",
        description: "Math in Python.",
        type: "video",
        duration: "4:52",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274589/python_videos-00.18.48.986-00.23.40.953-seg08_ryosbf.mp4" },
        order: 8,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-9",
        courseId: "course-3",
        title: "Lesson 9 — Operator Precedence",
        description: "Order of operations.",
        type: "video",
        duration: "2:18",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274602/python_videos-00.23.40.953-00.25.58.848-seg09_utp9gc.mp4" },
        order: 9,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-10",
        courseId: "course-3",
        title: "Lesson 10 — Comparison Operators",
        description: "Comparing values.",
        type: "video",
        duration: "1:12",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274614/python_videos-00.25.58.848-00.27.10.420-seg10_fst29c.mp4" },
        order: 10,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-11",
        courseId: "course-3",
        title: "Lesson 11 — Logical Operators",
        description: "and, or, not operators.",
        type: "video",
        duration: "1:42",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274626/python_videos-00.27.10.420-00.28.52.628-seg11_ydju6z.mp4" },
        order: 11,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-12",
        courseId: "course-3",
        title: "Lesson 12 — If Statements",
        description: "Conditional logic.",
        type: "video",
        duration: "2:14",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274641/python_videos-00.28.52.628-00.31.06.855-seg12_o7m0td.mp4" },
        order: 12,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-13",
        courseId: "course-3",
        title: "Lesson 13 — Exercise",
        description: "Practice what you learned.",
        type: "video",
        duration: "5:10",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274666/python_videos-00.31.06.855-00.36.16.668-seg13_n5xt3y.mp4" },
        order: 13,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-3-14",
        courseId: "course-3",
        title: "Lesson 14 — While Loops",
        description: "Looping logic.",
        type: "video",
        duration: "5:25",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274692/python_videos-00.36.16.668-00.41.41.710-seg14_s7lvs3.mp4" },
        order: 14,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-15",
        courseId: "course-3",
        title: "Lesson 15 — Lists",
        description: "Working with lists.",
        type: "video",
        duration: "3:29",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274708/python_videos-00.41.41.710-00.45.10.927-seg15_fl4ohu.mp4" },
        order: 15,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-16",
        courseId: "course-3",
        title: "Lesson 16 — List Methods",
        description: "Manipulating lists.",
        type: "video",
        duration: "3:37",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274727/python_videos-00.45.10.927-00.48.48.411-seg16_tsoxv6.mp4" },
        order: 16,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-17",
        courseId: "course-3",
        title: "Lesson 17 — For Loops",
        description: "Iterating processing.",
        type: "video",
        duration: "3:31",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274743/python_videos-00.48.48.411-00.52.19.500-seg17_j90g36.mp4" },
        order: 17,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-18",
        courseId: "course-3",
        title: "Lesson 18 — range() Function",
        description: "Generating sequences.",
        type: "video",
        duration: "2:36",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274763/python_videos-00.52.19.500-00.54.55.426-seg18_jhzqig.mp4" },
        order: 18,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-3-19",
        courseId: "course-3",
        title: "Lesson 19 — Tuples",
        description: "Immutable lists.",
        type: "video",
        duration: "5:10",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770274815/python_videos-00.54.55.426-01.00.05.641-seg19_egji3u.mp4" },
        order: 19,
        isLocked: false,
        xpReward: 50,
      },
    ],
  },
  {
    id: "course-4",
    title: "UI/UX Design Fundamentals",
    description:
      "Learn the principles of user interface and user experience design. Create beautiful, user-centered designs.",
    thumbnail: "/ui-ux-design-neon-creative.jpg",
    instructor: "Prof. Emily Wilson",
    instructorId: "teacher-1",
    category: "Design",
    difficulty: "Beginner",
    duration: "20 hours",
    totalLessons: 10,
    xpReward: 2000,
    rating: 4.9,
    studentsEnrolled: 720,
    tags: ["UI", "UX", "Design", "Figma"],
    createdAt: new Date("2024-03-01"),
    lessons: [
      {
        id: "lesson-4-1-1",
        courseId: "course-4",
        title: "UI/UX Lesson — Part 1",
        description: "UI/UX Fundamentals Part 1",
        type: "video",
        duration: "0:34",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770285728/videoplayback-00.00.00.000-00.00.34.816-seg1_iqgoft.mp4" },
        order: 1,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-4-1-2",
        courseId: "course-4",
        title: "UI/UX Lesson — Part 2",
        description: "UI/UX Fundamentals Part 2",
        type: "video",
        duration: "0:53",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770285793/videoplayback-00.00.34.816-00.01.27.016-seg2_viom4e.mp4" },
        order: 2,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-4-1-3",
        courseId: "course-4",
        title: "UI/UX Lesson — Part 3",
        description: "UI/UX Fundamentals Part 3",
        type: "video",
        duration: "0:24",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770286167/videoplayback-00.01.27.016-00.01.51.300-seg3_dm0blu.mp4" },
        order: 3,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-4-1-4",
        courseId: "course-4",
        title: "UI/UX Lesson — Part 4",
        description: "UI/UX Fundamentals Part 4",
        type: "video",
        duration: "0:56",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770286200/videoplayback-00.01.51.300-00.02.47.456-seg4_bv9mhp.mp4" },
        order: 4,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-4-1-5",
        courseId: "course-4",
        title: "UI/UX Lesson — Part 5",
        description: "UI/UX Fundamentals Part 5",
        type: "video",
        duration: "0:53",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770286226/videoplayback-00.02.47.456-00.03.40.576-seg5_bojaqr.mp4" },
        order: 5,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-4-1-6",
        courseId: "course-4",
        title: "UI/UX Lesson — Part 6",
        description: "UI/UX Fundamentals Part 6",
        type: "video",
        duration: "0:49",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770286244/videoplayback-00.03.40.576-00.04.29.144-seg6_h7h12j.mp4" },
        order: 6,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-4-1-7",
        courseId: "course-4",
        title: "UI/UX Lesson — Part 7",
        description: "UI/UX Fundamentals Part 7",
        type: "video",
        duration: "1:57",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770286321/videoplayback-00.04.29.144-00.06.26.009-seg7_jfzjoc.mp4" },
        order: 7,
        isLocked: false,
        xpReward: 20,
      },
      {
        id: "lesson-4-2",
        courseId: "course-4",
        title: "Color Theory Guide",
        description: "Master color theory and create harmonious color palettes.",
        type: "pdf",
        duration: "30 min",
        content: {
          pdfUrl: "/pdfs/color-theory.pdf",
          pdfPages: 18,
          notes: "Color is one of the most powerful tools in a designer's toolkit.",
        },
        order: 8,
        isLocked: false,
        xpReward: 70,
      },
    ],
  },
  {
    id: "course-5",
    title: "Machine Learning Essentials",
    description: "Dive into machine learning algorithms, neural networks, and AI fundamentals.",
    thumbnail: "/machine-learning-ai-neon-brain.jpg",
    instructor: "Dr. Robert Brown",
    instructorId: "teacher-2",
    category: "AI & ML",
    difficulty: "Advanced",
    duration: "10 min",
    totalLessons: 6,
    xpReward: 500,
    rating: 4.6,
    studentsEnrolled: 450,
    tags: ["Machine Learning", "AI", "Neural Networks", "TensorFlow"],
    createdAt: new Date("2024-02-20"),
    lessons: [
      {
        id: "lesson-5-1",
        courseId: "course-5",
        title: "Lesson 1 — Introduction to Machine Learning",
        description: "What is Machine Learning?",
        type: "video",
        duration: "2:42",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770235256/Machine_Learning_-00.00.00.000-00.02.42.708-seg1_fdojrc.mp4" },
        order: 1,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-5-2",
        courseId: "course-5",
        title: "Lesson 2 — Types of Machine Learning (Overview)",
        description: "Types of Machine Learning",
        type: "video",
        duration: "0:11",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770235271/Machine_Learning_-00.02.42.708-00.02.53.078-seg2_ofaejf.mp4" },
        order: 2,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-5-3",
        courseId: "course-5",
        title: "Lesson 3 — Supervised Learning",
        description: "What is Supervised Learning?",
        type: "video",
        duration: "0:53",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770235285/Machine_Learning_-00.02.53.078-00.03.45.652-seg3_xfbqa7.mp4" },
        order: 3,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-5-4",
        courseId: "course-5",
        title: "Lesson 4 — Unsupervised Learning",
        description: "What is Unsupervised Learning?",
        type: "video",
        duration: "0:51",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770235301/Machine_Learning_-00.03.45.652-00.04.36.844-seg4_izu6hu.mp4" },
        order: 4,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-5-5",
        courseId: "course-5",
        title: "Lesson 5 — Reinforcement Learning",
        description: "What is Reinforcement Learning?",
        type: "video",
        duration: "1:48",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770235621/Machine_Learning_-00.04.36.844-00.06.24.927-seg5_r6kt0q.mp4" },
        order: 5,
        isLocked: false,
        xpReward: 50,
      },
      {
        id: "lesson-5-6",
        courseId: "course-5",
        title: "Lesson 6 — Machine Learning Applications",
        description: "Machine Learning Applications",
        type: "video",
        duration: "1:27",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770235635/Machine_Learning_-00.06.24.927-00.07.51.853-seg6_xvp8j8.mp4" },
        order: 6,
        isLocked: false,
        xpReward: 50,
      },
    ],
  },
  {
    id: "course-6",
    title: "Cybersecurity Fundamentals",
    description:
      "Learn to protect systems and networks. Understand threats, vulnerabilities, and security best practices.",
    thumbnail: "/cybersecurity-hacking-neon-shield.jpg",
    instructor: "Dr. Robert Brown",
    instructorId: "teacher-2",
    category: "Security",
    difficulty: "Intermediate",
    duration: "30 hours",
    totalLessons: 15,
    xpReward: 3000,
    rating: 4.8,
    studentsEnrolled: 680,
    tags: ["Security", "Hacking", "Networks", "Encryption"],
    createdAt: new Date("2024-03-15"),
    lessons: [
      {
        id: "lesson-6-1",
        courseId: "course-6",
        title: "What Is a Cyberattack?",
        description: "Introduction to cyberattacks and threat basics.",
        type: "video",
        duration: "1:11",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770228324/cybersecurity-01_rykx1g.mp4" },
        order: 1,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-2",
        courseId: "course-6",
        title: "What Is Cyber Security?",
        description: "Core cybersecurity concept and purpose.",
        type: "video",
        duration: "0:27",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229203/cybersecurity-00.03.39.448-00.04.02.864-seg08_tvz8ta.mp4" },
        order: 2,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-3",
        courseId: "course-6",
        title: "Malware Attack",
        description: "How malware infects systems.",
        type: "video",
        duration: "0:15",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770228351/cybersecurity-00.01.38.466-00.01.53.501-seg03_euyxby.mp4" },
        order: 3,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-4",
        courseId: "course-6",
        title: "Phishing Attack",
        description: "Email and social engineering attacks.",
        type: "video",
        duration: "0:20",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770228466/cybersecurity-00.01.53.501-00.02.13.595-seg04_t04p6f.mp4" },
        order: 4,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-5",
        courseId: "course-6",
        title: "Man-in-the-middle Attack",
        description: "Understanding interception attacks.",
        type: "video",
        duration: "0:24",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770228483/cybersecurity-00.02.13.595-00.02.37.895-seg05_nz42o5.mp4" },
        order: 5,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-6",
        courseId: "course-6",
        title: "Password Attack",
        description: "Techniques used to crack passwords.",
        type: "video",
        duration: "0:14",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229130/cybersecurity-00.02.37.895-00.02.51.276-seg06_xb3slc.mp4" },
        order: 6,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-7",
        courseId: "course-6",
        title: "Cyber Security Practices",
        description: "Essential security habits and protocols.",
        type: "video",
        duration: "0:48",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229146/cybersecurity-00.02.51.276-00.03.39.448-seg07_rlxxcj.mp4" },
        order: 7,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-8",
        courseId: "course-6",
        title: "Impact of a Cyber Attack",
        description: "Consequences of security breaches.",
        type: "video",
        duration: "0:23",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229203/cybersecurity-00.03.39.448-00.04.02.864-seg08_tvz8ta.mp4" },
        order: 8,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-9",
        courseId: "course-6",
        title: "Advanced Persistent Threat (APT)",
        description: "Long-term targeted attack strategies.",
        type: "video",
        duration: "0:16",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229215/cybersecurity-00.04.02.864-00.04.18.921-seg09_ctmpxn.mp4" },
        order: 9,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-10",
        courseId: "course-6",
        title: "DoS & DDoS Attack",
        description: "Denial of Service attack mechanics.",
        type: "video",
        duration: "0:17",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229228/cybersecurity-00.04.18.921-00.04.35.648-seg10_dgadhx.mp4" },
        order: 10,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-11",
        courseId: "course-6",
        title: "SQL Injection Attack",
        description: "Database vulnerability exploitation.",
        type: "video",
        duration: "0:13",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229235/cybersecurity-00.04.35.648-00.04.48.360-seg11_dldngj.mp4" },
        order: 11,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-12",
        courseId: "course-6",
        title: "Cyber Security Career",
        description: "Career paths and opportunities.",
        type: "video",
        duration: "0:56",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229333/cybersecurity-00.04.48.360-00.05.44.560-seg12_aovptc.mp4" },
        order: 12,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-13",
        courseId: "course-6",
        title: "Quiz",
        description: "Test your knowledge.",
        type: "video",
        duration: "0:25",
        content: { videoUrl: "https://res.cloudinary.com/dfu2s9cym/video/upload/v1770229342/cybersecurity-00.05.44.560-00.06.28.717-seg13_vigv82.mp4" },
        order: 13,
        isLocked: false,
        xpReward: 100,
      },
      {
        id: "lesson-6-14",
        courseId: "course-6",
        title: "Cyber Security Future",
        description: "Emerging trends and technologies.",
        type: "video",
        duration: "0:51",
        content: { videoUrl: "https://www.youtube.com/embed/inWWhr5tnEA?start=369&end=420" },
        order: 14,
        isLocked: false,
        xpReward: 100,
      },
    ],
  },
]

// Authentication functions
export function authenticateUser(email: string, password: string, role: "student" | "teacher"): User | null {
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role,
  )
  return user || null
}

export function registerUser(email: string, password: string, name: string, role: "student" | "teacher"): User | null {
  // Check if user already exists
  const existingUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase())
  if (existingUser) {
    return null
  }

  const newUser: User = {
    id: `${role}-${users.length + 1}`,
    email,
    password,
    name,
    role,
    createdAt: new Date(),
    xp: 0,
    level: 0,
    rank: "",
    achievements: [],
  }

  users.push(newUser)

  // Create initial data based on role
  if (role === "student") {
    studentData.push({
      userId: newUser.id,
      enrolledCourses: [],
      completedQuizzes: 0,
      averageScore: 0,
      totalStudyHours: 0,
      currentStage: "beginner",
      currentLevel: 1,
      learningSpeed: "slow",
      attentionScore: 100,
      streak: 0,
      xp: 0,
      rank: "",
      achievements: [],
      courseProgress: {},
    })
  } else {
    teacherData.push({
      userId: newUser.id,
      coursesCreated: 0,
      totalStudents: 0,
      averageRating: 0,
      department: "General",
    })
  }

  return newUser
}

export function getStudentData(userId: string): StudentData | null {
  return studentData.find((s) => s.userId === userId) || null
}

export function getTeacherData(userId: string): TeacherData | null {
  return teacherData.find((t) => t.userId === userId) || null
}

export function getAllUsers(): User[] {
  return users.map((u) => ({ ...u, password: "****" })) // Hide passwords
}

// Course-related functions
export function getAllCourses(): Course[] {
  return courses
}

export function getCourseById(courseId: string): Course | null {
  return courses.find((c) => c.id === courseId) || null
}

export function getCoursesByCategory(category: string): Course[] {
  return courses.filter((c) => c.category === category)
}

export function getCoursesByInstructor(instructorId: string): Course[] {
  return courses.filter((c) => c.instructorId === instructorId)
}

export function getEnrolledCourses(userId: string): Course[] {
  const student = studentData.find((s) => s.userId === userId)
  if (!student) return []
  return courses.filter((c) => student.enrolledCourses.includes(c.id))
}

export function enrollInCourse(userId: string, courseId: string): boolean {
  const student = studentData.find((s) => s.userId === userId)
  if (!student) return false
  if (student.enrolledCourses.includes(courseId)) return false
  student.enrolledCourses.push(courseId)
  student.courseProgress[courseId] = {
    userId: userId,
    courseId: courseId,
    completedLessons: [],
    currentLesson: courses.find((c) => c.id === courseId)?.lessons[0]?.id || "",
    progress: 0,
    startedAt: new Date(),
    lastAccessedAt: new Date(),
  }
  return true
}

export function getCourseProgress(userId: string, courseId: string): StudentProgress | null {
  const student = studentData.find((s) => s.userId === userId)
  if (!student) return null
  return student.courseProgress[courseId] || null
}

export function completeLessonForStudent(userId: string, courseId: string, lessonId: string): { xpEarned: number } {
  const student = studentData.find((s) => s.userId === userId)
  const course = courses.find((c) => c.id === courseId)
  if (!student || !course) return { xpEarned: 0 }

  const progress = student.courseProgress[courseId]
  if (!progress) return { xpEarned: 0 }

  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId)
    const lesson = course.lessons.find((l) => l.id === lessonId)
    const xpEarned = lesson?.xpReward || 0
    student.xp += xpEarned
    progress.progress = Math.round((progress.completedLessons.length / course.lessons.length) * 100)
    progress.lastAccessedAt = new Date()

    // Find next lesson
    const currentIndex = course.lessons.findIndex((l) => l.id === lessonId)
    if (currentIndex < course.lessons.length - 1) {
      progress.currentLesson = course.lessons[currentIndex + 1].id
    }

    return { xpEarned }
  }
  return { xpEarned: 0 }
}

export function getLeaderboard(): { user: User; xp: number; rank: string }[] {
  const studentUsers = users.filter((u) => u.role === "student")
  return studentUsers.map((u) => ({ user: u, xp: u.xp, rank: u.rank })).sort((a, b) => b.xp - a.xp)
}
