import { Clock, ShieldCheck, HeartHandshake } from "lucide-react";

export const FeaturesList = () => {
    const features = [
        {
            icon: <Clock className="w-8 h-8 text-blue-600" />,
            title: "State test prep",
            description: "Prepare your students for game time, leveraging state assessment rubrics and aligning practice with state standards."
        },
        {
            icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
            title: "Faster feedback turnaround",
            description: "Shorten the feedback loop to 1-2 days instead of weeks, helping students stay engaged and improve faster."
        },
        {
            icon: <HeartHandshake className="w-8 h-8 text-blue-600" />,
            title: "Save time",
            description: "Provide your students with quality, individualized feedback — while saving 80% of your time grading!"
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
                <div key={index} className="p-8 rounded-2xl bg-white text-black border border-gray-200 shadow-sm hover:shadow-md transition-all">
                    <div className="mb-6">
                        {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">
                        {feature.description}
                    </p>
                </div>
            ))}
        </div>
    );
};
