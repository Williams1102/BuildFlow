import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  FileText, 
  Code, 
  HardHat, 
  CheckCircle, 
  ArrowRight,
  Clock,
  Users,
  Target
} from "lucide-react";

export default function Process() {
  const processSteps = [
    {
      number: "01",
      icon: MessageSquare,
      title: "Design Consultation",
      description: "We begin by understanding your vision, requirements, and goals through comprehensive consultation sessions. Our team listens carefully to ensure every detail is captured.",
      timeline: "1-2 weeks",
      deliverables: [
        "Initial project assessment",
        "Vision and requirements documentation",
        "Feasibility analysis",
        "Preliminary budget estimates",
      ],
    },
    {
      number: "02",
      icon: FileText,
      title: "Planning & Architecture",
      description: "Detailed architectural plans and 3D modeling to visualize your project before construction begins. We create comprehensive blueprints that guide the entire build process.",
      timeline: "2-4 weeks",
      deliverables: [
        "Detailed architectural drawings",
        "3D renderings and visualizations",
        "Material specifications",
        "Final budget and timeline",
      ],
    },
    {
      number: "03",
      icon: Code,
      title: "Web Development",
      description: "Build digital presence and tools to track, showcase, and manage your construction project. Modern web solutions keep all stakeholders connected and informed.",
      timeline: "2-3 weeks",
      deliverables: [
        "Custom project website",
        "Client portal access",
        "Progress tracking dashboard",
        "Documentation repository",
      ],
    },
    {
      number: "04",
      icon: HardHat,
      title: "Construction",
      description: "Expert construction management ensuring quality workmanship and adherence to specifications. Our team coordinates all aspects of the build with precision.",
      timeline: "Variable",
      deliverables: [
        "Regular progress updates",
        "Quality control reports",
        "On-site inspections",
        "Timeline adherence tracking",
      ],
    },
    {
      number: "05",
      icon: CheckCircle,
      title: "Deployment & Handover",
      description: "Final delivery, inspection, and handover of your completed project, ready for use. We ensure every detail meets your expectations and standards.",
      timeline: "1-2 weeks",
      deliverables: [
        "Final walkthrough and inspection",
        "As-built documentation",
        "Warranty information",
        "Maintenance guidelines",
      ],
    },
  ];

  const advantages = [
    {
      icon: Clock,
      title: "Efficient Timeline",
      description: "Streamlined processes ensure your project stays on schedule without compromising quality.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Experienced professionals at every stage delivering excellence and attention to detail.",
    },
    {
      icon: Target,
      title: "Goal-Oriented",
      description: "Every phase is designed to move your project closer to successful completion.",
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-process-page-title">
            Our Process
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-process-description">
            A proven methodology that ensures quality results and client satisfaction from initial consultation to final delivery.
          </p>
        </div>

        <div className="space-y-12 mb-16">
          {processSteps.map((step, index) => (
            <Card 
              key={index} 
              className="overflow-hidden hover-elevate active-elevate-2 transition-all"
              data-testid={`card-process-step-${index}`}
            >
              <CardContent className="p-8">
                <div className="grid md:grid-cols-[auto,1fr] gap-8">
                  <div className="flex flex-col items-center md:items-start gap-4">
                    <div className="text-6xl font-bold text-primary/20">
                      {step.number}
                    </div>
                    <div className="p-4 rounded-md bg-primary/10">
                      <step.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <h2 className="text-2xl font-semibold" data-testid={`text-step-title-${index}`}>
                        {step.title}
                      </h2>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                        <Clock className="h-4 w-4" />
                        <span>{step.timeline}</span>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed mb-6" data-testid={`text-step-description-${index}`}>
                      {step.description}
                    </p>
                    
                    <div>
                      <h3 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                        Key Deliverables
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {step.deliverables.map((deliverable, deliverableIndex) => (
                          <li 
                            key={deliverableIndex} 
                            className="flex items-start gap-2 text-sm"
                            data-testid={`text-deliverable-${index}-${deliverableIndex}`}
                          >
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span>{deliverable}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-advantages-title">
            Why Our Process Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="hover-elevate active-elevate-2 transition-all" data-testid={`card-advantage-${index}`}>
                <CardContent className="p-8 text-center">
                  <div className="p-4 rounded-md bg-primary/10 w-fit mx-auto mb-4">
                    <advantage.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3" data-testid={`text-advantage-title-${index}`}>
                    {advantage.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-advantage-description-${index}`}>
                    {advantage.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-process-cta-title">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-process-cta-description">
              Let's discuss how our proven process can bring your project to life with excellence and efficiency.
            </p>
            <Link href="/contact">
              <Button size="lg" data-testid="button-process-cta">
                Start Your Project
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
