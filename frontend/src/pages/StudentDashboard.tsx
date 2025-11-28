import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { FileText, CheckCircle, Clock, Code, Database, Cpu } from "lucide-react";
import axios from "axios";
import { FeaturesList } from "@/components/FeaturesList";

import { BackgroundGradients } from "@/components/BackgroundGradients";

import AnalyticsDashboard from '../components/AnalyticsDashboard';

export const StudentDashboard = () => {
    const [exams, setExams] = useState<any[]>([]);
    const [submissions, setSubmissions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [examsRes, submissionsRes] = await Promise.all([
                    axios.get("/api/student/exams"),
                    axios.get("/api/student/submissions")
                ]);
                setExams(examsRes.data);
                setSubmissions(submissionsRes.data);
            } catch (err) {
                console.error("Failed to fetch data", err);
                setError("Failed to load dashboard data.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const getScore = (examId: number) => {
        return submissions.find(s => s.exam.id === examId);
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden">
                <BackgroundGradients />
                <Navbar />
                <div className="container mx-auto py-24 px-4 text-center">Loading dashboard...</div>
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
        <div className="relative min-h-screen bg-background overflow-hidden">
            <BackgroundGradients />
            <Navbar />

            <div className="relative z-10 container mx-auto px-4 py-8 max-w-7xl">
                <h1 className="text-3xl font-bold tracking-tight mb-2 text-foreground">Student Dashboard</h1>
                <p className="text-muted-foreground mb-8">View your exams and check your results.</p>

                <AnalyticsDashboard role="student" />

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {exams.map((exam) => {
                        const submission = getScore(exam.id);

                        return (
                            <div key={exam.id} className="p-6 rounded-xl bg-white border border-gray-200 hover:border-blue-500/50 transition-all shadow-sm hover:shadow-md relative overflow-hidden">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="p-2 bg-primary/10 rounded-lg">
                                        <FileText className="w-6 h-6 text-primary" />
                                    </div>
                                    {submission ? (
                                        <div className="flex items-center gap-1 text-green-500 text-sm font-medium">
                                            <CheckCircle className="w-4 h-4" /> Completed
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-1 text-muted-foreground text-sm">
                                            <Clock className="w-4 h-4" /> Available
                                        </div>
                                    )}
                                </div>

                                <h3 className="text-xl font-bold mb-2">{exam.name}</h3>
                                <div className="space-y-1 text-sm text-muted-foreground mb-6">
                                    <p>Year: {exam.targetYear}</p>
                                    <p>Section: {exam.targetSection}</p>
                                </div>

                                {submission ? (
                                    <div className="mt-4 pt-4 border-t border-border">
                                        <div className="flex justify-between items-center mb-2">
                                            <p className="text-sm text-muted-foreground">Your Score</p>
                                            <Button
                                                variant="link"
                                                className="h-auto p-0 text-primary"
                                                onClick={() => window.location.href = `/student/exams/${exam.id}/result`}
                                            >
                                                View Answers
                                            </Button>
                                        </div>
                                        <p className="text-2xl font-bold text-primary">
                                            {submission.totalScore}/{exam.questions ? exam.questions.reduce((acc: number, q: any) => acc + (q.maxScore || 10), 0) : 100}
                                            <span className={`ml-2 text-lg ${submissions.find(s => s.exam.id === exam.id)?.grade === 'F' ? 'text-red-500' :
                                                submissions.find(s => s.exam.id === exam.id)?.grade === 'A' ? 'text-green-600' : 'text-blue-600'
                                                }`}>
                                                ({submissions.find(s => s.exam.id === exam.id)?.grade || '-'})
                                            </span>
                                        </p>
                                    </div>
                                ) : (
                                    <Button
                                        className="w-full border-2 border-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm transition-all"
                                        onClick={() => window.location.href = `/student/exams/${exam.id}/take`}
                                    >
                                        Take Exam
                                    </Button>
                                )}
                            </div>
                        );
                    })}

                    {exams.length === 0 && (
                        <div className="col-span-full text-center py-20 text-muted-foreground">
                            No exams available for your section.
                        </div>
                    )}
                </div>

                {/* Tech Stack Section */}
                <div className="mt-20 border-t border-gray-200 pt-12">
                    <h2 className="text-2xl font-bold mb-8 text-center">Tech Stack Used in GradeAI</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                            <div className="p-3 rounded-lg bg-blue-50 w-fit mb-4">
                                <Code className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Frontend</h3>
                            <p className="text-muted-foreground">Built with React, TypeScript, Tailwind CSS, and Framer Motion for a smooth UI.</p>
                        </div>
                        <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                            <div className="p-3 rounded-lg bg-green-50 w-fit mb-4">
                                <Database className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Backend</h3>
                            <p className="text-muted-foreground">Powered by Java Spring Boot and MySQL for robust data management.</p>
                        </div>
                        <div className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm">
                            <div className="p-3 rounded-lg bg-purple-50 w-fit mb-4">
                                <Cpu className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="text-lg font-semibold mb-2">Artificial Intelligence</h3>
                            <p className="text-muted-foreground">Utilizing Qwen 2.5 VL and Google Vision API for advanced grading capabilities.</p>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};
