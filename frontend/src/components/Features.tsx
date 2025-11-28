import { Zap, CheckCircle2, BarChart3 } from "lucide-react";

const features = [
    {
        icon: <Zap className="w-6 h-6 text-cyan-400" />,
        title: "Instant Grading",
        description: "Get results in seconds, not days. Our AI processes papers instantly so you can focus on teaching."
    },
    {
        icon: <CheckCircle2 className="w-6 h-6 text-purple-400" />,
        title: "High Accuracy",
        description: "Powered by Qwen 2.5 VL, our system understands context and handwriting with near-human precision."
    },
    {
        icon: <BarChart3 className="w-6 h-6 text-pink-400" />,
        title: "Deep Analytics",
        description: "Track student progress over time with detailed charts and insights into class performance."
    },
    {
        icon: <Zap className="w-6 h-6 text-blue-400" />,
        title: "Visual Intelligence",
        description: "Leveraging Google Vision API to accurately extract text and diagrams from handwritten exam papers."
    }
];

export const Features = () => {
    return (
        <div className="w-full py-20 bg-black/20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                        Why choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">GradeAI</span>?
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Everything you need to streamline your grading process and improve student outcomes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <div className="mb-4 p-3 rounded-lg bg-white/5 w-fit">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
