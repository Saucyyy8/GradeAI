import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, XCircle, FileText, Image as ImageIcon, Award } from "lucide-react";
import axios from "axios";

import { BackgroundGradients } from "@/components/BackgroundGradients";

export const StudentExamResultPage = () => {
    const { id } = useParams(); // This is the EXAM ID
    const navigate = useNavigate();
    const [submission, setSubmission] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [revalModalOpen, setRevalModalOpen] = useState(false);

    useEffect(() => {
        // We need to find the submission for this exam.
        // Since we don't have a direct "get submission by exam id" endpoint that returns a SINGLE submission (we have list),
        // we'll fetch all submissions for the student and find the one for this exam.
        axios.get("/api/student/submissions")
            .then(response => {
                const found = response.data.find((s: any) => s.exam.id === Number(id));
                if (found) {
                    setSubmission(found);
                } else {
                    setError("Submission not found.");
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching submissions:", err);
                setError("Failed to load submission.");
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
    if (!submission) return <div className="min-h-screen flex items-center justify-center">No submission found.</div>;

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
                    <ArrowLeft className="w-4 h-4" /> Back to Dashboard
                </Button>

                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">{submission.exam.name} - Results</h1>
                    <div className="flex items-center gap-4">
                        <p className="text-muted-foreground">Submitted on: {new Date(submission.submittedAt).toLocaleString()}</p>
                        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
                            Score: {submission.totalScore}/{submission.answers.reduce((acc: number, curr: any) => acc + (curr.question.maxScore || 10), 0)}
                        </div>
                    </div>
                </div>

                <div className="flex justify-end mb-8">
                    <Button
                        variant="outline"
                        className="gap-2"
                        onClick={() => setRevalModalOpen(true)}
                    >
                        <FileText className="w-4 h-4" /> Request Re-evaluation
                    </Button>
                </div>

                <div className="space-y-8">
                    {submission.answers.map((answer: any, index: number) => (
                        <div key={answer.id} className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-semibold">Question {index + 1}</h3>
                                <div className={`px-3 py-1 rounded-full text-sm font-medium ${answer.score >= (answer.question.maxScore || 10) ? "bg-green-100 text-green-700" :
                                    answer.score > 0 ? "bg-yellow-100 text-yellow-700" :
                                        "bg-red-100 text-red-700"
                                    }`}>
                                    Score: {answer.score}/{answer.question.maxScore || 10}
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="text-muted-foreground mb-2 text-sm uppercase font-bold">Question Content</p>
                                <div className="p-4 bg-muted/30 rounded-lg border border-border/50">
                                    {/* Display Question Text */}
                                    {answer.question.textContent && (
                                        <p className="whitespace-pre-wrap mb-2">{answer.question.textContent}</p>
                                    )}
                                    {/* Display Question Image if exists */}
                                    {answer.question.imagePath && (
                                        <div className="mt-2">
                                            <img
                                                src={`/uploads/${answer.question.imagePath}`}
                                                alt="Question"
                                                className="max-h-60 rounded-md border border-border"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div>
                                <p className="text-muted-foreground mb-2 text-sm uppercase font-bold">Your Answer</p>
                                <div className="p-4 bg-background rounded-lg border border-border">
                                    {answer.answerType === "TEXT" ? (
                                        <div className="flex items-start gap-3">
                                            <FileText className="w-5 h-5 text-muted-foreground mt-0.5" />
                                            <p className="whitespace-pre-wrap">{answer.textContent}</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {answer.imagePath && (
                                                <div className="flex items-center gap-2 mb-2">
                                                    <ImageIcon className="w-4 h-4 text-muted-foreground" />
                                                    <span className="text-sm text-muted-foreground">Image Submission</span>
                                                </div>
                                            )}
                                            {answer.imagePath && (
                                                <img
                                                    src={`/uploads/${answer.imagePath}`}
                                                    alt="Student Answer"
                                                    className="max-h-60 rounded-md border border-border"
                                                />
                                            )}
                                            {/* Display extracted text for image answers */}
                                            {answer.textContent && (
                                                <div className="mt-2 p-3 bg-muted/50 rounded text-sm">
                                                    <p className="font-semibold text-xs text-muted-foreground mb-1">Google Vision Extracted Text:</p>
                                                    <p>{answer.textContent}</p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* AI Justification */}
                                {answer.justification && (
                                    <div className={`mt-4 p-4 border rounded-lg ${answer.gradedBy === 'TEACHER' ? 'bg-amber-50 border-amber-100' : 'bg-blue-50 border-blue-100'}`}>
                                        <div className="flex justify-between items-center mb-1">
                                            <p className={`text-sm font-bold ${answer.gradedBy === 'TEACHER' ? 'text-amber-800' : 'text-blue-800'}`}>
                                                {answer.gradedBy === 'TEACHER' ? 'Teacher Feedback' : 'AI Justification'}
                                            </p>
                                            {answer.gradedBy === 'TEACHER' && (
                                                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-200 text-amber-800">
                                                    Overruled
                                                </span>
                                            )}
                                        </div>
                                        <p className={`text-sm ${answer.gradedBy === 'TEACHER' ? 'text-amber-700' : 'text-blue-700'}`}>{answer.justification}</p>
                                    </div>
                                )}

                                {/* Lesson Dropdown */}
                                {answer.lesson && (
                                    <div className="mt-4">
                                        <details className="group">
                                            <summary className="flex items-center gap-2 cursor-pointer text-sm font-medium text-primary hover:text-primary/80 transition-colors list-none">
                                                <div className="bg-primary/10 p-1 rounded group-open:bg-primary/20 transition-colors">
                                                    <Award className="w-4 h-4" />
                                                </div>
                                                View Improvement Lesson
                                            </summary>
                                            <div className="mt-2 p-4 bg-green-50 border border-green-100 rounded-lg animate-in fade-in slide-in-from-top-2">
                                                <p className="text-sm font-bold text-green-800 mb-1">Personalized Lesson</p>
                                                <p className="text-sm text-green-700">{answer.lesson}</p>
                                            </div>
                                        </details>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ReEvaluationModal
                isOpen={revalModalOpen}
                onClose={() => setRevalModalOpen(false)}
                examId={Number(id)}
                currentScore={submission.totalScore}
                maxScore={submission.answers.reduce((acc: number, curr: any) => acc + (curr.question.maxScore || 10), 0)}
            />
            <Footer />
        </div>
    );
};

const ReEvaluationModal = ({ isOpen, onClose, examId, currentScore, maxScore }: { isOpen: boolean, onClose: () => void, examId: number, currentScore: number, maxScore: number }) => {
    const [expectedScore, setExpectedScore] = useState(currentScore);
    const [reason, setReason] = useState("");
    const [sending, setSending] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setSuccess(false);
            setReason("");
            setExpectedScore(currentScore);
        }
    }, [isOpen, currentScore]);

    if (!isOpen) return null;

    const handleSubmit = async () => {
        if (!reason.trim()) {
            alert("Please provide a reason.");
            return;
        }
        setSending(true);
        try {
            await axios.post("/api/student/re-evaluation", {
                examId,
                expectedScore,
                reason
            });
            setSuccess(true);
        } catch (error) {
            console.error("Failed to send request", error);
            alert("Failed to send request.");
        } finally {
            setSending(false);
        }
    };

    if (success) {
        return (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-8 animate-in fade-in zoom-in-95 duration-200 text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 text-slate-900">Request Sent!</h3>
                    <p className="text-slate-500 mb-6">
                        Your re-evaluation request has been successfully sent to the teacher.
                    </p>
                    <button
                        onClick={onClose}
                        className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
                    >
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-200">
                <h3 className="text-lg font-bold mb-4">Request Re-evaluation</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Expected Score (Max: {maxScore})</label>
                        <input
                            type="number"
                            value={expectedScore}
                            onChange={(e) => setExpectedScore(Number(e.target.value))}
                            max={maxScore}
                            min={0}
                            className="w-full p-2 border rounded"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Reason for Re-evaluation</label>
                        <textarea
                            value={reason}
                            onChange={(e) => setReason(e.target.value)}
                            className="w-full p-2 border rounded h-24"
                            placeholder="Explain why you think the score should be changed..."
                        />
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                        <button onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                        <button
                            onClick={handleSubmit}
                            disabled={sending}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {sending ? "Sending..." : "Send Request"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
