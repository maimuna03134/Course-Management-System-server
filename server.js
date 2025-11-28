const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock Database
let courses = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    shortDescription: "Learn HTML, CSS, JavaScript, React, Node.js and more",
    description:
      "Master web development from scratch. This comprehensive course covers everything from basic HTML to advanced React, Node.js, and MongoDB. Build real-world projects and become a full-stack developer.",
    price: 89.99,
    instructor: "John Doe",
    duration: "40 hours",
    level: "Beginner",
    category: "Web Development",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    rating: 4.8,
    students: 15420,
  },
  {
    id: 2,
    title: "Python for Data Science",
    shortDescription:
      "Master Python programming for data analysis and machine learning",
    description:
      "Learn Python programming specifically for data science applications. Cover NumPy, Pandas, Matplotlib, Scikit-learn, and machine learning fundamentals. Work on real datasets and projects.",
    price: 79.99,
    instructor: "Sarah Johnson",
    duration: "35 hours",
    level: "Intermediate",
    category: "Data Science",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800&q=80",
    rating: 4.9,
    students: 12890,
  },
  {
    id: 3,
    title: "UI/UX Design Masterclass",
    shortDescription:
      "Create stunning user interfaces and exceptional user experiences",
    description:
      "Learn the principles of UI/UX design, wireframing, prototyping, and design thinking. Master tools like Figma and Adobe XD. Build a professional portfolio of design projects.",
    price: 69.99,
    instructor: "Emily Chen",
    duration: "30 hours",
    level: "Beginner",
    category: "Design",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    rating: 4.7,
    students: 8540,
  },
  {
    id: 4,
    title: "Digital Marketing Complete Course",
    shortDescription: "Master SEO, Social Media, Email Marketing and more",
    description:
      "Comprehensive digital marketing course covering SEO, content marketing, social media strategies, email marketing, and analytics. Learn to create and execute successful marketing campaigns.",
    price: 74.99,
    instructor: "Michael Brown",
    duration: "28 hours",
    level: "Beginner",
    category: "Marketing",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    rating: 4.6,
    students: 9870,
  },
  {
    id: 5,
    title: "Mobile App Development with React Native",
    shortDescription: "Build iOS and Android apps with React Native",
    description:
      "Learn to build cross-platform mobile applications using React Native. Create beautiful, performant apps for both iOS and Android. Deploy to app stores and monetize your applications.",
    price: 94.99,
    instructor: "David Lee",
    duration: "45 hours",
    level: "Intermediate",
    category: "Mobile Development",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    rating: 4.8,
    students: 11250,
  },
  {
    id: 6,
    title: "Cloud Computing with AWS",
    shortDescription: "Master Amazon Web Services and cloud infrastructure",
    description:
      "Complete AWS certification preparation course. Learn EC2, S3, Lambda, RDS, and more. Understand cloud architecture, security, and deployment strategies. Prepare for AWS certification exams.",
    price: 99.99,
    instructor: "Jennifer Wilson",
    duration: "50 hours",
    level: "Advanced",
    category: "Cloud Computing",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    rating: 4.9,
    students: 14560,
  },
];

let nextId = 7;

// Routes

// Get all courses
app.get("/api/courses", (req, res) => {
  res.json(courses);
});

// Get single course
app.get("/api/courses/:id", (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) {
    return res.status(404).json({ message: "Course not found" });
  }
  res.json(course);
});

// Add new course (protected)
app.post("/api/courses", (req, res) => {
  const newCourse = {
    id: nextId++,
    ...req.body,
    rating: 0,
    students: 0,
  };
  courses.push(newCourse);
  res.status(201).json(newCourse);
});

// Delete course (protected)
app.delete("/api/courses/:id", (req, res) => {
  const index = courses.findIndex((c) => c.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "Course not found" });
  }
  courses.splice(index, 1);
  res.json({ message: "Course deleted successfully" });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
