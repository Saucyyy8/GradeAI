import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Upload, CheckCircle2 } from "lucide-react";
import axios from "axios";

import { BackgroundGradients } from "@/components/BackgroundGradients";

export const TakeExamPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [exam, setExam] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [answers, setAnswers] = useState<{ [key: number]: { text: string; file: File | null } }>({});
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        axios.get(`/api/student/exams`)
            .then(response => {
                const foundExam = response.data.find((e: any) => e.id === Number(id));
                if (foundExam) {
                    setExam(foundExam);
                    // Initialize answers
                    const initialAnswers: any = {};
                    foundExam.questions.forEach((q: any) => {
                        initialAnswers[q.id] = { text: "", file: null };
                    });
                    setAnswers(initialAnswers);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching exam:", error);
                setLoading(false);
            });
    }, [id]);

    const handleTextChange = (questionId: number, text: string) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: { ...prev[questionId], text }
        }));
    };

    const handleFileChange = (questionId: number, file: File | null) => {
        setAnswers(prev => ({
            ...prev,
            [questionId]: { ...prev[questionId], file }
        }));
    };

    const [showConfirm, setShowConfirm] = useState(false);

    const handleSubmitClick = () => {
        setShowConfirm(true);
    };

    const [showScoreModal, setShowScoreModal] = useState(false);
    const [finalScore, setFinalScore] = useState<number | null>(null);

    const confirmSubmit = async () => {
        setShowConfirm(false);
        setSubmitting(true);
        const formData = new FormData();

        Object.keys(answers).forEach(key => {
            const qId = Number(key);
            const answer = answers[qId];
            if (answer.text) {
                formData.append(`textAnswer_${qId}`, answer.text);
            }
            if (answer.file) {
                formData.append(`imageAnswer_${qId}`, answer.file);
            }
        });

        try {
            const response = await axios.post(`/api/student/exams/${id}/submit`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });
            setFinalScore(response.data.totalScore);
            setShowScoreModal(true);
        } catch (error) {
            console.error("Error submitting exam:", error);
            alert("Failed to submit exam. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!exam) return <div className="min-h-screen flex items-center justify-center">Exam not found</div>;

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden">
            <BackgroundGradients />
            <Navbar />

            <div className="container mx-auto py-24 px-4">
                <Button
                    variant="ghost"
                    className="mb-8 gap-2 pl-0 hover:pl-2 transition-all"
                    onClick={() => navigate("/student/dashboard")}
                >
                    <ArrowLeft className="w-4 h-4" /> Cancel & Return
                </Button>

                <div className="max-w-4xl mx-auto">
                    <div className="mb-8 flex justify-between items-end">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight mb-2">{exam.name}</h1>
                            <p className="text-muted-foreground">Answer all questions below</p>
                        </div>
                        <div className="flex items-center gap-2 text-orange-500 font-medium bg-orange-500/10 px-4 py-2 rounded-full border border-orange-200">
                            <Clock className="w-4 h-4" />
                            <span>Exam in Progress</span>
                        </div>
                    </div>

                    <div className="space-y-8">
                        {exam.questions.map((q: any, index: number) => (
                            <div key={q.id} className="p-8 rounded-xl bg-card border border-border shadow-sm">
                                <div className="flex gap-4 mb-6">
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                                        {index + 1}
                                    </div>
                                    <div className="flex-grow">
                                        <div className="text-lg font-medium leading-relaxed">
                                            {/* Always show text content if available (it contains extracted text for images) */}
                                            {q.textContent && (
                                                <div className="mb-4">
                                                    {q.textContent}
                                                </div>
                                            )}

                                            {/* Show image if it's an image question */}
                                            {q.questionType === "IMAGE" && q.imagePath && (
                                                <div>
                                                    <p className="text-sm text-muted-foreground mb-2">Original Image:</p>
                                                    <div className="rounded-lg overflow-hidden border border-border bg-muted/50 inline-block max-w-full">
                                                        <img
                                                            src={`/uploads/${q.imagePath}`}
                                                            alt="Question"
                                                            className="max-w-full h-auto max-h-[400px] object-contain"
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="pl-12 space-y-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Your Answer (Text)</label>
                                        <textarea
                                            className="flex min-h-[120px] w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            placeholder={answers[q.id]?.file ? "Remove image to type text..." : "Type your answer here..."}
                                            value={answers[q.id]?.text || ""}
                                            onChange={(e) => handleTextChange(q.id, e.target.value)}
                                            disabled={!!answers[q.id]?.file}
                                        />
                                        {answers[q.id]?.file && (
                                            <p className="text-xs text-amber-600 mt-1 font-medium">
                                                * Text input disabled because an image is uploaded. Remove the image to type text.
                                            </p>
                                        )}
                                    </div>

                                    <div className="relative py-2">
                                        <div className="absolute inset-0 flex items-center">
                                            <span className="w-full border-t border-border" />
                                        </div>
                                        <div className="relative flex justify-center text-xs uppercase">
                                            <span className="bg-card px-2 text-muted-foreground font-bold">OR</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium mb-3">Upload an image</label>
                                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                                            <input
                                                type="file"
                                                accept="image/*"
                                                id={`file-${q.id}`}
                                                className="hidden"
                                                onChange={(e) => handleFileChange(q.id, e.target.files?.[0] || null)}
                                                disabled={!!answers[q.id]?.text}
                                            />
                                            <Button
                                                type="button"
                                                variant="outline"
                                                onClick={() => document.getElementById(`file-${q.id}`)?.click()}
                                                className="gap-2 w-full sm:w-auto border-2 border-input shadow-sm hover:bg-accent hover:border-primary/50 transition-all"
                                                disabled={!!answers[q.id]?.text}
                                            >
                                                <Upload className="w-4 h-4" />
                                                {answers[q.id]?.file ? "Change Image" : "Choose Image File"}
                                            </Button>
                                            {answers[q.id]?.file && (
                                                <div className="flex items-center gap-2">
                                                    <span className="text-sm text-green-600 font-medium flex items-center gap-2 bg-green-50 px-3 py-2 rounded-md border border-green-200">
                                                        <CheckCircle2 className="w-4 h-4" />
                                                        {answers[q.id]?.file?.name}
                                                    </span>
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-red-500 hover:text-red-700 hover:bg-red-50"
                                                        onClick={() => handleFileChange(q.id, null)}
                                                    >
                                                        Remove
                                                    </Button>
                                                </div>
                                            )}
                                            {answers[q.id]?.text && (
                                                <p className="text-xs text-amber-600 font-medium">
                                                    * Image upload disabled because text is entered. Clear text to upload image.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 flex justify-end">
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 py-6 gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                            onClick={handleSubmitClick}
                            disabled={submitting}
                        >
                            {submitting ? "Submitting..." : "Submit Exam"}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Custom Confirmation Modal */}
            {showConfirm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white text-black border border-gray-200 rounded-xl shadow-lg max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-bold mb-2">Submit Exam?</h3>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to submit? You won't be able to change your answers after this.
                        </p>
                        <div className="flex justify-end gap-3">
                            <Button variant="ghost" onClick={() => setShowConfirm(false)} className="hover:bg-gray-100">
                                Cancel
                            </Button>
                            <Button onClick={confirmSubmit} className="bg-black text-white hover:bg-gray-800">
                                Confirm Submit
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Score Modal */}
            {showScoreModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white text-black border border-gray-200 rounded-xl shadow-lg max-w-md w-full p-6 animate-in fade-in zoom-in duration-200 text-center">
                        <div className="mb-4 flex justify-center">
                            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                                <CheckCircle2 className="h-8 w-8 text-green-600" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Exam Submitted!</h3>
                        <p className="text-gray-600 mb-6">
                            Your exam has been successfully submitted and graded.
                        </p>

                        <div className="bg-gray-50 p-4 rounded-lg mb-6">
                            <p className="text-sm text-muted-foreground uppercase font-bold mb-1">Your Score</p>
                            <p className="text-4xl font-extrabold text-primary">{finalScore !== null ? finalScore : "0"}<span className="text-lg text-muted-foreground font-normal">/{exam ? exam.questions.reduce((acc: number, q: any) => acc + (q.maxScore || 10), 0) : 100}</span></p>
                        </div>

                        <Button
                            onClick={() => navigate("/student/dashboard")}
                            className="w-full bg-black text-white hover:bg-gray-800 size-lg"
                        >
                            Return to Dashboard
                        </Button>
                    </div>
                </div>
            )}
            <Footer />
        </div>
    );
};
