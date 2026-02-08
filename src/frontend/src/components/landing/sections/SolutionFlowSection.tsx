import ScrollReveal from '../ScrollReveal';
import SolutionFlowDiagram from '../SolutionFlowDiagram';

export default function SolutionFlowSection() {
    return (
        <section id="solution" className="py-24 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <ScrollReveal>
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-display-md sm:text-display-lg font-display mb-6">
                            Our Solution
                        </h2>
                        <p className="text-xl text-muted-foreground">
                            A seamless marketplace connecting climate action to financial rewards through automated verification and instant monetization.
                        </p>
                    </div>
                </ScrollReveal>

                <SolutionFlowDiagram />
            </div>
        </section>
    );
}
