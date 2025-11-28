import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import dashboardImg from "@/assets/dashboard_real.png";
import { useNavigate } from "react-router-dom";

function Hero() {
    const [titleNumber, setTitleNumber] = useState(0);
    const titles = useMemo(
        () => ["intelligent", "fast", "accurate", "seamless", "automated"],
        []
    );
    const navigate = useNavigate();

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (titleNumber === titles.length - 1) {
                setTitleNumber(0);
            } else {
                setTitleNumber(titleNumber + 1);
            }
        }, 2000);
        return () => clearTimeout(timeoutId);
    }, [titleNumber, titles]);

    return (
        <div className="w-full relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] -z-10" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />

            <div className="container mx-auto">
                <div className="flex gap-8 py-20 lg:py-32 items-center justify-center flex-col">
                    <div>
                        <Button variant="secondary" size="sm" className="gap-4 border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10">
                            <Sparkles className="w-4 h-4 text-yellow-400" />
                            <span>AI-Powered Grading is Here</span>
                            <MoveRight className="w-4 h-4" />
                        </Button>
                    </div>
                    <div className="flex gap-4 flex-col items-center">
                        <h1 className="text-5xl md:text-7xl max-w-4xl tracking-tighter text-center font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                            <span className="text-spektr-cyan-50">Grading made</span>
                            <span className="relative flex w-full justify-center overflow-hidden text-center md:pb-4 md:pt-1 min-h-[80px]">
                                &nbsp;
                                {titles.map((title, index) => (
                                    <motion.span
                                        key={index}
                                        className="absolute font-semibold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-500"
                                        initial={{ opacity: 0, y: -100 }}
                                        transition={{ type: "spring", stiffness: 50 }}
                                        animate={
                                            titleNumber === index
                                                ? {
                                                    y: 0,
                                                    opacity: 1,
                                                }
                                                : {
                                                    y: titleNumber > index ? -150 : 150,
                                                    opacity: 0,
                                                }
                                        }
                                    >
                                        {title}
                                    </motion.span>
                                ))}
                            </span>
                        </h1>

                        <p className="text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center">
                            Transform your grading workflow with our advanced AI. Upload papers,
                            get instant feedback, and analyze student performance with
                            unprecedented accuracy and speed.
                        </p>
                    </div>
                    <div className="flex flex-row gap-3">
                        <Button
                            size="lg"
                            className="gap-4 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white border-0 shadow-lg shadow-cyan-500/25"
                            onClick={() => navigate("/login")}
                        >
                            Get Started <MoveRight className="w-4 h-4" />
                        </Button>

                    </div>

                    {/* Dashboard Preview */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8 }}
                        className="mt-16 relative w-full max-w-5xl mx-auto"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl blur opacity-30 animate-pulse" />
                        <div className="relative rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black/50 backdrop-blur-sm">
                            <img
                                src={dashboardImg}
                                alt="GradeAI Dashboard"
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export { Hero };
