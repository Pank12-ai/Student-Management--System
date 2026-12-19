
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function UserDashboard() {
    const [user, setUser] = useState(null);
    const [student, setStudent] = useState(null);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchMe = async () => {
            try {
                const response = await api.get("/students/me");
                console.log("FULL API RESPONSE:", response.data);
               console.log("USER:", response.data.user);
               console.log("STUDENT:", response.data.student);


                // Backend returns { user, student }
              setStudent(response.data);
             setUser(response.data.user);

            } catch (err) {
                console.log("Profile error:", err.response?.data || err.message);

                if (err.response?.status === 401) {
                    localStorage.removeItem("token");
                    navigate("/");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchMe();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    if (loading) {
        return (
            <div className="container mt-5">
                Loading dashboard...
            </div>
        );
    }

    if (!user || !student) {
        return (
            <div className="container mt-5">
                Unable to load profile.
            </div>
        );
    }

    const studentId = student._id;

    return (
        <div className="container mt-4 mb-5">

            {/* Dashboard Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2>Student Dashboard</h2>
                    <p className="text-muted">
                        Welcome back, {user.name}!
                    </p>
                </div>

                <button
                    className="btn btn-outline-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

            {/* Statistics Cards */}
            <div className="row mb-4">

                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-primary">
                        <div className="card-body">
                            <h5>My Profile</h5>
                            <h4>{user.name}</h4>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-success">
                        <div className="card-body">
                            <h5>Course</h5>
                            <h4>{student.course || "N/A"}</h4>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-danger">
                        <div className="card-body">
                            <h5>Semester</h5>
                            <h4>{student.semester ?? "N/A"}</h4>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 mb-3">
                    <div className="card text-white bg-warning">
                        <div className="card-body">
                            <h5>Role</h5>
                            <h4>{user.role || "Student"}</h4>
                        </div>
                    </div>
                </div>

            </div>

            {/* Student Details */}
            <h4 className="mb-3">My Details</h4>

            <div className="table-responsive">
                <table className="table table-bordered table-striped">

                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Roll Number</th>
                            <th>Course</th>
                            <th>Semester</th>
                            <th>Gender</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr>
                            <td>{user.name || "N/A"}</td>
                            <td>{user.email || "N/A"}</td>
                            <td>{student.age ?? "N/A"}</td>
                            <td>{student.rollNo ?? "N/A"}</td>
                            <td>{student.course || "N/A"}</td>
                            <td>{student.semester ?? "N/A"}</td>
                            <td>{student.gender || "N/A"}</td>

                            <td>
                                <button
                                    className="btn btn-info btn-sm me-2 mb-1"
                                    onClick={() =>
                                        navigate(`/student/${studentId}`)
                                    }
                                >
                                    View
                                </button>

                                <button
                                    className="btn btn-warning btn-sm mb-1"
                                    onClick={() =>
                                        navigate(`/edit-student/${studentId}`)
                                    }
                                >
                                    Edit
                                </button>
                            </td>
                        </tr>
                    </tbody>

                </table>
            </div>

            {/* Skills and Career Goal */}
            <div className="card mt-4">
                <div className="card-body">
                    <h4>My Skills</h4>

                    <p>
                        {student.skills?.length
                            ? student.skills.join(", ")
                            : "No skills added"}
                    </p>

                    <hr />

                    <h4>Career Goal</h4>

                    <p>
                        {student.careerGoal || "Not specified"}
                    </p>
                </div>
            </div>

            {/* AI Career Analysis */}
            <div className="card mt-4 border-primary">
                <div className="card-body">
                    <h4>AI Career Analysis</h4>

                    <p className="text-muted">
                        Get personalized career guidance based on your
                        skills and future goals.
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={() => navigate("/career-analysis")}
                    >
                        Analyze My Career
                    </button>
                </div>
            </div>

        </div>
    );
}

export default UserDashboard;

