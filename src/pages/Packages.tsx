import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, Users, Calendar, Building2, Crown, Star, Zap } from "lucide-react";

const Packages = () => {
  const eventPackages = [
    {
      name: "Silver Package",
      price: "₹320",
      unit: "per plate",
      description: "Perfect for intimate family gatherings and small celebrations",
      icon: Star,
      features: [
        "4 Appetizers",
        "6 Main Course Items",
        "3 Bread Varieties",
        "2 Rice Dishes",
        "3 Desserts",
        "Basic Service Staff",
        "Standard Presentation",
        "Disposable Plates"
      ],
      guestRange: "50-150 guests",
      popular: false
    },
    {
      name: "Gold Package",
      price: "₹450",
      unit: "per plate",
      description: "Most popular choice for weddings and corporate events",
      icon: Crown,
      features: [
        "6 Appetizers",
        "8 Main Course Items",
        "4 Bread Varieties",
        "3 Rice Dishes",
        "4 Desserts",
        "Professional Service Staff",
        "Elegant Presentation",
        "Ceramic Dinnerware",
        "Live Counter (1 item)",
        "Welcome Drinks"
      ],
      guestRange: "100-500 guests",
      popular: true
    },
    {
      name: "Platinum Package",
      price: "₹650",
      unit: "per plate",
      description: "Premium experience for grand celebrations and VIP events",
      icon: Zap,
      features: [
        "8 Appetizers",
        "12 Main Course Items",
        "6 Bread Varieties",
        "4 Rice Dishes",
        "6 Desserts",
        "Premium Service Staff",
        "Luxury Presentation",
        "Fine China & Silverware",
        "3 Live Counters",
        "Welcome Drinks & Mocktails",
        "Flower Decorations",
        "Event Coordinator"
      ],
      guestRange: "200-1000+ guests",
      popular: false
    }
  ];

  const buffetPackages = [
    {
      name: "Executive Buffet",
      price: "₹380",
      unit: "per person",
      description: "Professional buffet setup for corporate events",
      features: [
        "5 Appetizers",
        "8 Main Dishes",
        "3 Bread Types",
        "2 Rice Varieties",
        "3 Desserts",
        "Salad Bar",
        "Beverages",
        "Buffet Setup & Service"
      ]
    },
    {
      name: "Grand Buffet",
      price: "₹520",
      unit: "per person",
      description: "Elaborate buffet spread for large celebrations",
      features: [
        "8 Appetizers",
        "12 Main Dishes",
        "5 Bread Types",
        "3 Rice Varieties",
        "5 Desserts",
        "Live Counters (2)",
        "Premium Salad Bar",
        "Fresh Juices & Beverages",
        "Decorative Buffet Setup"
      ]
    }
  ];

  const corporateSubscriptions = [
    {
      name: "Starter Plan",
      price: "₹2,500",
      unit: "per person/month",
      description: "Basic meal plan for small teams",
      icon: Users,
      features: [
        "20 Lunch Meals",
        "Weekly Menu Rotation",
        "Vegetarian Options",
        "Basic Packaging",
        "Standard Delivery",
        "Email Support"
      ],
      minEmployees: "10-50 employees",
      savings: "Save 15%"
    },
    {
      name: "Business Plan",
      price: "₹2,200",
      unit: "per person/month",
      description: "Comprehensive meal solution for growing companies",
      icon: Building2,
      features: [
        "25 Lunch Meals",
        "15 Dinner Meals",
        "Veg & Non-Veg Options",
        "Premium Packaging",
        "Priority Delivery",
        "Monthly Menu Planning",
        "Dedicated Account Manager",
        "Nutritionist Consultation"
      ],
      minEmployees: "50-200 employees",
      savings: "Save 25%",
      popular: true
    },
    {
      name: "Enterprise Plan",
      price: "₹1,950",
      unit: "per person/month",
      description: "Complete corporate dining solution for large organizations",
      icon: Crown,
      features: [
        "30 Lunch Meals",
        "20 Dinner Meals",
        "Multiple Cuisine Options",
        "Eco-friendly Packaging",
        "Express Delivery",
        "Custom Menu Creation",
        "On-site Kitchen Setup",
        "24/7 Support",
        "Quarterly Business Reviews",
        "Employee Feedback System"
      ],
      minEmployees: "200+ employees",
      savings: "Save 35%"
    }
  ];

  const bulkOrderTiers = [
    {
      quantity: "100-250 plates",
      discount: "5% off",
      description: "Small gatherings and office parties"
    },
    {
      quantity: "250-500 plates",
      discount: "10% off",
      description: "Medium events and corporate functions"
    },
    {
      quantity: "500-1000 plates",
      discount: "15% off",
      description: "Large celebrations and conferences"
    },
    {
      quantity: "1000+ plates",
      discount: "20% off",
      description: "Grand events and festivals"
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
              Packages & <span className="text-saffron">Pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Transparent pricing with flexible packages designed to suit every occasion and budget. 
              From intimate gatherings to grand celebrations, we have the perfect solution for you.
            </p>
          </div>
        </section>

        {/* Package Tabs */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <Tabs defaultValue="event-packages" className="w-full">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
                <TabsTrigger value="event-packages" className="text-base">Event Packages</TabsTrigger>
                <TabsTrigger value="corporate-plans" className="text-base">Corporate Plans</TabsTrigger>
                <TabsTrigger value="bulk-orders" className="text-base">Bulk Orders</TabsTrigger>
              </TabsList>
              
              {/* Event Packages */}
              <TabsContent value="event-packages">
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-center mb-4 text-foreground">
                    Event Catering <span className="text-saffron">Packages</span>
                  </h2>
                  <p className="text-center text-muted-foreground mb-8">
                    Choose from our carefully crafted packages or customize your own
                  </p>
                  
                  <div className="grid lg:grid-cols-3 gap-8 mb-12">
                    {eventPackages.map((pkg, index) => {
                      const Icon = pkg.icon;
                      return (
                        <Card key={index} className={`border-0 shadow-elegant hover:shadow-warm transition-all duration-300 relative ${
                          pkg.popular ? 'ring-2 ring-saffron bg-card shadow-warm' : 'bg-card/80 backdrop-blur-sm'
                        }`}>
                          {pkg.popular && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                              <Badge variant="outline" className="bg-saffron text-white border-saffron px-4 py-1">
                                Most Popular
                              </Badge>
                            </div>
                          )}
                          <CardHeader className="text-center pb-4">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                              <Icon className="w-8 h-8 text-white" />
                            </div>
                            <CardTitle className="text-2xl text-foreground">{pkg.name}</CardTitle>
                            <div className="text-3xl font-bold text-saffron">
                              {pkg.price} <span className="text-sm text-muted-foreground font-normal">{pkg.unit}</span>
                            </div>
                            <CardDescription className="text-base">{pkg.description}</CardDescription>
                            <Badge variant="secondary" className="mt-2">{pkg.guestRange}</Badge>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-3 mb-6">
                              {pkg.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                  <Check className="w-4 h-4 text-saffron" />
                                  <span className="text-muted-foreground">{feature}</span>
                                </li>
                              ))}
                            </ul>
                            <Button 
                              variant={pkg.popular ? "hero" : "outline-warm"} 
                              className="w-full"
                            >
                              Select Package
                            </Button>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>

                  {/* Buffet Packages */}
                  <div className="mt-16">
                    <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
                      Buffet <span className="text-deep-red">Packages</span>
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-8">
                      {buffetPackages.map((pkg, index) => (
                        <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                          <CardHeader>
                            <CardTitle className="text-xl text-foreground">{pkg.name}</CardTitle>
                            <div className="text-2xl font-bold text-deep-red">
                              {pkg.price} <span className="text-sm text-muted-foreground font-normal">{pkg.unit}</span>
                            </div>
                            <CardDescription className="text-base">{pkg.description}</CardDescription>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-3 mb-6">
                              {pkg.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                  <Check className="w-4 h-4 text-deep-red" />
                                  <span className="text-muted-foreground">{feature}</span>
                                </li>
                              ))}
                            </ul>
                            <Button variant="outline-warm" className="w-full">
                              Choose Buffet
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Corporate Plans */}
              <TabsContent value="corporate-plans">
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-center mb-4 text-foreground">
                    Corporate Meal <span className="text-saffron">Subscriptions</span>
                  </h2>
                  <p className="text-center text-muted-foreground mb-8">
                    Flexible monthly plans with significant savings for regular corporate meals
                  </p>
                  
                  <div className="grid lg:grid-cols-3 gap-8">
                    {corporateSubscriptions.map((plan, index) => {
                      const Icon = plan.icon;
                      return (
                        <Card key={index} className={`border-0 shadow-elegant hover:shadow-warm transition-all duration-300 relative ${
                          plan.popular ? 'ring-2 ring-saffron bg-card shadow-warm' : 'bg-card/80 backdrop-blur-sm'
                        }`}>
                          {plan.popular && (
                            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                              <Badge variant="outline" className="bg-saffron text-white border-saffron px-4 py-1">
                                Recommended
                              </Badge>
                            </div>
                          )}
                          <CardHeader className="text-center pb-4">
                            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                              <Icon className="w-8 h-8 text-white" />
                            </div>
                            <CardTitle className="text-2xl text-foreground">{plan.name}</CardTitle>
                            <div className="text-3xl font-bold text-saffron">
                              {plan.price} <span className="text-sm text-muted-foreground font-normal">{plan.unit}</span>
                            </div>
                            <CardDescription className="text-base">{plan.description}</CardDescription>
                            <div className="flex gap-2 mt-2">
                              <Badge variant="secondary">{plan.minEmployees}</Badge>
                              <Badge variant="outline" className="border-saffron text-saffron">{plan.savings}</Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <ul className="space-y-3 mb-6">
                              {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-3">
                                  <Check className="w-4 h-4 text-saffron" />
                                  <span className="text-muted-foreground">{feature}</span>
                                </li>
                              ))}
                            </ul>
                            <Button 
                              variant={plan.popular ? "hero" : "outline-warm"} 
                              className="w-full"
                            >
                              Get Started
                            </Button>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              </TabsContent>

              {/* Bulk Orders */}
              <TabsContent value="bulk-orders">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-3xl font-bold text-center mb-4 text-foreground">
                    Bulk Order <span className="text-saffron">Discounts</span>
                  </h2>
                  <p className="text-center text-muted-foreground mb-12">
                    Save more with larger orders - perfect for festivals, community events, and corporate gatherings
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {bulkOrderTiers.map((tier, index) => (
                      <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-bold text-foreground">{tier.quantity}</h3>
                            <Badge variant="outline" className="border-saffron text-saffron text-lg px-3 py-1">
                              {tier.discount}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground">{tier.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Card className="border-0 shadow-elegant bg-gradient-to-r from-saffron/10 to-deep-red/10 backdrop-blur-sm">
                    <CardContent className="p-8 text-center">
                      <h3 className="text-2xl font-bold text-foreground mb-4">
                        Need Even Larger Quantities?
                      </h3>
                      <p className="text-lg text-muted-foreground mb-6">
                        For orders above 2000 plates or regular bulk requirements, 
                        contact us for custom pricing and exclusive partnership deals.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="hero" size="lg">
                          Get Bulk Quote
                        </Button>
                        <Button variant="outline-warm" size="lg">
                          Partnership Inquiry
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Custom Package CTA */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Need a <span className="text-saffron">Custom Package</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Every event is unique. Let us create a personalized package 
              that perfectly matches your requirements and budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Create Custom Package
              </Button>
              <Button variant="outline-warm" size="lg">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Packages;