
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackgroundGradients } from "@/components/BackgroundGradients";
import { motion } from "framer-motion";
import { Lock, User, Hash, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const SignupPage = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"STUDENT" | "TEACHER">("STUDENT");
    const [section, setSection] = useState("");
    const [studentYear, setStudentYear] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const payload = {
            username,
            email,
            password,
            role,
            ...(role === "STUDENT" && { section, studentYear: parseInt(studentYear) })
        };

        try {
            const response = await axios.post("/api/auth/signup", payload);
            if (response.data.status === "success") {
                navigate("/login");
            }
        } catch (err: any) {
            setError(err.response?.data?.message || "Signup failed. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased overflow-hidden relative">
            <Navbar />

            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 left-0 w-[800px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto flex items-center justify-center min-h-screen pt-20 pb-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md p-8 rounded-2xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl text-white"
                >
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold tracking-tight mb-2">Create Account</h1>
                        <p className="text-gray-300">Join AI Grader today</p>
                    </div>

                    <form onSubmit={handleSignup} className="space-y-6">

                        {/* Role Selection */}
                        <div className="grid grid-cols-2 gap-4 p-1 bg-white/10 rounded-lg">
                            <button
                                type="button"
                                onClick={() => setRole("STUDENT")}
                                className={`py - 2 rounded - md text - sm font - medium transition - all ${role === "STUDENT" ? "bg-primary text-white shadow-lg" : "text-gray-400 hover:text-white"} `}
                            >
                                Student
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole("TEACHER")}
                                className={`py - 2 rounded - md text - sm font - medium transition - all ${role === "TEACHER" ? "bg-primary text-white shadow-lg" : "text-gray-400 hover:text-white"} `}
                            >
                                Teacher
                            </button>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Username</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="flex h-10 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10 text-white"
                                    placeholder="Choose a username"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="flex h-10 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10 text-white"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="flex h-10 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10 text-white"
                                    placeholder="Create a password"
                                    required
                                />
                            </div>
                        </div>

                        {role === "STUDENT" && (
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Year</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <input
                                            type="number"
                                            value={studentYear}
                                            onChange={(e) => setStudentYear(e.target.value)}
                                            className="flex h-10 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10 text-white"
                                            placeholder="Year"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Section</label>
                                    <div className="relative">
                                        <Hash className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                                        <input
                                            type="text"
                                            value={section}
                                            onChange={(e) => setSection(e.target.value)}
                                            className="flex h-10 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10 text-white"
                                            placeholder="Section"
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="text-red-500 text-sm text-center">{error}</div>
                        )}

                        <div className="space-y-4">
                            <Button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0">
                                Sign Up
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full text-gray-300 hover:text-white hover:bg-white/10"
                                onClick={() => navigate("/login")}
                            >
                                Already have an account? Sign In
                            </Button>
                        </div>
                    </form>
                </motion.div>
            </div>
            <Footer />
        </div>
    );
};
