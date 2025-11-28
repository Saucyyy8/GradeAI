import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Plus, Save, ArrowRight, CheckCircle2, Image as ImageIcon, Type } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { BackgroundGradients } from "@/components/BackgroundGradients";

export const CreateExamPage = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [examId, setExamId] = useState<number | null>(null);
    const [examName, setExamName] = useState("");
    const [targetSection, setTargetSection] = useState("");
    const [targetYear, setTargetYear] = useState("");
    const [questions, setQuestions] = useState<any[]>([]);

    // Question Form State
    const [questionType, setQuestionType] = useState<"TEXT" | "IMAGE">("TEXT");
    const [textContent, setTextContent] = useState("");
    const [modelAnswer, setModelAnswer] = useState("");
    const [modelAnswerType, setModelAnswerType] = useState<"TEXT" | "IMAGE">("TEXT");
    const [modelAnswerImageFile, setModelAnswerImageFile] = useState<File | null>(null);
    const [maxScore, setMaxScore] = useState("10");
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [keywords, setKeywords] = useState("");

    const handleCreateExam = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await axios.post("/api/teacher/exams", {
                name: examName,
                targetSection,
                targetYear
            });
            setExamId(response.data.id);
            setStep(2);
        } catch (error) {
            console.error("Failed to create exam", error);
            alert("Failed to create exam. Please try again.");
        }
    };

    const handleAddQuestion = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!examId) return;

        const formData = new FormData();
        formData.append("questionType", questionType);

        if (modelAnswerType === "TEXT") {
            formData.append("modelAnswer", modelAnswer);
        } else if (modelAnswerImageFile) {
            formData.append("modelAnswerImage", modelAnswerImageFile);
            // Send a placeholder for modelAnswer text as it's required by backend validation usually, 
            // but our backend logic handles null if image is present. 
            // However, let's send empty string to be safe if backend expects param.
            // Actually backend logic: if image present, it extracts. if not, uses text.
        }

        formData.append("maxScore", maxScore);
        formData.append("keywords", keywords);

        if (questionType === "TEXT") {
            formData.append("textContent", textContent);
        } else if (imageFile) {
            formData.append("imageFile", imageFile);
        }

        try {
            await axios.post(`/api/teacher/exams/${examId}/questions`, formData, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            // Add to local list for display
            setQuestions([...questions, {
                type: questionType,
                content: questionType === "TEXT" ? textContent : imageFile?.name,
                answer: modelAnswerType === "TEXT" ? modelAnswer : `Image: ${modelAnswerImageFile?.name}`,
                marks: maxScore,
                keywords: keywords
            }]);

            // Reset form
            setTextContent("");
            setModelAnswer("");
            setModelAnswerImageFile(null);
            setModelAnswerType("TEXT");
            setMaxScore("10");
            setImageFile(null);
            setQuestionType("TEXT");
            setKeywords("");

        } catch (error) {
            console.error("Failed to add question", error);
            alert("Failed to add question. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden">
            <BackgroundGradients />
            <Navbar />

            <div className="container mx-auto py-24 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl mx-auto"
                >
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Create New Exam</h1>
                        <p className="text-muted-foreground">Step {step} of 2: {step === 1 ? "Exam Details" : "Add Questions"}</p>
                    </div>

                    {step === 1 ? (
                        <div className="p-8 rounded-2xl bg-white text-black border border-gray-200 shadow-xl">
                            <form onSubmit={handleCreateExam} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-900">Exam Name</label>
                                    <input
                                        type="text"
                                        value={examName}
                                        onChange={(e) => setExamName(e.target.value)}
                                        className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                                        placeholder="e.g. Midterm Physics"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-900">Target Section</label>
                                        <input
                                            type="text"
                                            value={targetSection}
                                            onChange={(e) => setTargetSection(e.target.value)}
                                            className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            placeholder="e.g. A"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-900">Target Year</label>
                                        <input
                                            type="number"
                                            value={targetYear}
                                            onChange={(e) => setTargetYear(e.target.value)}
                                            className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            placeholder="e.g. 2024"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end">
                                    <Button type="submit" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl">
                                        Next Step <ArrowRight className="w-5 h-5" />
                                    </Button>
                                </div>
                            </form>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Add Question Form */}
                            <div className="p-8 rounded-2xl bg-white text-black border border-gray-200 shadow-xl">
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-slate-900">
                                    <Plus className="w-6 h-6 text-blue-600" /> Add Question
                                </h2>

                                <form onSubmit={handleAddQuestion} className="space-y-6">
                                    <div className="flex gap-4 p-1 bg-gray-100 rounded-lg w-fit">
                                        <button
                                            type="button"
                                            onClick={() => setQuestionType("TEXT")}
                                            className={`flex items-center gap-2 px-6 py-3 rounded-md text-sm font-bold transition-all ${questionType === "TEXT" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-900"}`}
                                        >
                                            <Type className="w-4 h-4" /> Text Question
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setQuestionType("IMAGE")}
                                            className={`flex items-center gap-2 px-6 py-3 rounded-md text-sm font-bold transition-all ${questionType === "IMAGE" ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-900"}`}
                                        >
                                            <ImageIcon className="w-4 h-4" /> Image Question
                                        </button>
                                    </div>

                                    {questionType === "TEXT" ? (
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-900">Question Text</label>
                                            <textarea
                                                value={textContent}
                                                onChange={(e) => setTextContent(e.target.value)}
                                                className="flex min-h-[120px] w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                placeholder="Enter the question text..."
                                                required
                                            />
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-900">Upload Image</label>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                                                className="flex w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-black file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200"
                                                required
                                            />
                                        </div>
                                    )}

                                    <div className="grid grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <div className="flex justify-between items-center">
                                                <label className="text-sm font-bold text-slate-900">Model Answer</label>
                                                <div className="flex gap-2 text-xs">
                                                    <button
                                                        type="button"
                                                        onClick={() => setModelAnswerType("TEXT")}
                                                        className={`px-2 py-1 rounded ${modelAnswerType === "TEXT" ? "bg-blue-100 text-blue-700 font-bold" : "text-gray-500 hover:bg-gray-100"}`}
                                                    >
                                                        Text
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => setModelAnswerType("IMAGE")}
                                                        className={`px-2 py-1 rounded ${modelAnswerType === "IMAGE" ? "bg-blue-100 text-blue-700 font-bold" : "text-gray-500 hover:bg-gray-100"}`}
                                                    >
                                                        Image
                                                    </button>
                                                </div>
                                            </div>

                                            {modelAnswerType === "TEXT" ? (
                                                <textarea
                                                    value={modelAnswer}
                                                    onChange={(e) => setModelAnswer(e.target.value)}
                                                    className="flex min-h-[120px] w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                    placeholder="Enter the correct answer or grading criteria..."
                                                    required={modelAnswerType === "TEXT"}
                                                />
                                            ) : (
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={(e) => setModelAnswerImageFile(e.target.files?.[0] || null)}
                                                    className="flex w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-black file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200"
                                                    required={modelAnswerType === "IMAGE"}
                                                />
                                            )}
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-900">Marks</label>
                                            <input
                                                type="number"
                                                value={maxScore}
                                                onChange={(e) => setMaxScore(e.target.value)}
                                                className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                                                placeholder="e.g. 10"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-900">Optional Keywords (for AI Indexing)</label>
                                        <input
                                            type="text"
                                            value={keywords}
                                            onChange={(e) => setKeywords(e.target.value)}
                                            className="flex h-12 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-600"
                                            placeholder="e.g. physics, thermodynamics, laws of motion"
                                        />
                                    </div>

                                    <div className="pt-4">
                                        <Button type="submit" className="w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg rounded-xl">
                                            <Plus className="w-5 h-5" /> Add Question
                                        </Button>
                                    </div>
                                </form>
                            </div>

                            {/* Questions List */}
                            {questions.length > 0 && (
                                <div className="space-y-4">
                                    <h3 className="text-xl font-bold text-white">Added Questions ({questions.length})</h3>
                                    {questions.map((q, i) => (
                                        <div key={i} className="p-6 rounded-xl bg-white border border-gray-200 shadow-sm flex justify-between items-start">
                                            <div className="w-full">
                                                <div className="flex items-center gap-2 mb-3">
                                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                                                        {q.type}
                                                    </span>
                                                </div>

                                                <div className="mb-4">
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Question</p>
                                                    <p className="text-slate-900 font-medium text-lg">
                                                        {q.type === "TEXT" ? q.content : `Image File: ${q.content}`}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Model Answer</p>
                                                    <p className="text-slate-700">{q.answer}</p>
                                                </div>
                                                <div className="mt-2">
                                                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Marks: </span>
                                                    <span className="font-bold text-blue-600">{q.marks}</span>
                                                </div>
                                            </div>
                                            <CheckCircle2 className="w-6 h-6 text-green-500 shrink-0 ml-4" />
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="flex justify-end pt-8 border-t border-white/10">
                                <Button
                                    size="lg"
                                    onClick={() => navigate("/teacher/dashboard")}
                                    className="gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg rounded-xl"
                                >
                                    <Save className="w-5 h-5" /> Finish & Save Exam
                                </Button>
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
            <Footer />
        </div>
    );
};
