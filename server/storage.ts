import { type Project, type InsertProject, type ContactSubmission, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  
  getContactSubmissions(): Promise<ContactSubmission[]>;
  createContactSubmission(contact: InsertContact): Promise<ContactSubmission>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project>;
  private contactSubmissions: Map<string, ContactSubmission>;

  constructor() {
    this.projects = new Map();
    this.contactSubmissions = new Map();
    this.seedProjects();
  }

  private seedProjects() {
    const sampleProjects: InsertProject[] = [
      {
        title: "Modern Residential Villa",
        description: "A luxurious two-story modern villa featuring floor-to-ceiling windows, open-plan living spaces, and sustainable design elements.",
        category: "residential",
        imageUrl: "residential",
        duration: "8 months",
        technologies: "Sustainable materials, Smart home integration",
        teamSize: 12,
        featured: 1,
      },
      {
        title: "Corporate Office Tower",
        description: "Contemporary 15-story office building with glass facade, energy-efficient systems, and collaborative workspaces.",
        category: "commercial",
        imageUrl: "office",
        duration: "18 months",
        technologies: "Steel frame, Energy management systems",
        teamSize: 45,
        featured: 1,
      },
      {
        title: "Industrial Warehouse Complex",
        description: "Large-scale industrial facility with advanced logistics systems, loading docks, and climate-controlled storage.",
        category: "industrial",
        imageUrl: "warehouse",
        duration: "12 months",
        technologies: "Prefab construction, Automated systems",
        teamSize: 30,
        featured: 0,
      },
      {
        title: "Luxury Apartment Complex",
        description: "Multi-story residential building with premium amenities, rooftop gardens, and modern architectural design.",
        category: "residential",
        imageUrl: "apartment",
        duration: "14 months",
        technologies: "Reinforced concrete, Green building",
        teamSize: 35,
        featured: 1,
      },
      {
        title: "Retail Shopping Center",
        description: "Modern shopping center with outdoor plaza, diverse retail spaces, and pedestrian-friendly design.",
        category: "commercial",
        imageUrl: "retail",
        duration: "16 months",
        technologies: "Mixed-use design, Sustainable materials",
        teamSize: 40,
        featured: 0,
      },
      {
        title: "Healthcare Medical Center",
        description: "State-of-the-art medical facility with advanced infrastructure, patient-focused design, and healing environments.",
        category: "commercial",
        imageUrl: "healthcare",
        duration: "20 months",
        technologies: "Medical-grade systems, Accessibility features",
        teamSize: 50,
        featured: 0,
      },
      {
        title: "Educational Campus Building",
        description: "Modern school building with flexible learning spaces, technology integration, and sustainable design.",
        category: "commercial",
        imageUrl: "school",
        duration: "15 months",
        technologies: "Modular design, Smart classrooms",
        teamSize: 28,
        featured: 0,
      },
      {
        title: "Boutique Hotel",
        description: "Elegant hospitality venue with contemporary design, luxurious amenities, and guest-focused architecture.",
        category: "commercial",
        imageUrl: "hotel",
        duration: "12 months",
        technologies: "Premium finishes, Smart rooms",
        teamSize: 25,
        featured: 0,
      },
      {
        title: "Mixed-Use Urban Development",
        description: "Vibrant urban complex combining retail, residential, and office spaces in a walkable community design.",
        category: "commercial",
        imageUrl: "mixeduse",
        duration: "24 months",
        technologies: "Mixed-use planning, Transit-oriented design",
        teamSize: 60,
        featured: 1,
      },
      {
        title: "Community Recreation Center",
        description: "Public facility with sports facilities, meeting spaces, and community gathering areas.",
        category: "commercial",
        imageUrl: "community",
        duration: "10 months",
        technologies: "Multi-purpose design, Accessible architecture",
        teamSize: 20,
        featured: 0,
      },
      {
        title: "Sustainable Green Building",
        description: "Eco-friendly construction with solar panels, green walls, rainwater harvesting, and LEED certification.",
        category: "commercial",
        imageUrl: "green",
        duration: "14 months",
        technologies: "Solar energy, Green roofs, Recycled materials",
        teamSize: 32,
        featured: 1,
      },
    ];

    sampleProjects.forEach((project) => {
      const id = randomUUID();
      this.projects.set(id, { ...project, id });
    });
  }

  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = { ...insertProject, id };
    this.projects.set(id, project);
    return project;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values());
  }

  async createContactSubmission(insertContact: InsertContact): Promise<ContactSubmission> {
    const id = randomUUID();
    const submittedAt = new Date().toISOString();
    const contact: ContactSubmission = { ...insertContact, id, submittedAt };
    this.contactSubmissions.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
