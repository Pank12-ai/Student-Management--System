
import { useState } from "react";
import api from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        rollNo: "",
        age: "",
        gender: "",
        course: "",
        semester: "",
        skills: "",
        careerGoal: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/auth/register", {
                ...formData,
                rollNo: Number(formData.rollNo),
                age: Number(formData.age),
                semester: Number(formData.semester),
                skills: formData.skills
                    .split(",")
                    .map(skill => skill.trim())
                    .filter(Boolean)
            });

            alert(response.data.message);
            navigate("/login");

        } catch (err) {
            alert(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="container mt-5">
            <h2>Student Registration</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" placeholder="Full Name"
                    value={formData.name} onChange={handleChange}
                    required className="form-control mb-3" />

                <input name="email" type="email" placeholder="Email"
                    value={formData.email} onChange={handleChange}
                    required className="form-control mb-3" />

                <input name="password" type="password" placeholder="Password (minimum 8 characters)"
                    value={formData.password} onChange={handleChange}
                    minLength={8} required className="form-control mb-3" />

                <input name="rollNo" type="number" placeholder="Roll Number"
                    value={formData.rollNo} onChange={handleChange}
                    required className="form-control mb-3" />

                <input name="age" type="number" placeholder="Age"
                    value={formData.age} onChange={handleChange}
                    min={22} required className="form-control mb-3" />

                <select name="gender" value={formData.gender}
                    onChange={handleChange} required
                    className="form-control mb-3">
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <select name="course" value={formData.course}
                    onChange={handleChange} required
                    className="form-control mb-3">
                    <option value="">Select Course</option>
                    <option value="MCA">MCA</option>
                    <option value="BCA">BCA</option>
                    <option value="BTech">BTech</option>
                </select>

                <input name="semester" type="number" placeholder="Semester"
                    value={formData.semester} onChange={handleChange}
                    min={1} max={8} required className="form-control mb-3" />

                <input name="skills" placeholder="Skills (Java, React, SQL)"
                    value={formData.skills} onChange={handleChange}
                    className="form-control mb-3" />

                <textarea name="careerGoal" placeholder="Career Goal"
                    value={formData.careerGoal} onChange={handleChange}
                    required className="form-control mb-3" />

                <button type="submit" className="btn btn-primary">
                    Register
                </button>
            </form>

            <p className="mt-3">
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

export default Register;
