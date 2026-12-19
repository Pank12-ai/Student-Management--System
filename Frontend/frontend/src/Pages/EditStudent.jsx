
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

function EditStudent() {
    const { id } = useParams();
    const navigate = useNavigate();

    const role = localStorage.getItem("role");
    const isAdmin = role === "admin";

    const [formData, setFormData] = useState({
        age: "",
        gender: "",
        rollNo: "",
        course: "",
        semester: "",
        skills: "",
        careerGoal: ""
    });

    useEffect(() => {
        fetchStudent();
    }, [id]);

    const fetchStudent = async () => {
        try {
            // Admin gets a particular student.
            // Student gets their own profile.
            const response = isAdmin
                ? await api.get(`/students/${id}`)
                : await api.get("/students/me");

            const student = response.data.student || response.data;

            setFormData({
                age: student.age ?? "",
                gender: student.gender ?? "",
                rollNo: student.rollNo ?? "",
                course: student.course ?? "",
                semester: student.semester ?? "",
                skills: student.skills?.join(", ") ?? "",
                careerGoal: student.careerGoal ?? ""
            });

        } catch (err) {
            console.log("GET Error:", err.response?.data || err.message);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let updateData;

            if (isAdmin) {
                updateData = {
                    age: Number(formData.age),
                    gender: formData.gender,
                    rollNo: Number(formData.rollNo),
                    course: formData.course,
                    semester: Number(formData.semester)
                };
            } else {
                updateData = {
                    age: Number(formData.age),
                    gender: formData.gender,
                    skills: formData.skills
                        .split(",")
                        .map(skill => skill.trim())
                        .filter(Boolean),
                    careerGoal: formData.careerGoal
                };
            }

            // Different API endpoints for different roles
            const response = isAdmin
                ? await api.put(`/students/${id}`, updateData)
                : await api.put("/students/me", updateData);

            console.log("PUT Response:", response.data);

            alert("Student profile updated successfully!");

            navigate(isAdmin ? "/home" : "/user-dashboard");

        } catch (err) {
            console.log("Update Error:", err.response?.data || err.message);
        }
    };

    return (
        <div className="container mt-4">

            <h2>{isAdmin ? "Edit Student" : "Edit My Profile"}</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="number"
                    name="age"
                    placeholder="Age"
                    value={formData.age}
                    className="form-control mb-3"
                    onChange={handleChange}
                    required
                />

                <select
                    name="gender"
                    className="form-control mb-3"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                
{isAdmin ? (
    <>
        <input
            type="number"
            name="rollNo"
            placeholder="Roll Number"
            value={formData.rollNo}
            className="form-control mb-3"
            onChange={handleChange}
            required
        />

        <select
            name="course"
            className="form-control mb-3"
            value={formData.course}
            onChange={handleChange}
            required
        >
            <option value="">Select Course</option>
            <option value="MCA">MCA</option>
            <option value="BCA">BCA</option>
            <option value="BTech">BTech</option>
        </select>

        <input
            type="number"
            name="semester"
            placeholder="Semester"
            min="1"
            max="8"
            value={formData.semester}
            className="form-control mb-3"
            onChange={handleChange}
            required
        />
    </>
) : (
    <>
        <input
            type="text"
            name="skills"
            placeholder="Skills (comma separated)"
            value={formData.skills}
            className="form-control mb-3"
            onChange={handleChange}
        />

        <textarea
            name="careerGoal"
            placeholder="Career Goal"
            value={formData.careerGoal}
            className="form-control mb-3"
            onChange={handleChange}
            required
        />
    </>
)}

                 
            


                <button type="submit" className="btn btn-success me-2">
                    Update Profile
                </button>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate(-1)}
                >
                    Back
                </button>

            </form>
        </div>
    );
}

export default EditStudent;
