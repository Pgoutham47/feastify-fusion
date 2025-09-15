import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Quote, Calendar, Building2 } from "lucide-react";

const Gallery = () => {
  const eventHighlights = [
    {
      title: "Grand Wedding Reception",
      description: "1200 guests wedding celebration in Mumbai",
      category: "Wedding",
      image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=500&h=300&fit=crop",
      details: "Traditional international cuisine with live counters and premium service"
    },
    {
      title: "Corporate Annual Meet",
      description: "Tech company's 500-person conference catering",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=500&h=300&fit=crop",
      details: "Healthy meal options with interactive food stations"
    },
    {
      title: "Festival Celebration",
      description: "Community Diwali celebration for 800 families",
      category: "Festival",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500&h=300&fit=crop",
      details: "Traditional sweets and authentic regional dishes"
    },
    {
      title: "Birthday Party Extravaganza",
      description: "50th birthday celebration with themed dining",
      category: "Private Party",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=500&h=300&fit=crop",
      details: "Customized menu with live entertainment and themed decorations"
    },
    {
      title: "Product Launch Event",
      description: "Startup's product launch with 300 attendees",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1511578314322-379afb324e94?w=500&h=300&fit=crop",
      details: "Modern international fusion cuisine with networking setup"
    },
    {
      title: "Wedding Anniversary",
      description: "Golden jubilee anniversary celebration",
      category: "Anniversary",
      image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=300&fit=crop",
      details: "Intimate family gathering with traditional family recipes"
    }
  ];

  const corporateSetups = [
    {
      title: "IT Company Cafeteria",
      description: "Daily meal service for 200+ employees",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop",
      details: "Modern cafeteria setup with multiple cuisine options"
    },
    {
      title: "Manufacturing Plant Dining",
      description: "3-shift meal service for 500 workers",
      image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=500&h=300&fit=crop",
      details: "Robust meal delivery system with nutritious options"
    },
    {
      title: "Corporate Office Setup",
      description: "Executive dining and daily meal service",
      image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=500&h=300&fit=crop",
      details: "Premium dining area with healthy meal subscriptions"
    },
    {
      title: "Training Center Catering",
      description: "Residential training program meal service",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500&h=300&fit=crop",
      details: "24/7 meal service for residential training programs"
    }
  ];

  const testimonials = [
    {
      name: "Priya & Rajesh Sharma",
      event: "Wedding Reception",
      rating: 5,
      comment: "Cafe Bellicious made our wedding day absolutely perfect! The food was delicious, beautifully presented, and every guest complimented the wonderful flavors. The team was professional and handled everything seamlessly. Highly recommended!",
      location: "Mumbai",
      date: "March 2024"
    },
    {
      name: "Amit Patel - TechCorp CEO",
      event: "Corporate Annual Conference",
      rating: 5,
      comment: "We've been using Cafe Bellicious for our corporate meals for 2 years now. Their consistency, quality, and reliability are unmatched. The healthy meal options have been a hit with our employees, and their service is always on time.",
      location: "Pune",
      date: "January 2024"
    },
    {
      name: "Meera Krishnan",
      event: "60th Birthday Celebration",
      rating: 5,
      comment: "The delicious flavors brought back wonderful memories! Every dish was prepared to perfection, and the presentation was elegant. The team went above and beyond to accommodate our dietary restrictions.",
      location: "Chennai",
      date: "February 2024"
    },
    {
      name: "Dr. Suresh Gupta",
      event: "Medical Conference",
      rating: 5,
      comment: "Outstanding service for our 3-day medical conference. The variety of healthy options, punctual service, and professional staff made the event memorable. Many attendees asked for your contact details!",
      location: "Delhi",
      date: "December 2023"
    },
    {
      name: "Ravi Kumar - StartupHub",
      event: "Product Launch",
      rating: 5,
      comment: "Cafe Bellicious understood our startup culture perfectly. The fusion menu was innovative, the live counters were a hit, and the pricing was very reasonable. They've become our go-to catering partner!",
      location: "Bangalore",
      date: "November 2023"
    },
    {
      name: "Sunita Agarwal",
      event: "Diwali Community Celebration",
      rating: 5,
      comment: "Managed food for 800 families effortlessly! The traditional sweets and authentic festival menu brought the entire community together. The organization and quality were exemplary.",
      location: "Jaipur",
      date: "October 2023"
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
              Our <span className="text-saffron">Gallery</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore our portfolio of successful events, corporate setups, and satisfied customers. 
              See how we bring delicious flavors to life for every occasion.
            </p>
          </div>
        </section>

        {/* Gallery Tabs */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <Tabs defaultValue="event-highlights" className="w-full">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
                <TabsTrigger value="event-highlights" className="text-base">Event Highlights</TabsTrigger>
                <TabsTrigger value="corporate-setups" className="text-base">Corporate Setups</TabsTrigger>
                <TabsTrigger value="testimonials" className="text-base">Testimonials</TabsTrigger>
              </TabsList>
              
              {/* Event Highlights */}
              <TabsContent value="event-highlights">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold mb-4 text-foreground">
                    Event <span className="text-saffron">Highlights</span>
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    From intimate family celebrations to grand weddings, see how we create memorable dining experiences
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {eventHighlights.map((event, index) => (
                    <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm overflow-hidden">
                      <div className="aspect-video relative overflow-hidden">
                        <img 
                          src={event.image} 
                          alt={event.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge variant="outline" className="bg-white/90 backdrop-blur-sm">
                            {event.category}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-bold text-foreground mb-2">{event.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{event.description}</p>
                        <p className="text-xs text-muted-foreground italic">{event.details}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Corporate Setups */}
              <TabsContent value="corporate-setups">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold mb-4 text-foreground">
                    Corporate <span className="text-saffron">Setups</span>
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Professional dining solutions for businesses of all sizes across various industries
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {corporateSetups.map((setup, index) => (
                    <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm overflow-hidden">
                      <div className="aspect-video relative overflow-hidden">
                        <img 
                          src={setup.image} 
                          alt={setup.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge variant="outline" className="bg-white/90 backdrop-blur-sm">
                            <Building2 className="w-3 h-3 mr-1" />
                            Corporate
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-bold text-foreground mb-2">{setup.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{setup.description}</p>
                        <p className="text-xs text-muted-foreground italic">{setup.details}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Testimonials */}
              <TabsContent value="testimonials">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold mb-4 text-foreground">
                    Customer <span className="text-saffron">Testimonials</span>
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Read what our satisfied customers have to say about their experience with us
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-saffron text-saffron" />
                          ))}
                        </div>
                        <Quote className="w-8 h-8 text-saffron/30 mb-4" />
                        <p className="text-muted-foreground mb-4 italic text-sm leading-relaxed">
                          "{testimonial.comment}"
                        </p>
                        <div className="border-t border-border/50 pt-4">
                          <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                          <p className="text-sm text-saffron">{testimonial.event}</p>
                          <p className="text-xs text-muted-foreground">{testimonial.location} • {testimonial.date}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Our <span className="text-saffron">Achievements</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: "500+", label: "Events Catered", icon: Calendar },
                { number: "50+", label: "Corporate Clients", icon: Building2 },
                { number: "10,000+", label: "Happy Customers", icon: Star },
                { number: "9", label: "Years Experience", icon: Badge }
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="border-0 shadow-elegant bg-card/60 backdrop-blur-sm text-center">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-3xl font-bold text-saffron mb-2">{stat.number}</div>
                      <div className="text-muted-foreground font-medium">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ready to Create Your Own <span className="text-saffron">Success Story</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join hundreds of satisfied customers who have trusted us with their most important moments. 
              Let's make your next event unforgettable!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Plan Your Event
              </Button>
              <Button variant="outline-warm" size="lg">
                View Our Portfolio
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Gallery;