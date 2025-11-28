import { ArrowRight } from "lucide-react";

const blogs = [
    {
        title: "Kids Notice Teacher Bias",
        category: "Research",
        image: "/assets/blog1.png",
        url: "https://education.umd.edu/news/07-15-24-%E2%80%98%E2%80%99s-not-fair%E2%80%99-umd-led-study-finds-kids-notice-teacher-bias"
    },
    {
        title: "The Elephant in the Classroom",
        category: "Opinion",
        image: "/assets/blog2.png",
        url: "https://marcolearning.com/teacher-bias-the-elephant-in-the-classroom/"
    },
    {
        title: "Scientific Study on Bias",
        category: "Science",
        image: "/assets/blog1.png",
        url: "https://www.sciencedirect.com/science/article/pii/S0049089X25001152"
    },
    {
        title: "Teacher Bias is Often Subtle",
        category: "News",
        image: "/assets/blog2.png",
        url: "https://www.k12dive.com/news/teacher-bias-is-often-subtle/523011/"
    },
    {
        title: "Avoiding Implicit Bias",
        category: "Guide",
        image: "/assets/blog1.png",
        url: "https://studentbehaviorblog.org/avoiding-implicit-bias-in-classroom-observations/"
    },
    {
        title: "Unconscious Bias & Stereotypes",
        category: "Analysis",
        image: "/assets/blog2.png",
        url: "https://aaas-arise.org/2020/05/27/unconscious-bias-in-the-classroom-how-cultural-stereotypes-affect-teachers-assessment-of-students-math-abilities/"
    }
];

export const BlogSection = () => {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900">
                        Check out our blog for more resources.
                    </h2>
                    <p className="text-slate-600 text-lg">
                        Insights on fair grading, bias reduction, and educational equity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogs.map((blog, index) => (
                        <a
                            key={index}
                            href={blog.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                            </div>
                            <div className="p-6 flex flex-col flex-grow">
                                <p className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-2">
                                    {blog.category}
                                </p>
                                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-700 transition-colors">
                                    {blog.title}
                                </h3>
                                <div className="mt-auto pt-4 flex items-center text-sm font-medium text-slate-500 group-hover:text-blue-600 transition-colors">
                                    Read Article <ArrowRight className="ml-2 w-4 h-4" />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};
