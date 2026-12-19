const crypto = require("crypto");
const nodemailer = require("nodemailer");
const User=require('../Models/User')
const Student=require('../Models/Student') 
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const JWT_SECRET = "mysecretkey";

const register = async (req, res) => {
    let user;

    try {
        const {
    name,
    email,
    password,
    rollNo,
    age,
    gender,
    course,
    semester,
    skills,
    careerGoal
} = req.body;
       

        // 1. Required field validation
        if (
            !name || !email || !password ||
            !rollNo || !age || !gender ||
            !course || !semester || !careerGoal
        ) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        // 2. Password validation
        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        // 3. Check existing email
        const existingUser = await User.findOne({
            email: email.toLowerCase().trim()
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // 4. Check existing roll number
        const existingStudent = await Student.findOne({ rollNo });

        if (existingStudent) {
            return res.status(400).json({
                message: "Roll Number already exists"
            });
        }

        // 5. Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 6. Create User
        user = await User.create({
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: "student"
        });

        // 7. Create Student profile
        const student = await Student.create({
      
            user: user._id,
            rollNo,
            age,
            gender,
            course,
            semester,
            skills: skills || [],
            careerGoal
        });

        // 8. Success response
        return res.status(201).json({
            message: "Student registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            student
        });

    } catch (err) {

        // Remove User if Student creation fails
        if (user) {
            await User.findByIdAndDelete(user._id);
        }

        console.log(err);

        return res.status(500).json({
            message: err.message
        });
    }
};


const login=async(req,res)=>{
    console.log("login api hit")
    console.log(req.body);
    try{
        console.log("Login email:", req.body.email);
console.log("Database:", User.db.name);
console.log("Collection:", User.collection.name);
        //email se user dhundho
    
  const user = await User.findOne({ email: req.body.email }).select("+password");

        //agar user nhi mila
        if(!user){
            return res.status(400).json({
                message:"User not found"
            })
        }
                    console.log("Complete user:", user);

        console.log("User found:", !!user);
console.log("Password received:", !!req.body.password);
console.log("DB password exists:", !!user.password);
console.log("DB password type:", typeof user.password);
        //agar user mila to password check kro
        const ismatch=await bcrypt.compare(req.body.password,user.password);
        if(!ismatch){
            return res.status(401).json({
                  message:"Invalid password"
            })
          
        }
        //agar password match ho gya to token generate
    const token=jwt.sign({
    id:user._id,
    role:user.role},
    JWT_SECRET,{
        expiresIn:"1h"
    }
  )
  res.status(200).json({
    message:"Login successful",
    token ,
    role:user.role 
  })
}
    
    catch(err){
        res.status(500).json({
            message:err.message 
        })
    }
};


const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const student = await Student.findOne({
            user: user._id
        });

        res.status(200).json({
            user,
            student
        });

    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


const forgotPassword = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();

        if (!email) {
            return res.status(400).json({
                message: "Email is required"
            });
        }

        const user = await User.findOne({ email });

        // Same response whether email exists or not
        if (!user) {
            return res.status(200).json({
                message: "If the account exists, a reset link will be sent."
            });
        }

        // Generate secure random token
        const resetToken = crypto.randomBytes(32).toString("hex");

        // Store only hashed token in database
        user.resetPasswordToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        // Token valid for 15 minutes
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();
        const resetLink = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });


        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: user.email,
            subject: "Password Reset Request",
            html: `
                <h2>Password Reset</h2>
                <p>Click the link below to reset your password.</p>
                <a href="${resetLink}">Reset Password</a>
                <p>This link expires in 15 minutes.</p>
                <p>If you did not request this, ignore this email.</p>
            `
        });

        res.status(200).json({
            message: "If the account exists, a reset link will be sent."
        });

    } catch (err) {
        console.log("Forgot Password Error:", err.message);

        res.status(500).json({
            message: "Unable to process password reset request"
        });
    }
};


const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password || password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters"
            });
        }

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Reset link is invalid or expired"
            });
        }

        user.password = await bcrypt.hash(password, 10);

        // Clear token after successful reset
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;

        await user.save();

        res.status(200).json({
            message: "Password reset successful. Please login."
        });

    } catch (err) {
        console.log("Reset Password Error:", err.message);

        res.status(500).json({
            message: "Unable to reset password"
        });
    }
};


module.exports={
    register,
    login,
    getMe ,
    forgotPassword,
    resetPassword

};
