import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@shared/schema";
import { Loader2 } from "lucide-react";

import residentialImage from "@assets/generated_images/Modern_residential_home_exterior_49ddf45c.png";
import officeImage from "@assets/generated_images/Contemporary_office_building_4ab6cc7e.png";
import warehouseImage from "@assets/generated_images/Modern_industrial_warehouse_facility_b1d7802c.png";
import apartmentImage from "@assets/generated_images/Luxury_apartment_complex_building_6fe99aad.png";
import retailImage from "@assets/generated_images/Modern_retail_shopping_center_64a2d865.png";
import healthcareImage from "@assets/generated_images/Modern_healthcare_facility_building_6d5f6536.png";
import schoolImage from "@assets/generated_images/Modern_educational_facility_building_bffa62d4.png";
import hotelImage from "@assets/generated_images/Boutique_hotel_building_exterior_c650ca96.png";
import mixedUseImage from "@assets/generated_images/Mixed-use_urban_development_building_0a781e12.png";
import communityImage from "@assets/generated_images/Modern_community_center_building_a824b69b.png";
import greenImage from "@assets/generated_images/Sustainable_green_building_design_7a7cfc6e.png";

const imageMap: Record<string, string> = {
  residential: residentialImage,
  office: officeImage,
  warehouse: warehouseImage,
  apartment: apartmentImage,
  retail: retailImage,
  healthcare: healthcareImage,
  school: schoolImage,
  hotel: hotelImage,
  mixeduse: mixedUseImage,
  community: communityImage,
  green: greenImage,
};

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const categories = [
    { value: "all", label: "All Projects" },
    { value: "residential", label: "Residential" },
    { value: "commercial", label: "Commercial" },
    { value: "industrial", label: "Industrial" },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects?.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6" data-testid="text-portfolio-title">
            Our Portfolio
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-portfolio-description">
            Explore our diverse range of completed projects across residential, commercial, and industrial sectors.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={selectedCategory === category.value ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.value)}
              data-testid={`button-category-${category.value}`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredProjects && filteredProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card 
                key={project.id} 
                className="overflow-hidden hover-elevate active-elevate-2 transition-all group"
                data-testid={`card-project-${project.id}`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={imageMap[project.imageUrl] || residentialImage}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-testid={`img-project-${project.id}`}
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <h3 className="text-xl font-semibold" data-testid={`text-project-title-${project.id}`}>
                      {project.title}
                    </h3>
                    <Badge variant="secondary" data-testid={`badge-category-${project.id}`}>
                      {project.category}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4" data-testid={`text-project-description-${project.id}`}>
                    {project.description}
                  </p>
                  {project.duration && (
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span data-testid={`text-project-duration-${project.id}`}>Duration: {project.duration}</span>
                      {project.teamSize && <span data-testid={`text-project-team-${project.id}`}>Team: {project.teamSize}</span>}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground" data-testid="text-no-projects">No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
