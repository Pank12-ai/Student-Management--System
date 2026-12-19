const {GoogleGenAI} = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const analyzeCareer = async (student) => {

const prompt = `
You are an AI career advisor for college students.

Analyze this student's profile and provide personalized career guidance.

Student Profile:
Course: ${student.course}
Semester: ${student.semester}
Skills: ${(student.skills || []).join(", ")}
Career Goal: ${student.careerGoal || "Not specified"}

Provide:

1. Career Recommendation
2. Current Strengths
3. Skill Gaps
4. Recommended Skills to Learn
5. Next Steps

IMPORTANT RULES:
- Use ONLY the information explicitly provided in the student profile.
- Do not assume the student's graduation date or available preparation time.
- Do not assume subjects, technologies, certifications, or experience that are not listed.
- If a career goal is provided, make it the PRIMARY target.
- Do not introduce an alternative career path unless the student's current profile clearly conflicts with the stated goal.
- Never list an existing skill as a skill gap.
- Do not make claims such as "this technology is more attractive to recruiters" unless the recommendation is directly justified by the student's profile.
- Do not give generic advice.
- Every recommendation must be connected to the student's current skills, career goal, course, or semester.
- Keep recommendations practical and placement-oriented.
`;
try {
    const response = await ai.models.generateContent({
                        model:"gemini-3.6-flash",
                        contents:prompt 

})
return response.text ;
}catch (error) {
    console.error("Gemini API Error", error);
    throw error ;
 }
};

   
module.exports = {

    analyzeCareer
}




























































































































































































