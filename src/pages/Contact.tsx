import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Users, Calendar } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Phone,
      title: "Call Us",
      primary: "+91 98765 43210",
      secondary: "+91 87654 32109",
      description: "24/7 booking hotline",
      color: "saffron"
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      primary: "+91 98765 43210",
      secondary: "Quick responses",
      description: "Instant messaging support",
      color: "deep-red"
    },
    {
      icon: Mail,
      title: "Email Us",
      primary: "events@cafebellicious.com",
      secondary: "corporate@cafebellicious.com",
      description: "Detailed inquiries welcome",
      color: "gold"
    },
    {
      icon: MapPin,
      title: "Visit Us",
      primary: "123 Spice Street, Food City",
      secondary: "Mumbai, Maharashtra 400001",
      description: "Mon-Sat: 9 AM - 8 PM",
      color: "saffron"
    }
  ];

  const offices = [
    {
      city: "Mumbai (Head Office)",
      address: "123 Spice Street, Food City, Mumbai 400001",
      phone: "+91 98765 43210",
      email: "mumbai@cafebellicious.com",
      hours: "Mon-Sat: 9:00 AM - 8:00 PM"
    },
    {
      city: "Pune Branch",
      address: "456 Flavor Lane, Pune 411001",
      phone: "+91 98765 43211",
      email: "pune@cafebellicious.com",
      hours: "Mon-Sat: 9:00 AM - 7:00 PM"
    },
    {
      city: "Nashik Branch",
      address: "789 Taste Tower, Nashik 422001",
      phone: "+91 98765 43212",
      email: "nashik@cafebellicious.com",
      hours: "Mon-Sat: 9:00 AM - 7:00 PM"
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
              Contact <span className="text-saffron">Us</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to plan your next event or set up corporate meal delivery? 
              Get in touch with our expert team for personalized service and competitive quotes.
            </p>
          </div>
        </section>

        {/* Quick Contact Methods */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-${method.color} to-deep-red rounded-full flex items-center justify-center`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold text-foreground mb-2">{method.title}</h3>
                      <p className="text-sm font-medium text-foreground mb-1">{method.primary}</p>
                      <p className="text-sm text-muted-foreground mb-2">{method.secondary}</p>
                      <p className="text-xs text-muted-foreground">{method.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Quick Inquiry Form */}
              <div className="lg:col-span-2">
                <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-2xl text-foreground flex items-center gap-3">
                      <Send className="w-6 h-6 text-saffron" />
                      Quick Inquiry Form
                    </CardTitle>
                    <CardDescription className="text-base">
                      Send us a message and we'll respond within 2 hours during business hours
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="contact-name">Full Name *</Label>
                        <Input id="contact-name" placeholder="Your full name" required />
                      </div>
                      <div>
                        <Label htmlFor="contact-phone">Phone Number *</Label>
                        <Input id="contact-phone" placeholder="+91 98765 43210" required />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="contact-email">Email Address *</Label>
                      <Input id="contact-email" type="email" placeholder="your.email@example.com" required />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="inquiry-type">Inquiry Type *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select inquiry type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="event">Event Catering</SelectItem>
                            <SelectItem value="corporate">Corporate Meals</SelectItem>
                            <SelectItem value="pricing">Pricing Information</SelectItem>
                            <SelectItem value="partnership">Partnership</SelectItem>
                            <SelectItem value="feedback">Feedback</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="preferred-contact">Preferred Contact Method</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="How should we contact you?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="phone">Phone Call</SelectItem>
                            <SelectItem value="whatsapp">WhatsApp</SelectItem>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="any">Any Method</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="contact-subject">Subject</Label>
                      <Input id="contact-subject" placeholder="Brief subject of your inquiry" />
                    </div>

                    <div>
                      <Label htmlFor="contact-message">Message *</Label>
                      <Textarea 
                        id="contact-message" 
                        placeholder="Please provide details about your event, requirements, date, number of guests, budget range, or any specific questions..."
                        className="min-h-[120px]"
                        required
                      />
                    </div>

                    <Button variant="hero" className="w-full" size="lg">
                      <Send className="w-4 h-4 mr-2" />
                      Send Inquiry
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      * Required fields. We'll get back to you within 2 hours during business hours.
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Business Hours & Additional Info */}
              <div className="space-y-6">
                {/* Business Hours */}
                <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground flex items-center gap-3">
                      <Clock className="w-5 h-5 text-saffron" />
                      Business Hours
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monday - Friday</span>
                      <span className="font-medium text-foreground">9:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Saturday</span>
                      <span className="font-medium text-foreground">9:00 AM - 10:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sunday</span>
                      <span className="font-medium text-foreground">10:00 AM - 8:00 PM</span>
                    </div>
                    <div className="pt-4 border-t border-border/50">
                      <p className="text-sm text-muted-foreground">
                        <strong className="text-saffron">Emergency Booking:</strong> Available 24/7 for urgent requirements
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground">Why Choose Us</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-saffron" />
                      <div>
                        <p className="font-medium text-foreground">500+ Events</p>
                        <p className="text-sm text-muted-foreground">Successfully catered</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-deep-red" />
                      <div>
                        <p className="font-medium text-foreground">2 Hour Response</p>
                        <p className="text-sm text-muted-foreground">Average inquiry response time</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-gold" />
                      <div>
                        <p className="font-medium text-foreground">Pan-Maharashtra</p>
                        <p className="text-sm text-muted-foreground">Service coverage area</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Service Areas */}
                <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-xl text-foreground">Service Areas</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm"><strong>Primary:</strong> Mumbai, Pune, Nashik</p>
                      <p className="text-sm"><strong>Extended:</strong> Thane, Aurangabad, Kolhapur</p>
                      <p className="text-sm text-muted-foreground">
                        Special arrangements available for other locations
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Office Locations */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Our <span className="text-saffron">Locations</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Visit us at any of our convenient locations across Maharashtra
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {offices.map((office, index) => (
                <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                  <CardContent className="p-6">
                    <h3 className="font-bold text-foreground mb-4 text-lg">{office.city}</h3>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-saffron mt-1" />
                        <p className="text-sm text-muted-foreground">{office.address}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-deep-red" />
                        <p className="text-sm font-medium text-foreground">{office.phone}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-gold" />
                        <p className="text-sm text-muted-foreground">{office.email}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-saffron" />
                        <p className="text-sm text-muted-foreground">{office.hours}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex gap-2">
                      <Button variant="outline-warm" size="sm" className="flex-1">
                        Get Directions
                      </Button>
                      <Button variant="hero" size="sm" className="flex-1">
                        Call Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Find <span className="text-saffron">Us</span>
              </h2>
            </div>
            
            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm overflow-hidden">
              <div className="aspect-video bg-muted/50 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-saffron mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground mb-4">
                    Mumbai Head Office: 123 Spice Street, Food City
                  </p>
                  <Button variant="outline-warm">
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 bg-background">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Frequently Asked <span className="text-saffron">Questions</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-foreground mb-2">How far in advance should I book?</h4>
                <p className="text-muted-foreground mb-4">We recommend booking 2-4 weeks in advance for events, though we can accommodate shorter notice based on availability.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Do you provide services outside Mumbai?</h4>
                <p className="text-muted-foreground mb-4">Yes, we serve across Maharashtra including Pune, Nashik, and can arrange services for other locations.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Can you accommodate dietary restrictions?</h4>
                <p className="text-muted-foreground mb-4">Absolutely! We specialize in Jain, vegan, diabetic-friendly, and other dietary requirement menus.</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">What's included in the service?</h4>
                <p className="text-muted-foreground mb-4">Our packages include food, basic service staff, serving equipment, and cleanup. Additional services available on request.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;