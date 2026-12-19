const Student = require("../Models/Student");
const { analyzeCareer } = require("../Services/aiService");

const careerAnalysis = async (req, res) => {
    try {
        console.log("🔥 AI CONTROLLER STARTED");
        console.log("USER ID:", req.user.id);

        const student = await Student.findOne({
            user: req.user.id
        });
         console.log("STUDENT FOUND:", !!student);

        if (!student) {
            return res.status(404).json({
                message: "Student profile not found"
            });
        }

console.log("AI STUDENT DATA:", {
    course: student.course,
    semester: student.semester,
    skills: student.skills,
    careerGoal: student.careerGoal
});
       

        console.log("🔥 CALLING GEMINI...");

        const analysis = await analyzeCareer(student);

        console.log("🔥 GEMINI RESPONSE RECEIVED");

        res.status(200).json({
            message: "Career analysis generated successfully",
            analysis
        });

    } catch (error) {

        console.error("Career Analysis Error:", error);
       console.error("Error Message:", error.message);
      console.error("Error Status:", error.status);
      console.error("Error Stack:", error.stack);

      

        res.status(500).json({
            message: "Failed to generate career analysis"
        });
    }
};

module.exports = {
    careerAnalysis
};



console.log("AI CONTROLLER EXPORT:", module.exports);
