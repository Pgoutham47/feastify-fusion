import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Phone, MessageCircle, Mail, Calendar, Users, Building2, PartyPopper, Clock } from "lucide-react";

const BookNow = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Book <span className="text-saffron">Now</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ready to make your event memorable? Fill out our quick booking form 
              or contact us directly for immediate assistance.
            </p>
          </div>
        </section>

        {/* Quick Contact Bar */}
        <section className="py-8 bg-gradient-to-r from-saffron to-deep-red">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-white">
              <div className="flex items-center gap-3">
                <Phone className="w-6 h-6" />
                <div>
                  <p className="font-semibold">Call Now</p>
                  <p className="text-white/90">+91 98765 43210</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="w-6 h-6" />
                <div>
                  <p className="font-semibold">WhatsApp</p>
                  <p className="text-white/90">+91 87654 32109</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-6 h-6" />
                <div>
                  <p className="font-semibold">Email Us</p>
                  <p className="text-white/90">events@cafebellicious.com</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Booking Forms */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Event Booking Form */}
              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                      <PartyPopper className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-foreground">Event Catering Booking</CardTitle>
                      <CardDescription className="text-base">Wedding, party, or special celebration</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Personal Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="event-name">Full Name *</Label>
                        <Input id="event-name" placeholder="Your full name" required />
                      </div>
                      <div>
                        <Label htmlFor="event-phone">Phone Number *</Label>
                        <Input id="event-phone" placeholder="+91 98765 43210" required />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="event-email">Email Address *</Label>
                      <Input id="event-email" type="email" placeholder="your.email@example.com" required />
                    </div>
                  </div>

                  {/* Event Details */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Event Details</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="event-type">Event Type *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select event type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="wedding">Wedding</SelectItem>
                            <SelectItem value="corporate">Corporate Event</SelectItem>
                            <SelectItem value="birthday">Birthday Party</SelectItem>
                            <SelectItem value="anniversary">Anniversary</SelectItem>
                            <SelectItem value="festival">Festival Celebration</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="event-date">Event Date *</Label>
                        <Input id="event-date" type="date" required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="event-time">Event Time</Label>
                        <Input id="event-time" type="time" />
                      </div>
                      <div>
                        <Label htmlFor="event-guests">Number of Guests *</Label>
                        <Input id="event-guests" placeholder="Expected guests" required />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="event-venue">Venue/Location *</Label>
                      <Input id="event-venue" placeholder="Event venue address" required />
                    </div>
                  </div>

                  {/* Service Preferences */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Service Preferences</h3>
                    <div>
                      <Label htmlFor="event-package">Preferred Package</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select package" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="silver">Silver Package - ₹320/plate</SelectItem>
                          <SelectItem value="gold">Gold Package - ₹450/plate</SelectItem>
                          <SelectItem value="platinum">Platinum Package - ₹650/plate</SelectItem>
                          <SelectItem value="custom">Custom Package</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div className="space-y-3">
                      <Label>Add-on Services</Label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          "Live Counters",
                          "Decoration",
                          "Service Staff",
                          "Equipment Rental",
                          "Photography Setup",
                          "Music System"
                        ].map((addon) => (
                          <div key={addon} className="flex items-center space-x-2">
                            <Checkbox id={addon} />
                            <Label htmlFor={addon} className="text-sm">{addon}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="event-requirements">Special Requirements</Label>
                    <Textarea 
                      id="event-requirements" 
                      placeholder="Dietary restrictions, theme preferences, special requests..." 
                      className="min-h-[100px]"
                    />
                  </div>

                  <Button variant="hero" className="w-full" size="lg">
                    Submit Event Booking Request
                  </Button>
                </CardContent>
              </Card>

              {/* Corporate Meal Quote Form */}
              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-deep-red to-saffron rounded-full flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="text-2xl text-foreground">Corporate Meal Quote</CardTitle>
                      <CardDescription className="text-base">Daily office meals & bulk orders</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Company Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Company Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="corp-contact">Contact Person *</Label>
                        <Input id="corp-contact" placeholder="Your name" required />
                      </div>
                      <div>
                        <Label htmlFor="corp-designation">Designation</Label>
                        <Input id="corp-designation" placeholder="HR Manager, Admin, etc." />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="corp-company">Company Name *</Label>
                      <Input id="corp-company" placeholder="Your company name" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="corp-phone">Phone Number *</Label>
                        <Input id="corp-phone" placeholder="+91 98765 43210" required />
                      </div>
                      <div>
                        <Label htmlFor="corp-email">Email Address *</Label>
                        <Input id="corp-email" type="email" placeholder="company@example.com" required />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="corp-address">Office Address</Label>
                      <Input id="corp-address" placeholder="Complete office address" />
                    </div>
                  </div>

                  {/* Meal Requirements */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Meal Requirements</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="corp-employees">Number of Employees *</Label>
                        <Input id="corp-employees" placeholder="Expected meal count" required />
                      </div>
                      <div>
                        <Label htmlFor="corp-frequency">Service Frequency *</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="occasional">Occasional/Event Based</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <Label>Meal Types Required</Label>
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          "Breakfast",
                          "Lunch",
                          "Dinner",
                          "Snacks",
                          "Tea/Coffee",
                          "Event Catering"
                        ].map((meal) => (
                          <div key={meal} className="flex items-center space-x-2">
                            <Checkbox id={meal} />
                            <Label htmlFor={meal} className="text-sm">{meal}</Label>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="corp-start-date">Preferred Start Date</Label>
                      <Input id="corp-start-date" type="date" />
                    </div>
                  </div>

                  {/* Preferences */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-foreground">Dietary Preferences</h3>
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          "Vegetarian",
                          "Non-Vegetarian",
                          "Vegan Options",
                          "Jain Food",
                          "Diabetic Friendly",
                          "Low Sodium"
                        ].map((pref) => (
                          <div key={pref} className="flex items-center space-x-2">
                            <Checkbox id={pref} />
                            <Label htmlFor={pref} className="text-sm">{pref}</Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="corp-additional">Additional Requirements</Label>
                    <Textarea 
                      id="corp-additional" 
                      placeholder="Budget range, delivery times, special requirements..." 
                      className="min-h-[100px]"
                    />
                  </div>

                  <Button variant="hero" className="w-full" size="lg">
                    Request Corporate Meal Quote
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Need <span className="text-saffron">Immediate</span> Assistance?
              </h2>
              <p className="text-lg text-muted-foreground">
                For urgent bookings or quick queries, reach out to us directly
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm hover:shadow-warm transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Call Direct</h3>
                  <p className="text-muted-foreground mb-4">Speak with our booking team</p>
                  <Button variant="outline-warm" className="w-full">
                    +91 98765 43210
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm hover:shadow-warm transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-deep-red to-saffron rounded-full flex items-center justify-center">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">WhatsApp Chat</h3>
                  <p className="text-muted-foreground mb-4">Quick responses via WhatsApp</p>
                  <Button variant="outline-warm" className="w-full">
                    Chat Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm hover:shadow-warm transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">Schedule Meeting</h3>
                  <p className="text-muted-foreground mb-4">Book a consultation call</p>
                  <Button variant="outline-warm" className="w-full">
                    Schedule Call
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Response Time */}
        <section className="py-12 bg-gradient-to-r from-saffron/10 to-deep-red/10">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="border-saffron text-saffron px-4 py-2">
                  <Clock className="w-4 h-4 mr-2" />
                  Quick Response
                </Badge>
                <span className="text-muted-foreground">We respond within 2 hours</span>
              </div>
              <div className="flex items-center gap-3">
                <Badge variant="outline" className="border-deep-red text-deep-red px-4 py-2">
                  <Users className="w-4 h-4 mr-2" />
                  Expert Team
                </Badge>
                <span className="text-muted-foreground">Dedicated booking specialists</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default BookNow;