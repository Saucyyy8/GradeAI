import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { PlusCircle, FileText, Users, Calendar, Zap } from "lucide-react";
import axios from "axios";
import { FeaturesList } from "@/components/FeaturesList";
import { useNavigate, Link } from "react-router-dom"; // Added Link

import { BackgroundGradients } from "@/components/BackgroundGradients";
import AnalyticsDashboard from '../components/AnalyticsDashboard'; // Corrected import statement

export const TeacherDashboard = () => { // Kept export const
    const [exams, setExams] = useState<any[]>([]); // Kept original type annotation
    const [loading, setLoading] = useState(true); // Added loading state
    const [error, setError] = useState(""); // Added error state
    const navigate = useNavigate(); // Kept navigate

    useEffect(() => {
        fetchExams();
    }, []);

    const fetchExams = async () => {
        try {
            const response = await axios.get("/api/teacher/exams");
            if (Array.isArray(response.data)) { // Kept original array check
                setExams(response.data);
            } else {
                console.error("Expected array but got:", response.data);
                setExams([]);
            }
            setLoading(false);
        } catch (error) {
            console.error("Error fetching exams:", error);
            setError("Failed to load exams.");
            setExams([]); // Ensure exams is an empty array on error
            setLoading(false);
        }
    };

    // Added loading and error handling for display
    if (loading) {
        return (
            <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden">
                <BackgroundGradients />
                <Navbar />
                <div className="container mx-auto py-24 px-4 text-center">Loading exams...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden">
                <BackgroundGradients />
                <Navbar />
                <div className="container mx-auto py-24 px-4 text-center text-red-500">{error}</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden">
            <BackgroundGradients />
            <Navbar />

            <div className="container mx-auto py-24 px-4">
                <FeaturesList />

                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Teacher Dashboard</h1>
                        <p className="text-muted-foreground">Manage your exams and view student performance.</p> {/* Updated text */}
                    </div>
                    <Link to="/teacher/create-exam"> {/* Changed to Link and updated path */}
                        <Button className="gap-2 shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all"> {/* Updated styling */}
                            <PlusCircle className="w-4 h-4" /> Create New Exam {/* Updated icon and text */}
                        </Button>
                    </Link>
                </div>

                <AnalyticsDashboard role="teacher" /> {/* Added AnalyticsDashboard */}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"> {/* Updated grid styling */}
                    {exams.map((exam) => (
                        <div key={exam.id} className="p-6 rounded-xl bg-white border border-gray-200 hover:border-blue-500/50 transition-all shadow-sm hover:shadow-md">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 rounded-lg bg-blue-50">
                                    <FileText className="w-6 h-6 text-blue-600" />
                                </div>
                                <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-50 text-blue-700">
                                    ID: {exam.id}
                                </span>
                            </div>

                            <h3 className="text-xl font-semibold mb-2">{exam.name}</h3>

                            <div className="space-y-2 mb-6">
                                <div className="flex items-center text-sm text-muted-foreground gap-2">
                                    <Users className="w-4 h-4 text-blue-600" />
                                    <span>Section: {exam.targetSection || "All"}</span>
                                </div>
                                <div className="flex items-center text-sm text-muted-foreground gap-2">
                                    <Calendar className="w-4 h-4 text-blue-600" />
                                    <span>Year: {exam.targetYear || "All"}</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                    onClick={() => navigate(`/teacher/exams/${exam.id}`)}
                                >
                                    View
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                                    onClick={() => navigate(`/teacher/exams/${exam.id}/submissions`)}
                                >
                                    Submissions
                                </Button>
                            </div>
                        </div>
                    ))}

                    {exams.length === 0 && (
                        <div className="col-span-full text-center py-20 text-muted-foreground">
                            No exams found. Create one to get started.
                        </div>
                    )}
                </div>

                {/* Why GradeAI Section */}
                <div className="mt-20 border-t border-gray-200 pt-12">
                    <h2 className="text-2xl font-bold mb-8 text-center">Why GradeAI?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                            <div className="p-3 rounded-lg bg-cyan-50 w-fit mb-4">
                                <Zap className="w-6 h-6 text-cyan-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Automated Grading</h3>
                            <p className="text-muted-foreground">Save hours of manual work by letting AI grade your exams instantly.</p>
                        </div>
                        <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                            <div className="p-3 rounded-lg bg-purple-50 w-fit mb-4">
                                <FileText className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Instant Feedback</h3>
                            <p className="text-muted-foreground">Provide students with immediate, detailed feedback to accelerate learning.</p>
                        </div>
                        <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                            <div className="p-3 rounded-lg bg-pink-50 w-fit mb-4">
                                <Users className="w-6 h-6 text-pink-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Detailed Analytics</h3>
                            <p className="text-muted-foreground">Identify gaps in understanding with comprehensive class performance metrics.</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};
