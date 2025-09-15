import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Building2, Users, Clock } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Calendar,
      title: "Event Catering",
      description: "Weddings, birthdays, festivals, and special celebrations",
      features: ["Custom menu planning", "Live cooking counters", "Professional service staff", "Decorative setups"],
      cta: "Plan Your Event"
    },
    {
      icon: Building2,
      title: "Corporate Meals",
      description: "Daily office lunch & dinner with flexible subscription plans",
      features: ["Healthy meal rotations", "Bulk order discounts", "Punctual delivery", "Customizable portions"],
      cta: "Get Quote"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our <span className="text-saffron">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Whether it's a once-in-a-lifetime celebration or daily corporate nourishment, 
            we deliver delicious flavors with unmatched quality and service.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl text-foreground">{service.title}</CardTitle>
                  <CardDescription className="text-lg">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-saffron rounded-full"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="hero" className="w-full">
                    {service.cta}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Additional Services */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Users, title: "Institutional Catering", desc: "Colleges, hostels, training centers" },
            { icon: Clock, title: "24/7 Service", desc: "Round-the-clock meal delivery" },
            { icon: Calendar, title: "Festival Specials", desc: "Traditional seasonal menus" },
            { icon: Building2, title: "Corporate Events", desc: "Conferences, launches, parties" }
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="text-center p-6 rounded-lg bg-white/50 backdrop-blur-sm border border-border/50">
                <div className="w-12 h-12 mx-auto mb-4 bg-gold/20 rounded-full flex items-center justify-center">
                  <Icon className="w-6 h-6 text-deep-red" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};