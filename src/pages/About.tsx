import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChefHat, Heart, Award, Utensils, Users, Target, Lightbulb } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: ChefHat,
      title: "Authentic Recipes",
      description: "Traditional family recipes passed down through generations, preserving the authentic taste of India."
    },
    {
      icon: Heart,
      title: "Made with Love",
      description: "Every dish prepared with care, attention to detail, and genuine passion for culinary excellence."
    },
    {
      icon: Award,
      title: "Quality First",
      description: "Premium ingredients, highest hygiene standards, and rigorous quality control processes."
    },
    {
      icon: Utensils,
      title: "Custom Solutions",
      description: "Tailored menus and services designed to meet your specific preferences and dietary requirements."
    }
  ];

  const team = [
    {
      name: "Chef Rajesh Kumar",
      role: "Head Chef & Founder",
      experience: "15+ years",
      specialty: "International & Fusion Cuisine",
      description: "Master of traditional and modern cooking techniques with experience in 5-star hotels."
    },
    {
      name: "Dr. Priya Sharma",
      role: "Nutritionist",
      experience: "8+ years",
      specialty: "Healthy Cafe Meals",
      description: "Certified nutritionist specializing in balanced diet plans for corporate wellness."
    },
    {
      name: "Amit Patel",
      role: "Event Expert",
      experience: "12+ years",
      specialty: "Large Scale Events",
      description: "Event management specialist with expertise in handling 5000+ guest celebrations."
    },
    {
      name: "Chef Meera Nair",
      role: "Regional Specialist",
      experience: "10+ years",
      specialty: "Regional International",
      description: "Expert in authentic Kerala, Tamil, and Andhra cuisines with traditional cooking methods."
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
              About <span className="text-saffron">Us</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Bringing India's rich culinary heritage to every table with authentic flavors, 
              modern convenience, and uncompromising quality.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="outline" className="mb-4 border-saffron text-saffron">
                  Our Story
                </Badge>
                <h2 className="text-4xl font-bold mb-6 text-foreground">
                  From Family Kitchen to <span className="text-deep-red">Your Table</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Founded in 2015 by Chef Rajesh Kumar, Cafe Bellicious began as a small family 
                  business with a simple mission: to share the authentic flavors of India with 
                  communities and businesses across Mumbai. What started in our family kitchen 
                  has grown into a trusted catering service serving over 500 events annually.
                </p>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Our journey from serving 50-guest family functions to managing 5000-person 
                  corporate events has been guided by our commitment to quality, authenticity, 
                  and customer satisfaction. Today, we're proud to be the preferred catering 
                  partner for leading corporations and families celebrating life's special moments.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Badge variant="secondary" className="px-4 py-2">Founded 2015</Badge>
                  <Badge variant="secondary" className="px-4 py-2">500+ Events Annually</Badge>
                  <Badge variant="secondary" className="px-4 py-2">50+ Corporate Clients</Badge>
                  <Badge variant="secondary" className="px-4 py-2">Mumbai's Trusted Choice</Badge>
                </div>
              </div>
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

        {/* Mission & Values */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Mission & <span className="text-saffron">Values</span>
              </h2>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Mission */}
              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm lg:col-span-2">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-saffron/20 rounded-full flex items-center justify-center">
                      <Target className="w-6 h-6 text-saffron" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Our Mission</h3>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To preserve and share India's rich culinary heritage through authentic, 
                    high-quality food experiences that bring people together. We strive to make 
                    every meal memorable, whether it's a once-in-a-lifetime celebration or daily 
                    corporate nourishment, by combining traditional recipes with modern service 
                    excellence and unwavering commitment to hygiene and customer satisfaction.
                  </p>
                </CardContent>
              </Card>

              {/* Values */}
              <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center">
                      <Lightbulb className="w-6 h-6 text-spice-brown" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Core Values</h3>
                  </div>
                  <ul className="space-y-4 text-muted-foreground">
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-saffron rounded-full mt-2"></div>
                      <span><strong>Authenticity:</strong> Preserving traditional recipes and cooking methods</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-deep-red rounded-full mt-2"></div>
                      <span><strong>Quality:</strong> Using only premium ingredients and maintaining highest standards</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-gold rounded-full mt-2"></div>
                      <span><strong>Innovation:</strong> Adapting to modern dietary needs while staying true to flavors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-saffron rounded-full mt-2"></div>
                      <span><strong>Service:</strong> Exceeding expectations with reliable, professional service</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Meet Our <span className="text-saffron">Expert Team</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our passionate team of chefs, nutritionists, and event experts work together 
                to create exceptional culinary experiences for every occasion.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm hover:shadow-warm transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                      <Users className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="font-bold text-foreground mb-1">{member.name}</h3>
                    <p className="text-saffron font-medium mb-2">{member.role}</p>
                    <Badge variant="outline" className="mb-3 border-deep-red text-deep-red">
                      {member.experience}
                    </Badge>
                    <p className="text-sm font-medium text-foreground mb-2">{member.specialty}</p>
                    <p className="text-xs text-muted-foreground">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;