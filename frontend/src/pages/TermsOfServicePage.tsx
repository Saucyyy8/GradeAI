import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackgroundGradients } from "@/components/BackgroundGradients";

export const TermsOfServicePage = () => {
    return (
        <div className="min-h-screen bg-background text-foreground font-sans antialiased relative overflow-hidden flex flex-col">
            <BackgroundGradients />
            <Navbar />

            <div className="container mx-auto py-24 px-4 max-w-4xl flex-grow">
                <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>

                <div className="prose prose-invert max-w-none">
                    <p className="text-lg text-muted-foreground mb-6">Last updated: November 29, 2024</p>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
                        <p className="text-muted-foreground mb-4">
                            By accessing or using GradeAI, you agree to be bound by these Terms of Service.
                            If you do not agree to these terms, please do not use our services.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">2. Use of Service</h2>
                        <p className="text-muted-foreground mb-4">
                            You are responsible for maintaining the confidentiality of your account and password.
                            You agree to accept responsibility for all activities that occur under your account.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">3. AI Grading Disclaimer</h2>
                        <p className="text-muted-foreground mb-4">
                            Our AI grading system is designed to assist teachers but may not be 100% accurate.
                            We recommend reviewing grades, especially for critical assessments. GradeAI is not
                            liable for any errors in grading.
                        </p>
                    </section>

                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">4. Termination</h2>
                        <p className="text-muted-foreground mb-4">
                            We reserve the right to terminate or suspend your account immediately, without prior notice
                            or liability, for any reason whatsoever, including without limitation if you breach the Terms.
                        </p>
                    </section>
                </div>
            </div>

            <Footer />
        </div>
    );
};
