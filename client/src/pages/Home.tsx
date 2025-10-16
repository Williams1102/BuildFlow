import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Pencil, Code, Building2, Rocket, CheckCircle2, ChevronDown } from "lucide-react";
import heroImage from "@assets/generated_images/Modern_commercial_building_hero_0ec3b6ca.png";

export default function Home() {
  const services = [
    {
      icon: Pencil,
      title: "Design Consultation",
      description: "Expert architectural design and planning services tailored to your vision. We transform ideas into detailed blueprints.",
    },
    {
      icon: Code,
      title: "Web Development",
      description: "Modern, responsive web applications and digital platforms to showcase your projects and engage clients.",
    },
    {
      icon: Building2,
      title: "Construction Management",
      description: "End-to-end construction oversight ensuring quality, timeline adherence, and budget control.",
    },
    {
      icon: Rocket,
      title: "Project Deployment",
      description: "Seamless project delivery and deployment, bringing your construction vision to life.",
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Design Consultation",
      description: "We begin by understanding your vision, requirements, and goals through comprehensive consultation.",
    },
    {
      number: "02",
      title: "Planning & Architecture",
      description: "Detailed architectural plans and 3D modeling to visualize your project before construction begins.",
    },
    {
      number: "03",
      title: "Web Development",
      description: "Build digital presence and tools to track, showcase, and manage your construction project.",
    },
    {
      number: "04",
      title: "Construction",
      description: "Expert construction management ensuring quality workmanship and adherence to specifications.",
    },
    {
      number: "05",
      title: "Deployment",
      description: "Final delivery, inspection, and handover of your completed project, ready for use.",
    },
  ];

  const stats = [
    { value: "500+", label: "Projects Completed" },
    { value: "98%", label: "Client Satisfaction" },
    { value: "15+", label: "Years Experience" },
    { value: "50+", label: "Expert Team" },
  ];

  return (
    <div className="flex flex-col">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/80 to-slate-900/70" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
              Transform Your Vision Into Reality
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-8 leading-relaxed" data-testid="text-hero-description">
              From initial design consultation to final deployment. Expert construction design and development services for residential, commercial, and industrial projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/portfolio">
                <Button size="lg" variant="default" className="text-base" data-testid="button-view-projects">
                  View Our Projects
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-base bg-background/10 backdrop-blur-sm border-white/20 text-white hover:bg-background/20" 
                  data-testid="button-get-consultation"
                >
                  Get Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white/60" />
        </div>
      </section>

      <section className="py-16 bg-card border-y">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2" data-testid={`text-stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-services-title">
              Our Services
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-services-description">
              Comprehensive solutions from concept to completion, delivering excellence at every stage of your project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate active-elevate-2 transition-all" data-testid={`card-service-${index}`}>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-md bg-primary/10">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-3" data-testid={`text-service-title-${index}`}>
                        {service.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed" data-testid={`text-service-description-${index}`}>
                        {service.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" size="lg" data-testid="button-view-all-services">
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-process-title">
              Our Process
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-process-description">
              A proven methodology that ensures quality results and client satisfaction from start to finish.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, index) => (
              <div 
                key={index} 
                className="relative"
                data-testid={`card-process-${index}`}
              >
                <div className="h-full p-6 rounded-md bg-background hover-elevate active-elevate-2 transition-all border">
                  <div className="text-5xl font-bold text-primary/20 mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold mb-3" data-testid={`text-process-title-${index}`}>
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed" data-testid={`text-process-description-${index}`}>
                    {step.description}
                  </p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-primary/30" />
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/process">
              <Button variant="outline" size="lg" data-testid="button-learn-more-process">
                Learn More About Our Process
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 lg:px-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-cta-title">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto" data-testid="text-cta-description">
                Let's discuss your vision and create something extraordinary together. Our team is ready to bring your ideas to life.
              </p>
              <Link href="/contact">
                <Button size="lg" data-testid="button-cta-contact">
                  Get Started Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
