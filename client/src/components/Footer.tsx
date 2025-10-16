import { Link } from "wouter";
import { Hammer, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Hammer className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold" data-testid="text-footer-brand">BuildPro</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed" data-testid="text-footer-tagline">
              Transforming visions into reality through expert construction design, web development, and deployment services.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-quicklinks-title">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-home">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-portfolio">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-services">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/process" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-process">
                  Process
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-services-title">Services</h3>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground" data-testid="text-footer-service-0">Design Consultation</li>
              <li className="text-sm text-muted-foreground" data-testid="text-footer-service-1">Architecture Planning</li>
              <li className="text-sm text-muted-foreground" data-testid="text-footer-service-2">Web Development</li>
              <li className="text-sm text-muted-foreground" data-testid="text-footer-service-3">Construction Management</li>
              <li className="text-sm text-muted-foreground" data-testid="text-footer-service-4">Project Deployment</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4" data-testid="text-footer-contact-title">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                <span data-testid="text-footer-address">123 Construction Ave, Build City</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-primary" />
                <span data-testid="text-footer-phone">(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-primary" />
                <span data-testid="text-footer-email">info@buildpro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
            © {new Date().getFullYear()} BuildPro. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-privacy">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-terms">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
