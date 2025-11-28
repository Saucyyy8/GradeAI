import { GraduationCap, Linkedin, Mail, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
    return (
        <footer className="bg-black/40 border-t border-white/10 pt-16 pb-8 mt-auto">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <GraduationCap className="w-6 h-6 text-cyan-400" />
                            <span className="font-bold text-xl tracking-tight text-white">GradeAI</span>
                        </div>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            Revolutionizing education with AI-powered grading.
                            Saving teachers time and providing students with instant, actionable feedback.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.instagram.com/saucyy8008/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan-400 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="https://www.linkedin.com/in/suhas-madhu-37393528b/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-cyan-400 transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </a>
                            <a href="mailto:mailsuhas.madhu@gmail.com" className="text-muted-foreground hover:text-cyan-400 transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Product</h3>
                        <ul className="space-y-2">
                            <li><Link to="/login" className="text-muted-foreground hover:text-white transition-colors">Login</Link></li>
                            <li><Link to="/teacher/dashboard" className="text-muted-foreground hover:text-white transition-colors">Teacher Dashboard</Link></li>
                            <li><Link to="/student/dashboard" className="text-muted-foreground hover:text-white transition-colors">Student Dashboard</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-semibold text-white mb-4">Contact Us</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2 text-muted-foreground">
                                <Mail className="w-4 h-4" />
                                <span>mailsuhas.madhu@gmail.com</span>
                            </li>
                            <li><Link to="/terms-of-service" className="text-muted-foreground hover:text-white transition-colors">Terms of Service</Link></li>
                            <li><Link to="/privacy-policy" className="text-muted-foreground hover:text-white transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center text-muted-foreground text-sm">
                    <p>© 2024 GradeAI System. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
