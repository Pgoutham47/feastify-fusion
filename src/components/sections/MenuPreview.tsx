import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const MenuPreview = () => {
  const eventMenus = [
    {
      name: "North Indian Feast",
      description: "Rich and aromatic dishes from the northern regions",
      dishes: ["Butter Chicken", "Dal Makhani", "Naan & Roti", "Biryani", "Gulab Jamun"],
      price: "₹450/plate"
    },
    {
      name: "South Indian Delights",
      description: "Traditional coastal and regional specialties",
      dishes: ["Sambar & Rasam", "Coconut Rice", "Dosa Varieties", "Filter Coffee", "Payasam"],
      price: "₹380/plate"
    },
    {
      name: "Gujarati Thali",
      description: "Complete vegetarian feast with authentic flavors",
      dishes: ["Dhokla", "Undhiyu", "Gujarati Dal", "Thepla", "Shrikhand"],
      price: "₹320/plate"
    }
  ];

  const corporateMenus = [
    {
      day: "Monday",
      lunch: "Rajma Rice, Mixed Vegetables, Roti, Salad",
      dinner: "Chicken Curry, Jeera Rice, Dal, Pickle"
    },
    {
      day: "Tuesday", 
      lunch: "Chole Bhature, Raita, Achar, Sweet",
      dinner: "Fish Curry, Steamed Rice, Sabzi, Papad"
    },
    {
      day: "Wednesday",
      lunch: "Veg Biryani, Boiled Egg, Raita, Shorba",
      dinner: "Paneer Butter Masala, Naan, Dal, Salad"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our <span className="text-saffron">Menu</span> Collection
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our carefully curated menus featuring authentic regional cuisines, 
            healthy options, and customizable combinations for every palate.
          </p>
        </div>

        <Tabs defaultValue="events" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
            <TabsTrigger value="events" className="text-base">Event Menus</TabsTrigger>
            <TabsTrigger value="corporate" className="text-base">Corporate Meals</TabsTrigger>
          </TabsList>
          
          <TabsContent value="events">
            <div className="grid md:grid-cols-3 gap-8">
              {eventMenus.map((menu, index) => (
                <Card key={index} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl text-foreground">{menu.name}</CardTitle>
                      <Badge variant="outline" className="ml-2 border-saffron text-saffron">{menu.price}</Badge>
                    </div>
                    <CardDescription className="text-base">{menu.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 mb-6">
                      {menu.dishes.map((dish, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="w-2 h-2 bg-saffron rounded-full"></div>
                          <span className="text-muted-foreground">{dish}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="outline-warm" className="w-full">
                      Customize Menu
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="corporate">
            <div className="max-w-4xl mx-auto">
              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-foreground">Sample Weekly Menu</CardTitle>
                  <CardDescription className="text-base">
                    Fresh, nutritious meals delivered daily to your office
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {corporateMenus.map((menu, index) => (
                      <div key={index} className="grid md:grid-cols-3 gap-4 p-4 rounded-lg bg-muted/50">
                        <div className="font-semibold text-saffron text-lg">{menu.day}</div>
                        <div>
                          <h4 className="font-medium text-foreground mb-1">Lunch</h4>
                          <p className="text-sm text-muted-foreground">{menu.lunch}</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-foreground mb-1">Dinner</h4>
                          <p className="text-sm text-muted-foreground">{menu.dinner}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 text-center">
                    <Button variant="hero" size="lg">
                      View Full Monthly Menu
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};