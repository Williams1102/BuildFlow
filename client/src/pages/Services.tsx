import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Pencil, 
  Code, 
  Building2, 
  Rocket, 
  LineChart, 
  Shield, 
  Users, 
  Clock,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export default function Services() {
  const mainServices = [
    {
      icon: Pencil,
      title: "Design Consultation",
      description: "Expert architectural design and planning services tailored to your vision. We transform ideas into detailed blueprints with precision and creativity.",
      features: [
        "Initial concept development",
        "3D modeling and visualization",
        "Blueprint creation",
        "Material selection guidance",
      ],
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Modern, responsive web applications and digital platforms to showcase your projects and engage clients effectively.",
      features: [
        "Custom website design",
        "Project portfolio platforms",
        "Client management systems",
        "Mobile-responsive solutions",
      ],
    },
    {
      icon: Building2,
      title: "Construction Management",
      description: "End-to-end construction oversight ensuring quality, timeline adherence, and budget control throughout your project.",
      features: [
        "Project planning & scheduling",
        "Quality control & inspections",
        "Budget management",
        "Contractor coordination",
      ],
    },
    {
      icon: Rocket,
      title: "Project Deployment",
      description: "Seamless project delivery and deployment, bringing your construction vision to life with professional execution.",
      features: [
        "Final inspections & approvals",
        "Systems integration",
        "Documentation & handover",
        "Post-deployment support",
      ],
    },
  ];

  const additionalServices = [
    {
      icon: LineChart,
      title: "Project Analytics",
      description: "Data-driven insights and reporting for informed decision-making throughout your project lifecycle.",
    },
    {
      icon: Shield,
      title: "Safety Compliance",
      description: "Comprehensive safety protocols and compliance management for all construction activities.",
    },
    {
      icon: Users,
      title: "Team Coordination",
      description: "Expert coordination of all stakeholders including architects, contractors, and specialists.",
    },
    {
      icon: Clock,
      title: "Timeline Management",
      description: "Meticulous schedule planning and monitoring to ensure on-time project delivery.",
    },
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-services-page-title">
            Our Services
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-services-description">
            Comprehensive construction design and development solutions tailored to bring your vision to life with excellence and precision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {mainServices.map((service, index) => (
            <Card key={index} className="overflow-hidden hover-elevate active-elevate-2 transition-all" data-testid={`card-main-service-${index}`}>
              <CardContent className="p-8">
                <div className="p-4 rounded-md bg-primary/10 w-fit mb-6">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-semibold mb-4" data-testid={`text-service-title-${index}`}>
                  {service.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6" data-testid={`text-service-description-${index}`}>
                  {service.description}
                </p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3 text-sm" data-testid={`text-feature-${index}-${featureIndex}`}>
                      <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-additional-services-title">
            Additional Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className="hover-elevate active-elevate-2 transition-all" data-testid={`card-additional-service-${index}`}>
                <CardContent className="p-6">
                  <div className="p-3 rounded-md bg-primary/10 w-fit mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3" data-testid={`text-additional-title-${index}`}>
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-additional-description-${index}`}>
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-services-cta-title">
              Let's Build Something Great Together
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-services-cta-description">
              Ready to discuss your project? Our team is here to help you every step of the way.
            </p>
            <Link href="/contact">
              <Button size="lg" data-testid="button-services-cta">
                Schedule a Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
