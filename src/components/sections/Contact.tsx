import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const Contact = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Get In <span className="text-saffron">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to plan your next event or set up corporate meal delivery? 
            Contact us today for a personalized quote and menu consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-saffron/20 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-saffron" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Call Us</h3>
                    <p className="text-muted-foreground">+91 98765 43210</p>
                    <p className="text-muted-foreground">+91 87654 32109</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-deep-red/20 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-deep-red" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Email Us</h3>
                    <p className="text-muted-foreground">events@cafebellicious.com</p>
                    <p className="text-muted-foreground">corporate@cafebellicious.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-spice-brown" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Visit Us</h3>
                    <p className="text-muted-foreground">123 Spice Street, Food City</p>
                    <p className="text-muted-foreground">Mumbai, Maharashtra 400001</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-saffron/20 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-saffron" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Working Hours</h3>
                    <p className="text-muted-foreground">Mon-Sat: 9:00 AM - 10:00 PM</p>
                    <p className="text-muted-foreground">Sunday: 10:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Forms */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {/* Event Booking Form */}
            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Book Event Catering</CardTitle>
                <CardDescription>Wedding, party, or special celebration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="event-name">Name</Label>
                    <Input id="event-name" placeholder="Your name" />
                  </div>
                  <div>
                    <Label htmlFor="event-phone">Phone</Label>
                    <Input id="event-phone" placeholder="Your phone" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="event-email">Email</Label>
                  <Input id="event-email" type="email" placeholder="Your email" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="event-date">Event Date</Label>
                    <Input id="event-date" type="date" />
                  </div>
                  <div>
                    <Label htmlFor="event-guests">Guests</Label>
                    <Input id="event-guests" placeholder="Number of guests" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="event-details">Event Details</Label>
                  <Textarea id="event-details" placeholder="Tell us about your event..." />
                </div>
                <Button variant="hero" className="w-full">
                  Submit Event Request
                </Button>
              </CardContent>
            </Card>

            {/* Corporate Quote Form */}
            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-xl text-foreground">Corporate Meal Quote</CardTitle>
                <CardDescription>Daily office meals & bulk orders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="corp-name">Contact Name</Label>
                    <Input id="corp-name" placeholder="Your name" />
                  </div>
                  <div>
                    <Label htmlFor="corp-company">Company</Label>
                    <Input id="corp-company" placeholder="Company name" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="corp-email">Email</Label>
                  <Input id="corp-email" type="email" placeholder="Company email" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="corp-employees">Employees</Label>
                    <Input id="corp-employees" placeholder="Number of employees" />
                  </div>
                  <div>
                    <Label htmlFor="corp-frequency">Frequency</Label>
                    <Input id="corp-frequency" placeholder="Daily/Weekly/Monthly" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="corp-requirements">Requirements</Label>
                  <Textarea id="corp-requirements" placeholder="Dietary preferences, delivery times..." />
                </div>
                <Button variant="hero" className="w-full">
                  Get Corporate Quote
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};