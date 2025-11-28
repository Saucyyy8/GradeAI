import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Calendar, Award, X } from "lucide-react";
import axios from "axios";

import { BackgroundGradients } from "@/components/BackgroundGradients";

export const ExamSubmissionsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [submissions, setSubmissions] = useState<any[]>([]);
    const [examName, setExamName] = useState("");
    const [loading, setLoading] = useState(true);
    const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
    const [overruleAnswer, setOverruleAnswer] = useState<any>(null);

    const fetchSubmissions = async () => {
        try {
            const response = await axios.get(`/api/teacher/exams/${id}/submissions`);
            setSubmissions(response.data);

            // Update selected submission if open
            if (selectedSubmission) {
                const updatedSubmission = response.data.find((s: any) => s.id === selectedSubmission.id);
                setSelectedSubmission(updatedSubmission);
            }
        } catch (error) {
            console.error("Error fetching submissions:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // Fetch exam details for the name
        axios.get(`/api/teacher/exams/${id}`)
            .then(res => setExamName(res.data.name))
            .catch(console.error);

        if (id) {
            fetchSubmissions();
        }
    }, [id]);

    const handleOverruleSave = async (answerId: number, score: number, justification: string) => {
        try {
            await axios.post(`/api/teacher/answers/${answerId}/overrule`, { score, justification });
            await fetchSubmissions();
            setOverruleAnswer(null);
        } catch (error) {
            console.error("Failed to overrule answer", error);
            alert("Failed to save changes.");
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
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

                <div className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Submissions</h1>
                    <p className="text-muted-foreground">For exam: <span className="font-semibold text-foreground">{examName}</span></p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                    {submissions.length === 0 ? (
                        <div className="p-12 text-center text-muted-foreground">
                            No submissions yet for this exam.
                        </div>
                    ) : (
                        <div className="divide-y divide-border">
                            {submissions.map((sub) => (
                                <div key={sub.id} className="p-6 flex items-center justify-between hover:bg-muted/50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                            <User className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-semibold">{sub.student?.username || "Unknown Student"}</p>
                                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                                <Calendar className="w-3 h-3" />
                                                <span>{new Date(sub.submittedAt).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className="text-xs text-muted-foreground uppercase font-bold">Total Score</p>
                                            <div className="flex items-center gap-1 justify-end">
                                                <Award className="w-4 h-4 text-yellow-500" />
                                                <span className="text-xl font-bold">{
                                                    // Calculate total score from answers
                                                    sub.answers?.reduce((acc: number, curr: any) => acc + curr.score, 0).toFixed(1) || "0.0"
                                                } / {
                                                        // Calculate total max score
                                                        sub.answers?.reduce((acc: number, curr: any) => acc + (curr.question.maxScore || 10), 0) || 100
                                                    }</span>
                                                <span className={`ml-2 text-lg font-bold ${sub.grade === 'F' ? 'text-red-500' :
                                                    sub.grade === 'A' ? 'text-green-600' : 'text-blue-600'
                                                    }`}>
                                                    ({sub.grade || '-'})
                                                </span>
                                            </div>
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setSelectedSubmission(sub)}
                                        >
                                            View Details
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Submission Details Modal */}
            {selectedSubmission && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-200">
                        <div className="p-6 border-b flex justify-between items-center bg-slate-50">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900">Submission Details</h2>
                                <p className="text-sm text-slate-500">Student: {selectedSubmission.student?.username}</p>
                            </div>
                            <button
                                onClick={() => setSelectedSubmission(null)}
                                className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto">
                            <div className="bg-blue-50 p-4 rounded-lg mb-6 flex justify-between items-center">
                                <div>
                                    <p className="text-sm text-blue-600 font-medium">Total Score</p>
                                    <p className="text-3xl font-bold text-blue-700">
                                        {selectedSubmission.answers?.reduce((acc: number, curr: any) => acc + curr.score, 0).toFixed(1)}
                                        <span className={`ml-2 text-xl ${selectedSubmission.grade === 'F' ? 'text-red-500' :
                                            selectedSubmission.grade === 'A' ? 'text-green-600' : 'text-blue-600'
                                            }`}>
                                            ({selectedSubmission.grade || '-'})
                                        </span>
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-blue-600 font-medium">Submitted on</p>
                                    <p className="text-blue-700 font-medium">
                                        {new Date(selectedSubmission.submittedAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>

                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                                    <tr>
                                        <th className="px-4 py-3 w-1/4">Question</th>
                                        <th className="px-4 py-3 w-1/2">Answer</th>
                                        <th className="px-4 py-3 text-right">Score</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {selectedSubmission.answers?.map((answer: any, index: number) => (
                                        <tr key={answer.id} className="hover:bg-slate-50">
                                            <td className="px-4 py-3 font-medium align-top">
                                                <div>Q{index + 1}</div>
                                                {answer.justification && (
                                                    <div className="mt-1 text-xs text-muted-foreground max-w-xs">
                                                        <span className="font-semibold text-blue-600">AI:</span> {answer.justification}
                                                    </div>
                                                )}
                                                {answer.gradedBy === 'TEACHER' && (
                                                    <div className="mt-1 text-xs font-bold text-amber-600">
                                                        Overruled by Teacher
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-4 py-3 text-muted-foreground align-top" title={answer.textContent}>
                                                <span className={`px-2 py-1 rounded text-xs font-bold ${answer.answerType === 'IMAGE' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                                    {answer.answerType}
                                                </span>
                                                <div className="mt-1 whitespace-pre-wrap">{answer.textContent}</div>
                                            </td>
                                            <td className="px-4 py-3 text-right align-top">
                                                <div className="flex flex-col items-end gap-2">
                                                    <span className="font-bold">{answer.score} / {answer.question.maxScore || 10}</span>
                                                    <button
                                                        onClick={() => setOverruleAnswer(answer)}
                                                        className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded hover:bg-amber-200 transition-colors"
                                                    >
                                                        Overrule
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}

            <OverruleModal
                answer={overruleAnswer}
                isOpen={!!overruleAnswer}
                onClose={() => setOverruleAnswer(null)}
                onSave={handleOverruleSave}
            />
            <Footer />
        </div>
    );
};

const OverruleModal = ({ answer, isOpen, onClose, onSave }: { answer: any, isOpen: boolean, onClose: () => void, onSave: (id: number, score: number, justification: string) => void }) => {
    const [score, setScore] = useState(answer?.score || 0);
    const [justification, setJustification] = useState(answer?.justification || "");

    useEffect(() => {
        if (answer) {
            setScore(answer.score);
            setJustification(answer.justification || "");
        }
    }, [answer]);

    if (!isOpen || !answer) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-200">
                <h3 className="text-lg font-bold mb-4">Overrule Grade for Q{answer.question.id}</h3>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Score (Max: {answer.question.maxScore})</label>
                        <input
                            type="number"
                            value={score}
                            onChange={(e) => setScore(Number(e.target.value))}
                            max={answer.question.maxScore}
                            min={0}
                            className="w-full p-2 border rounded"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Justification (Compulsory)</label>
                        <textarea
                            value={justification}
                            onChange={(e) => setJustification(e.target.value)}
                            className="w-full p-2 border rounded h-24"
                            placeholder="Explain why you are changing the score..."
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">Cancel</button>
                        <button
                            onClick={() => {
                                if (!justification.trim()) {
                                    alert("Justification is required.");
                                    return;
                                }
                                onSave(answer.id, score, justification);
                            }}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
