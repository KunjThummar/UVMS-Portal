require('dotenv').config();

const express = require('express');
const cors = require('cors');
const startServer = require('./server');
const helmet = require('helmet');
const authRoutes = require('./auth/auth.routes');
const instituteRoutes = require('./institutes/institute.routes');
const departmentRouter = require('./departments/department.routes');
const applicationRoutes = require("./applications/application.routes");
const studentRoutes = require("./students/student.routes");
const studentAdminRoutes = require("./students/admin.routes");
const facultyRoutes = require("./events/faculty.routes");
const facultyAdminRoutes = require("./faculty/admin.routes");
const adminRoutes = require("./events/admin.routes");
const galleryRoutes = require("./gallery/gallery.routes");

const app = express();

// Global Middlewares
app.use(helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }
}));
app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://localhost:5173',
        'https://uvms-frontend.onrender.com'
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Root Route
app.get('/', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'UVMS backend is running' });
});

// Health Route
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', message: 'Server is running smoothly' });
});

app.use('/api/auth', authRoutes);
app.use('/api/institutes', instituteRoutes);
app.use('/api/departments', departmentRouter);
app.use('/api/faculty', facultyRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/admin/students", studentAdminRoutes);
app.use("/api/admin/faculty", facultyAdminRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/gallery", galleryRoutes);

startServer(app);

module.exports = { app };
