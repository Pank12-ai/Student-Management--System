
import { useState } from "react";
import api from "../services/api";

function CareerAnalysis() {

    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAnalysis = async () => {
        try {
            setLoading(true);
            setError("");
            setAnalysis(null);

            const response = await api.post("/ai/career-analysis");

            setAnalysis(response.data.analysis);

        } catch (err) {
            console.log("AI Error:", err.response?.data);
            setError(
                err.response?.data?.message ||
                "Career analysis failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-5">

            <h2>AI Career Analysis</h2>

            <p className="text-muted">
                Get personalized career guidance based on your
                registered skills, academic details and career goal.
            </p>

            <button
                className="btn btn-primary"
                onClick={handleAnalysis}
                disabled={loading}
            >
                {loading ? "Analyzing..." : "Generate Career Analysis"}
            </button>

            {error && (
                <div className="alert alert-danger mt-3">
                    {error}
                </div>
            )}

            {analysis && (
                <div className="card mt-4">
                    <div className="card-header">
                        <h5>Career Analysis Result</h5>
                    </div>

                    <div className="card-body">
                        <pre style={{ whiteSpace: "pre-wrap" }}>
                            {typeof analysis === "string"
                                ? analysis
                                : JSON.stringify(analysis, null, 2)}
                        </pre>
                    </div>
                </div>
            )}

        </div>
    );
}

export default CareerAnalysis;
