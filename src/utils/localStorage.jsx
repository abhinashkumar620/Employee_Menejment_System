const employees = [
  {
    id: 1,
    firstName: "Rahul",
    email: "employee1@example.com",
    password: "123",
    taskStats: {
      active: 1,
      newTask: 2,
      completed: 2,
      failed: 1,
    },
    tasks: [
      {
        title: "Build login page",
        description: "Create a responsive login form using React.",
        date: "2025-08-03",
        category: "Development",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Fix navbar bug",
        description: "Resolve the sticky navbar issue on mobile devices.",
        date: "2025-08-01",
        category: "Bug Fix",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Write unit tests",
        description: "Add tests for authentication module.",
        date: "2025-08-02",
        category: "Testing",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@example.com",
    password: "123",
    taskStats: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        title: "Design homepage banner",
        description: "Create a modern homepage hero section in Figma.",
        date: "2025-08-02",
        category: "Design",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Optimize images",
        description: "Compress images for faster page load.",
        date: "2025-08-01",
        category: "Performance",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Create contact form",
        description: "Implement contact form with validation.",
        date: "2025-08-04",
        category: "Development",
        active: true,
        newTask: false,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 3,
    firstName: "Amit",
    email: "employee3@example.com",
    password: "123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        title: "Setup database",
        description: "Initialize MongoDB and connect with backend.",
        date: "2025-07-30",
        category: "Backend",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Document API routes",
        description: "Write Swagger docs for API endpoints.",
        date: "2025-08-01",
        category: "Documentation",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
    ],
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@example.com",
    password: "123",
    taskStats: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        title: "Check browser compatibility",
        description: "Test app in different browsers and list issues.",
        date: "2025-08-03",
        category: "Testing",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Deploy to Vercel",
        description: "Publish app to Vercel for staging review.",
        date: "2025-08-02",
        category: "Deployment",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
    ],
  },
  {
    id: 5,
    firstName: "Vikram",
    email: "employee5@example.com",
    password: "123",
    taskStats: {
      active: 1,
      newTask: 3,
      completed: 2,
      failed: 1,
    },
    tasks: [
      {
        title: "Review PRs",
        description: "Go through open pull requests and leave comments.",
        date: "2025-08-01",
        category: "Code Review",
        active: false,
        newTask: false,
        completed: true,
        failed: false,
      },
      {
        title: "Fix dark mode toggle",
        description: "Resolve flickering issue during dark/light switch.",
        date: "2025-08-03",
        category: "Bug Fix",
        active: true,
        newTask: true,
        completed: false,
        failed: false,
      },
      {
        title: "Add loading spinner",
        description: "Include spinner for slow network conditions.",
        date: "2025-08-02",
        category: "UX",
        active: false,
        newTask: false,
        completed: false,
        failed: true,
      },
    ],
  },
];

const Admin = [
  {
    id: 1,
    firstName: "Suresh",
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("Admin", JSON.stringify(Admin));
};
export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const Admin = JSON.parse(localStorage.getItem("Admin"));
  return { employees, Admin };
};

// export const getLocalStorage = () => {
//   const data = JSON.parse(localStorage.getItem("userData"))
//   return data ? data : { employees: [], Admin: [] }
// }
