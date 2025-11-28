import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Calendar, Users } from "lucide-react";
import axios from "axios";

import { BackgroundGradients } from "@/components/BackgroundGradients";

export const ExamDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [exam, setExam] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`/api/teacher/exams/${id}`)
            .then(response => {
                setExam(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching exam:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!exam) {
        return <div className="min-h-screen flex items-center justify-center">Exam not found</div>;
    }

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden">
            <BackgroundGradients />
            <Navbar />

            <div className="container mx-auto py-24 px-4">
                <Button
                    variant="ghost"
                    className="mb-8 gap-2 pl-0 hover:pl-2 transition-all"
                    onClick={() => navigate("/teacher/dashboard")}
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Button>

                <div className="bg-white border border-gray-200 rounded-xl p-8 mb-8 shadow-sm hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight mb-2">{exam.name}</h1>
                            <div className="flex gap-4 text-muted-foreground text-sm">
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4" />
                                    <span>Section: {exam.targetSection || "All"}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>Year: {exam.targetYear || "All"}</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-3 bg-primary/10 rounded-lg">
                            <FileText className="w-8 h-8 text-primary" />
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-2xl font-bold tracking-tight">Questions ({exam.questions?.length || 0})</h2>

                    {exam.questions?.map((q: any, i: number) => (
                        <div key={q.id} className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all flex gap-6">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                {i + 1}
                            </div>
                            <div className="flex-grow space-y-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-xs font-bold px-2 py-1 rounded-full bg-secondary text-secondary-foreground">
                                            {q.questionType}
                                        </span>
                                    </div>
                                    <div className="text-lg font-medium">
                                        {q.questionType === "TEXT" ? q.textContent : (
                                            <div className="mt-2 p-4 border border-dashed border-border rounded-lg bg-muted/50">
                                                <p className="text-sm text-muted-foreground mb-2">Image Question:</p>
                                                <img
                                                    src={`/uploads/${q.imagePath}`}
                                                    alt="Question"
                                                    className="max-w-full h-auto rounded-lg border border-border"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.onerror = null;
                                                        target.src = "https://placehold.co/600x400?text=Image+Not+Found";
                                                    }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="pl-4 border-l-2 border-green-500/20">
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Model Answer</p>
                                    <p className="text-muted-foreground">{q.modelAnswer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </div>
    );
};
