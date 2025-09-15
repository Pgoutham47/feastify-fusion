import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building2, Users, Clock, Utensils, Music, Sparkles, Shirt } from "lucide-react";

const Services = () => {
  const eventServices = [
    {
      title: "Weddings",
      description: "Grand wedding celebrations with traditional and modern Indian cuisine",
      features: ["Multi-cuisine menus", "Live cooking stations", "Decorative food displays", "Bridal family consultations"],
      icon: Users
    },
    {
      title: "Corporate Events",
      description: "Professional catering for conferences, launches, and office parties",
      features: ["Business lunch setups", "Conference refreshments", "Product launch catering", "Team celebration meals"],
      icon: Building2
    },
    {
      title: "Private Parties",
      description: "Intimate celebrations for birthdays, anniversaries, and family gatherings",
      features: ["Customized party menus", "Home-style comfort food", "Special occasion cakes", "Themed dining setups"],
      icon: Calendar
    },
    {
      title: "Festivals & Community Gatherings",
      description: "Traditional festival feasts and community event catering",
      features: ["Festival special menus", "Community hall setups", "Religious ceremony catering", "Cultural event dining"],
      icon: Sparkles
    }
  ];

  const corporateServices = [
    {
      title: "Daily Office Lunch & Dinner",
      description: "Nutritious, fresh meals delivered to your workplace daily",
      features: ["Rotating weekly menus", "Nutritionist-approved meals", "Punctual delivery", "Hot food guarantee"],
      price: "Starting ₹120/meal"
    },
    {
      title: "Subscription Plans",
      description: "Flexible monthly plans for consistent corporate meal delivery",
      features: ["Weekly/Monthly subscriptions", "Employee meal vouchers", "Bulk order discounts", "Customizable portions"],
      price: "Starting ₹2,500/month per person"
    },
    {
      title: "Healthy/Custom Menus",
      description: "Specialized menus for dietary restrictions and health goals",
      features: ["Diabetic-friendly options", "Low-sodium meals", "High-protein diets", "Vegan & Jain options"],
      price: "Premium ₹150/meal"
    },
    {
      title: "Institutional Meal Supply",
      description: "Large-scale meal programs for colleges, hostels, and training centers",
      features: ["Mess hall management", "Student meal plans", "Hostel dining services", "Training center catering"],
      price: "Bulk rates available"
    }
  ];

  const addOns = [
    {
      icon: Utensils,
      title: "Live Counters",
      description: "Interactive cooking stations with chefs preparing fresh dishes",
      options: ["Dosa Counter", "Chaat Counter", "Kebab Grill", "Sweet Counter"]
    },
    {
      icon: Sparkles,
      title: "Décor",
      description: "Elegant table settings and thematic decorations",
      options: ["Floral arrangements", "Traditional settings", "Modern themes", "Custom centerpieces"]
    },
    {
      icon: Shirt,
      title: "Staffing",
      description: "Professional service staff for seamless event execution",
      options: ["Waiters & servers", "Kitchen assistants", "Event coordinators", "Cleanup crew"]
    },
    {
      icon: Music,
      title: "Rentals",
      description: "Complete event setup equipment and furniture",
      options: ["Tables & chairs", "Serving equipment", "Audio systems", "Tent & canopy"]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Our <span className="text-saffron">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Comprehensive catering solutions for every occasion - from intimate celebrations 
              to large corporate events, we deliver authentic Indian cuisine with exceptional service.
            </p>
          </div>
        </section>

        {/* Event Catering */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4 border-saffron text-saffron">
                Event Catering
              </Badge>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Making Every <span className="text-deep-red">Celebration</span> Memorable
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From intimate family gatherings to grand celebrations, we bring authentic Indian flavors 
                and professional service to make your special moments unforgettable.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {eventServices.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                        </div>
                      </div>
                      <CardDescription className="text-base">{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3 mb-6">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-saffron rounded-full"></div>
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button variant="hero" className="w-full">
                        Get Event Quote
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Corporate Meals */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4 border-deep-red text-deep-red">
                Corporate Meals
              </Badge>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Nourishing Your <span className="text-saffron">Workforce</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Reliable, nutritious, and delicious meal solutions for businesses of all sizes. 
                Keep your team energized with our flexible corporate meal programs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {corporateServices.map((service, index) => (
                <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                      <Badge variant="outline" className="border-saffron text-saffron">{service.price}</Badge>
                    </div>
                    <CardDescription className="text-base">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-deep-red rounded-full"></div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline-warm" className="w-full">
                      Get Corporate Quote
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Add-ons */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <Badge variant="outline" className="mb-4 border-gold text-spice-brown">
                Add-on Services
              </Badge>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Complete Event <span className="text-saffron">Solutions</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Enhance your event with our additional services - from live cooking demonstrations 
                to complete event management solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {addOns.map((addon, index) => {
                const Icon = addon.icon;
                return (
                  <Card key={index} className="border-0 shadow-elegant bg-card/60 backdrop-blur-sm hover:shadow-warm transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron/20 to-deep-red/20 rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-saffron" />
                      </div>
                      <h3 className="font-bold text-foreground mb-2">{addon.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{addon.description}</p>
                      <div className="space-y-2">
                        {addon.options.map((option, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs mx-1">
                            {option}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <div className="text-center mt-12">
              <Button variant="hero" size="lg">
                Customize Your Package
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Services;