const Joi = require("joi");    //checks whether the data is valid or not before it reaches service or database.

const objectId = Joi.string().regex(/^[0-9a-fA-F]{24}$/);

const UNIVERSITY_STUDENT_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@charusat\.edu\.in$/;

const UNIVERSITY_FACULTY_EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@charusat\.ac\.in$/;

const MOBILE_NUMBER_REGEX = /^[0-9]{10}$/;

const STRONG_PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

const passwordRule = Joi.string()
    .pattern(STRONG_PASSWORD_REGEX)
    .required()
    .messages({
        "string.pattern.base":
            "Password must be at least 8 characters and include at least 1 uppercase letter, 1 number, and 1 special character.",
    });

const studentRegisterSchema = Joi.object({
    fullName: Joi.string().trim().required(),

    studentId: Joi.string().trim().required(),

    email: Joi.string()
        .trim()
        .lowercase()
        .pattern(UNIVERSITY_STUDENT_EMAIL_REGEX)
        .required()
        .messages({
            "string.pattern.base":  
                "Only official university student email is allowed.",
        }),

    mobileNumber: Joi.string()
        .trim()
        .pattern(MOBILE_NUMBER_REGEX)
        .required()
        .messages({
            "string.pattern.base":
                "Mobile number must be a valid 10-digit number.",
        }),

    password: passwordRule,

    instituteId: objectId.required(),

    departmentId: objectId.required(),

    semester: Joi.number().integer().min(1).max(12).required(),
});

const facultyRegisterSchema = Joi.object({
    fullName: Joi.string().trim().required(),

    facultyCode: Joi.string().trim().required(),

    email: Joi.string()
        .trim()
        .lowercase()
        .pattern(UNIVERSITY_FACULTY_EMAIL_REGEX)
        .required()
        .messages({
            "string.pattern.base":
                "Only official university faculty email is allowed.",
        }),

    mobileNumber: Joi.string()
        .trim()
        .pattern(MOBILE_NUMBER_REGEX)
        .required()
        .messages({
            "string.pattern.base":
                "Mobile number must be a valid 10-digit number.",
        }),

    password: passwordRule,

    instituteId: objectId.required(),

    departmentId: objectId.required(),
});

const loginSchema = Joi.object({
    email: Joi.string().email().trim().lowercase().required(),

    password: Joi.string().required(),
});

const firstLoginChangePasswordSchema = Joi.object({
    newPassword: passwordRule,
});

const adminSeedSchema = Joi.object({
    fullName: Joi.string().trim().required(),

    email: Joi.string().email().trim().lowercase().required(),

    mobileNumber: Joi.string()
        .trim()
        .pattern(MOBILE_NUMBER_REGEX)
        .optional(),

    password: Joi.string().min(6).required(),

    seedSecret: Joi.string().required(),
});

const validateStudentRegister = (data) =>
    studentRegisterSchema.validate(data, {
        abortEarly: false,
        stripUnknown: true,
    });

const validateFacultyRegister = (data) =>
    facultyRegisterSchema.validate(data, {
        abortEarly: false,
        stripUnknown: true,
    });

const validateLogin = (data) =>
    loginSchema.validate(data, {
        abortEarly: false,
        stripUnknown: true,
    });

const validateAdminSeed = (data) =>
    adminSeedSchema.validate(data, {
        abortEarly: false,
        stripUnknown: true,
    });

const validateFirstLoginChangePassword = (data) =>
    firstLoginChangePasswordSchema.validate(data, {
        abortEarly: false,
        stripUnknown: true,
    });

module.exports = {
    validateStudentRegister,
    validateFacultyRegister,
    validateLogin,
    validateAdminSeed,
    validateFirstLoginChangePassword,
};
