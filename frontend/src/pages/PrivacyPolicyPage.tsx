import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackgroundGradients } from "@/components/BackgroundGradients";

export const PrivacyPolicyPage = () => {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden flex flex-col">
            <BackgroundGradients />
            <Navbar />

            <div className="container mx-auto py-24 px-4 max-w-4xl flex-grow">
                <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

                <div className="prose prose-invert max-w-none">
                    <p className="text-lg text-muted-foreground mb-6">Last updated: November 29, 2024</p>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
                        <p className="text-muted-foreground mb-4">
                            We collect information you provide directly to us, such as when you create an account,
                            upload exam papers, or request support. This may include your name, email address,
                            and the content of the documents you upload.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">2. How We Use Your Information</h2>
                        <p className="text-muted-foreground mb-4">
                            We use the information we collect to provide, maintain, and improve our services,
                            including grading exams using AI technologies. We do not sell your personal data.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">3. Data Security</h2>
                        <p className="text-muted-foreground mb-4">
                            We implement appropriate technical and organizational measures to protect your
                            personal data against unauthorized access, alteration, disclosure, or destruction.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">4. Contact Us</h2>
                        <p className="text-muted-foreground mb-4">
                            If you have any questions about this Privacy Policy, please contact us at
                            <a href="mailto:mailsuhas.madhu@gmail.com" className="text-cyan-400 hover:underline ml-1">
                                mailsuhas.madhu@gmail.com
                            </a>.
                        </p>
                    </section>
                </div>
            </div>

            <Footer />
        </div>
    );
};
