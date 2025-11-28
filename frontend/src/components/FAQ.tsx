import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
    {
        question: "How does the AI essay grader work?",
        answer: "Our AI grader uses advanced Large Language Models (LLMs) to analyze student submissions against your specific rubric and model answers. It understands context, nuance, and subject matter to provide accurate, consistent grading suggestions."
    },
    {
        question: "Can I override the AI's grades?",
        answer: "Absolutely. You always have full control. The AI provides a preliminary grade and justification, but you can easily review, edit, and overrule any score or feedback before finalizing it."
    },
    {
        question: "Does it work with handwritten exams?",
        answer: "Yes! We use state-of-the-art Optical Character Recognition (OCR) to digitize handwritten responses, allowing our AI to grade them just as effectively as typed submissions."
    },
    {
        question: "Is student data secure?",
        answer: "We take data privacy seriously. All student data is encrypted in transit and at rest. We do not use your student submissions to train our public models without your explicit permission."
    },
    {
        question: "What subjects does it support?",
        answer: "Our system is designed to be subject-agnostic. It works exceptionally well for Humanities, Social Sciences, and Sciences where questions require explained answers. It can also handle code submissions and mathematical proofs."
    }
];

export const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                        FAQs about our GradeAI.
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Everything you need to know about our GradeAI.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-border/50 last:border-0"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="flex justify-between items-center w-full py-6 text-left group"
                            >
                                <span className="text-lg font-medium group-hover:text-primary transition-colors">
                                    {faq.question}
                                </span>
                                <span className="ml-4 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors">
                                    {openIndex === index ? (
                                        <Minus className="w-5 h-5" />
                                    ) : (
                                        <Plus className="w-5 h-5" />
                                    )}
                                </span>
                            </button>
                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-6 text-muted-foreground leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
