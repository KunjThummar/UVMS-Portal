const authService = require("./auth.service");
const {
    validateStudentRegister,
    validateFacultyRegister,
    validateLogin,
    validateFirstLoginChangePassword,
} = require("./auth.validation");

// ===============================
// Student Registration
// ===============================
const registerStudent = async (req, res) => {
    try {
        const { error, value } = validateStudentRegister(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                errors: error.details.map((err) => err.message),
            });
        }

        const student = await authService.registerStudent(value);

        return res.status(201).json({
            success: true,
            message: "Student registered successfully. Please login.",
            data: student,
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Student Login
// ===============================
const loginStudent = async (req, res) => {
    try {
        const { error, value } = validateLogin(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                errors: error.details.map((err) => err.message),
            });
        }

        const result = await authService.loginStudent(
            value.email,
            value.password
        );

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:
                process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 15 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Student login successful.",
            data: result,
        });
    } catch (error) {
        return res.status(error.statusCode || 401).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Faculty Registration
// ===============================
const registerFaculty = async (req, res) => {
    try {
        const { error, value } = validateFacultyRegister(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                errors: error.details.map((err) => err.message),
            });
        }

        const faculty = await authService.registerFaculty(value);

        return res.status(201).json({
            success: true,
            message: "Faculty registered successfully. Please login.",
            data: faculty,
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Faculty Login
// ===============================
const loginFaculty = async (req, res) => {
    try {
        const { error, value } = validateLogin(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                errors: error.details.map((err) => err.message),
            });
        }

        const result = await authService.loginFaculty(
            value.email,
            value.password
        );

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:
                process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 15 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Faculty login successful.",
            data: result,
        });
    } catch (error) {
        return res.status(error.statusCode || 401).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Admin Login
// ===============================
const loginAdmin = async (req, res) => {
    try {
        const { error, value } = validateLogin(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                errors: error.details.map((err) => err.message),
            });
        }

        const result = await authService.loginAdmin(
            value.email,
            value.password
        );

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:
                process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 15 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Admin login successful.",
            data: result,
        });
    } catch (error) {
        return res.status(error.statusCode || 401).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Unified Email-Based Login
// ===============================
const login = async (req, res) => {
    try {
        const { error, value } = validateLogin(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                errors: error.details.map((err) => err.message),
            });
        }

        const result = await authService.loginByEmail(
            value.email,
            value.password
        );

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:
                process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 15 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            data: result,
        });
    } catch (error) {
        return res.status(error.statusCode || 401).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// Logout
// ===============================
const logout = async (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite:
            process.env.NODE_ENV === "production" ? "none" : "lax",
        path: "/",
    });

    return res.status(200).json({
        success: true,
        message: "Logged out successfully.",
    });
};

// ===============================
// Get Logged-in User
// ===============================
const getMe = async (req, res) => {
    try {
        const profile = await authService.getProfileByRole(
            req.user.id,
            req.user.role
        );

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully.",
            data: profile,
            role: req.user.role,
        });
    } catch (error) {
        return res.status(404).json({
            success: false,
            message: error.message,
        });
    }
};

//forgot Password

const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(400).json({
                success: false,
                message: "Email is required.",
            });
        }
        await authService.forgotPassword(email);
        return res.status(200).json({
            success: true,
            message: "Password reset link has been sent.",
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

//reset password
const resetPassword = async (req, res) => {
    try {
        const token = req.query.token || req.body.token;
        const { newPassword } = req.body;
        if (!token) {
            return res.status(400).json({
                success: false,
                message: "Reset token is required.",
            });
        }
        if (!newPassword || newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters long.",
            });
        }
        await authService.resetPassword(token, newPassword);
        return res.status(200).json({
            success: true,
            message: "Password reset successful. Please login with your new password.",
        });
    } catch (error) {
        return res.status(error.statusCode || 400).json({
            success: false,
            message: error.message,
        });
    }
};

// ===============================
// First Login Change Password
// ===============================
const firstLoginChangePassword = async (req, res) => {
    try {
        const { error, value } = validateFirstLoginChangePassword(req.body);

        if (error) {
            return res.status(400).json({
                success: false,
                errors: error.details.map((err) => err.message),
            });
        }

        const result = await authService.changeFirstLoginPassword(
            req.user.id,
            req.user.role,
            value.newPassword
        );

        res.cookie("token", result.token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite:
                process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 15 * 60 * 1000,
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Password changed successfully.",
            data: result,
        });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            success: false,
            message: error.message,
        });
    }
};

module.exports = {
    registerStudent,
    loginStudent,
    registerFaculty,
    loginFaculty,
    loginAdmin,
    login,
    logout,
    getMe,
    forgotPassword,
    resetPassword,
    firstLoginChangePassword,
};