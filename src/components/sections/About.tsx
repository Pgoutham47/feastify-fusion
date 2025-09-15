import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChefHat, Heart, Award, Utensils } from "lucide-react";

export const About = () => {
  const values = [
    {
      icon: ChefHat,
      title: "Authentic Recipes",
      description: "Traditional family recipes passed down through generations"
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every dish prepared with care and attention to detail"
    },
    {
      icon: Award,
      title: "Quality First",
      description: "Premium ingredients and highest hygiene standards"
    },
    {
      icon: Utensils,
      title: "Custom Menus",
      description: "Tailored to your preferences and dietary requirements"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <Badge variant="outline" className="mb-4 border-saffron text-saffron">
              Our Story
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Bringing India's <span className="text-deep-red">Rich Flavors</span> to Your Table
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded with a passion for delicious cafe cuisine, we've been serving 
              communities and businesses with traditional flavors and modern convenience. 
              Our experienced team of chefs, nutritionists, and event experts work together 
              to create memorable dining experiences.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              From intimate family gatherings to large corporate events, we understand 
              that food brings people together. That's why we're committed to delivering 
              not just meals, but moments of joy and connection.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Badge variant="secondary" className="px-4 py-2">500+ Events Catered</Badge>
              <Badge variant="secondary" className="px-4 py-2">50+ Corporate Clients</Badge>
              <Badge variant="secondary" className="px-4 py-2">10+ Years Experience</Badge>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-0 shadow-elegant bg-card/60 backdrop-blur-sm hover:shadow-warm transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-saffron/20 to-deep-red/20 rounded-full flex items-center justify-center">
                      <Icon className="w-7 h-7 text-saffron" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};