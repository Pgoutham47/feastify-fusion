import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Leaf, Beef, Clock, Star } from "lucide-react";

const Menus = () => {
  const eventMenus = [
    {
      category: "North Indian",
      description: "Rich and aromatic dishes from the northern regions",
      price: "₹450/plate",
      type: "Regional",
      items: {
        appetizers: ["Samosa", "Pakora", "Aloo Tikki", "Paneer Tikka"],
        mains: ["Butter Chicken", "Dal Makhani", "Palak Paneer", "Rajma"],
        breads: ["Naan", "Roti", "Kulcha", "Paratha"],
        rice: ["Jeera Rice", "Biryani", "Pulao"],
        desserts: ["Gulab Jamun", "Kheer", "Jalebi"]
      }
    },
    {
      category: "South Indian",
      description: "Traditional coastal and regional specialties",
      price: "₹380/plate",
      type: "Regional",
      items: {
        appetizers: ["Medu Vada", "Idli", "Uttapam", "Paniyaram"],
        mains: ["Sambar", "Rasam", "Curd Rice", "Lemon Rice"],
        breads: ["Dosa", "Appam", "Puttu", "Idiyappam"],
        rice: ["Coconut Rice", "Tamarind Rice", "Bisi Bele Bath"],
        desserts: ["Payasam", "Mysore Pak", "Holige"]
      }
    },
    {
      category: "Gujarati Thali",
      description: "Complete vegetarian feast with authentic flavors",
      price: "₹320/plate",
      type: "Veg",
      items: {
        appetizers: ["Dhokla", "Khandvi", "Fafda", "Gathiya"],
        mains: ["Gujarati Dal", "Undhiyu", "Ringan Bharta", "Karela Nu Shaak"],
        breads: ["Thepla", "Bhakri", "Puri", "Rotli"],
        rice: ["Khichdi", "Vagharelo Bhaat", "Saffron Rice"],
        desserts: ["Shrikhand", "Mohanthal", "Ghevar"]
      }
    },
    {
      category: "Punjabi Feast",
      description: "Hearty and flavorful Punjabi cuisine",
      price: "₹480/plate",
      type: "Non-Veg",
      items: {
        appetizers: ["Tandoori Chicken", "Seekh Kebab", "Fish Tikka", "Mutton Kebab"],
        mains: ["Chicken Curry", "Mutton Rogan Josh", "Fish Curry", "Egg Curry"],
        breads: ["Tandoori Roti", "Butter Naan", "Garlic Naan", "Laccha Paratha"],
        rice: ["Chicken Biryani", "Mutton Pulao", "Jeera Rice"],
        desserts: ["Kulfi", "Rabri", "Gajar Halwa"]
      }
    }
  ];

  const liveCounters = [
    {
      name: "Dosa Counter",
      description: "Fresh dosas made to order with variety of fillings",
      specialties: ["Masala Dosa", "Cheese Dosa", "Mysore Dosa", "Rava Dosa"],
      price: "₹100/person"
    },
    {
      name: "Chaat Counter",
      description: "Interactive street food experience",
      specialties: ["Pani Puri", "Bhel Puri", "Aloo Tikki Chaat", "Dahi Puri"],
      price: "₹80/person"
    },
    {
      name: "Kebab Grill",
      description: "Live grilling station with assorted kebabs",
      specialties: ["Chicken Tikka", "Seekh Kebab", "Paneer Tikka", "Fish Tikka"],
      price: "₹150/person"
    },
    {
      name: "Sweet Counter",
      description: "Traditional Indian sweets and desserts",
      specialties: ["Jalebi", "Rabri", "Kulfi", "Live Halwa"],
      price: "₹120/person"
    }
  ];

  const corporateMenus = [
    {
      day: "Monday",
      lunch: {
        main: "Rajma Rice Bowl",
        sides: "Mixed Vegetables, Roti, Fresh Salad",
        dessert: "Seasonal Fruit"
      },
      dinner: {
        main: "Chicken Curry with Jeera Rice",
        sides: "Dal Tadka, Pickle, Papad",
        dessert: "Kheer"
      }
    },
    {
      day: "Tuesday",
      lunch: {
        main: "Chole Bhature",
        sides: "Raita, Achar, Onion Salad",
        dessert: "Gulab Jamun"
      },
      dinner: {
        main: "Fish Curry with Steamed Rice",
        sides: "Aloo Sabzi, Papad, Salad",
        dessert: "Fruit Custard"
      }
    },
    {
      day: "Wednesday",
      lunch: {
        main: "Vegetable Biryani",
        sides: "Boiled Egg, Raita, Shorba",
        dessert: "Ice Cream"
      },
      dinner: {
        main: "Paneer Butter Masala with Naan",
        sides: "Dal Makhani, Salad, Pickle",
        dessert: "Jalebi"
      }
    },
    {
      day: "Thursday",
      lunch: {
        main: "South Indian Combo",
        sides: "Sambar, Coconut Chutney, Vada",
        dessert: "Payasam"
      },
      dinner: {
        main: "Mutton Curry with Roti",
        sides: "Jeera Rice, Dal, Salad",
        dessert: "Kulfi"
      }
    },
    {
      day: "Friday",
      lunch: {
        main: "Punjabi Thali",
        sides: "Chole, Aloo Gobi, Paratha, Lassi",
        dessert: "Gajar Halwa"
      },
      dinner: {
        main: "Chicken Biryani",
        sides: "Raita, Pickle, Boiled Egg, Shorba",
        dessert: "Phirni"
      }
    }
  ];

  const healthyOptions = [
    {
      category: "Diabetic Friendly",
      features: ["Low glycemic index", "No added sugar", "High fiber content"],
      sample: "Quinoa Upma, Brown Rice, Steamed Vegetables, Sugar-free Kheer"
    },
    {
      category: "Heart Healthy",
      features: ["Low sodium", "Minimal oil", "Rich in omega-3"],
      sample: "Grilled Fish, Oats Khichdi, Fresh Salads, Herbal Tea"
    },
    {
      category: "High Protein",
      features: ["Lean meats", "Legumes", "Protein-rich vegetables"],
      sample: "Chicken Breast, Dal Combo, Paneer Dishes, Protein Smoothies"
    },
    {
      category: "Vegan Options",
      features: ["Plant-based", "No dairy", "Rich in nutrients"],
      sample: "Tofu Curry, Coconut Rice, Vegan Desserts, Fresh Juices"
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
              Our <span className="text-saffron">Menus</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover our extensive collection of authentic Indian cuisine, from traditional regional 
              specialties to healthy corporate meal options, all crafted with premium ingredients.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button variant="hero">
                <Download className="w-4 h-4 mr-2" />
                Download Full Menu PDF
              </Button>
              <Button variant="outline-warm">
                Request Custom Menu
              </Button>
            </div>
          </div>
        </section>

        {/* Menu Tabs */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <Tabs defaultValue="event-menus" className="w-full">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
                <TabsTrigger value="event-menus" className="text-base">Event Menus</TabsTrigger>
                <TabsTrigger value="corporate-meals" className="text-base">Corporate Meals</TabsTrigger>
                <TabsTrigger value="live-counters" className="text-base">Live Counters</TabsTrigger>
              </TabsList>
              
              {/* Event Menus */}
              <TabsContent value="event-menus">
                <div className="mb-8 flex flex-wrap justify-center gap-4">
                  <Badge variant="outline" className="border-saffron text-saffron px-4 py-2">
                    <Leaf className="w-4 h-4 mr-2" />Regional Cuisines
                  </Badge>
                  <Badge variant="outline" className="border-deep-red text-deep-red px-4 py-2">
                    <Beef className="w-4 h-4 mr-2" />Veg & Non-Veg Options
                  </Badge>
                  <Badge variant="outline" className="border-gold text-spice-brown px-4 py-2">
                    <Star className="w-4 h-4 mr-2" />Premium Quality
                  </Badge>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {eventMenus.map((menu, index) => (
                    <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <CardTitle className="text-xl text-foreground">{menu.category}</CardTitle>
                          <div className="flex gap-2">
                            <Badge variant="outline" className="border-saffron text-saffron">{menu.price}</Badge>
                            <Badge variant={menu.type === 'Veg' ? 'secondary' : 'outline'}>
                              {menu.type}
                            </Badge>
                          </div>
                        </div>
                        <CardDescription className="text-base">{menu.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {Object.entries(menu.items).map(([category, items]) => (
                            <div key={category}>
                              <h4 className="font-semibold text-foreground capitalize mb-2">{category}</h4>
                              <div className="flex flex-wrap gap-2">
                                {items.map((item, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {item}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 flex gap-2">
                          <Button variant="hero" className="flex-1">
                            Select Menu
                          </Button>
                          <Button variant="outline-warm" className="flex-1">
                            <Download className="w-4 h-4 mr-2" />
                            PDF
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              {/* Corporate Meals */}
              <TabsContent value="corporate-meals">
                <div className="grid lg:grid-cols-2 gap-8 mb-12">
                  {/* Sample Weekly Menu */}
                  <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-2xl text-foreground">Sample Weekly Menu</CardTitle>
                      <CardDescription className="text-base">
                        Fresh, nutritious meals delivered daily to your office
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {corporateMenus.map((menu, index) => (
                          <div key={index} className="border-l-4 border-saffron pl-4">
                            <h4 className="font-bold text-saffron text-lg mb-2">{menu.day}</h4>
                            <div className="grid md:grid-cols-2 gap-4">
                              <div>
                                <h5 className="font-medium text-foreground mb-1 flex items-center gap-2">
                                  <Clock className="w-4 h-4" />Lunch
                                </h5>
                                <p className="text-sm text-muted-foreground mb-1">{menu.lunch.main}</p>
                                <p className="text-xs text-muted-foreground">{menu.lunch.sides}</p>
                                <p className="text-xs text-saffron">{menu.lunch.dessert}</p>
                              </div>
                              <div>
                                <h5 className="font-medium text-foreground mb-1 flex items-center gap-2">
                                  <Clock className="w-4 h-4" />Dinner
                                </h5>
                                <p className="text-sm text-muted-foreground mb-1">{menu.dinner.main}</p>
                                <p className="text-xs text-muted-foreground">{menu.dinner.sides}</p>
                                <p className="text-xs text-saffron">{menu.dinner.dessert}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Healthy Options */}
                  <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                    <CardHeader>
                      <CardTitle className="text-2xl text-foreground">Healthy Options</CardTitle>
                      <CardDescription className="text-base">
                        Specialized menus for dietary requirements and wellness goals
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {healthyOptions.map((option, index) => (
                          <div key={index} className="p-4 rounded-lg bg-muted/50">
                            <h4 className="font-bold text-foreground mb-2">{option.category}</h4>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {option.features.map((feature, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs border-deep-red text-deep-red">
                                  {feature}
                                </Badge>
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground">{option.sample}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="text-center">
                  <Button variant="hero" size="lg">
                    View Full Monthly Menu
                  </Button>
                </div>
              </TabsContent>

              {/* Live Counters */}
              <TabsContent value="live-counters">
                <div className="grid md:grid-cols-2 gap-8">
                  {liveCounters.map((counter, index) => (
                    <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                      <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                          <CardTitle className="text-xl text-foreground">{counter.name}</CardTitle>
                          <Badge variant="outline" className="border-saffron text-saffron">{counter.price}</Badge>
                        </div>
                        <CardDescription className="text-base">{counter.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <h4 className="font-semibold text-foreground mb-3">Specialties:</h4>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {counter.specialties.map((item, idx) => (
                            <Badge key={idx} variant="secondary" className="text-sm">
                              {item}
                            </Badge>
                          ))}
                        </div>
                        <Button variant="outline-warm" className="w-full">
                          Add to Event
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Download Section */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Get Complete Menu <span className="text-saffron">Catalog</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Download our comprehensive menu collection with detailed pricing, 
              nutritional information, and customization options.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                <Download className="w-5 h-5 mr-2" />
                Event Menus PDF
              </Button>
              <Button variant="outline-warm" size="lg">
                <Download className="w-5 h-5 mr-2" />
                Corporate Menus PDF
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Menus;