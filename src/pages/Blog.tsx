import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, ChefHat, Building2, MapPin } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Essential Tips for Planning Your Wedding Catering",
      excerpt: "Make your special day perfect with these expert catering tips that ensure delicious food and happy guests.",
      category: "Event Catering Tips",
      author: "Priya Sharma",
      date: "March 15, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=400&h=250&fit=crop",
      tags: ["Wedding", "Planning", "Tips"]
    },
    {
      id: 2,
      title: "Corporate Wellness: How Healthy Office Meals Boost Productivity",
      excerpt: "Discover the connection between nutritious workplace dining and employee performance, with practical implementation strategies.",
      category: "Corporate Wellness & Food",
      author: "Dr. Rajesh Kumar",
      date: "March 12, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=250&fit=crop",
      tags: ["Corporate", "Health", "Productivity"]
    },
    {
      id: 3,
      title: "The Rich Heritage of Bengali Cuisine: From Durga Puja to Daily Meals",
      excerpt: "Explore the diverse flavors of Bengal, from festive specialties to everyday comfort foods that define this rich culinary tradition.",
      category: "Regional Cuisine Stories",
      author: "Chef Meera Nair",
      date: "March 10, 2024",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=250&fit=crop",
      tags: ["Bengali", "Regional", "Festival"]
    },
    {
      id: 4,
      title: "Scaling Event Catering: Managing 1000+ Guest Celebrations",
      excerpt: "Behind-the-scenes look at the logistics, planning, and execution required for large-scale event catering success.",
      category: "Event Catering Tips",
      author: "Amit Patel",
      date: "March 8, 2024",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=400&h=250&fit=crop",
      tags: ["Large Events", "Planning", "Logistics"]
    },
    {
      id: 5,
      title: "Building a Sustainable Corporate Meal Program",
      excerpt: "Learn how to implement eco-friendly practices in corporate dining while maintaining quality and employee satisfaction.",
      category: "Corporate Wellness & Food",
      author: "Sustainability Team",
      date: "March 5, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1567521464027-f127ff144326?w=400&h=250&fit=crop",
      tags: ["Sustainability", "Corporate", "Environment"]
    },
    {
      id: 6,
      title: "Gujarati Thali: The Art of Balanced Vegetarian Dining",
      excerpt: "Discover the philosophy behind Gujarat's traditional thali system and how it creates perfectly balanced, satisfying meals.",
      category: "Regional Cuisine Stories",
      author: "Chef Rajesh Kumar",
      date: "March 3, 2024",
      readTime: "9 min read",
      image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400&h=250&fit=crop",
      tags: ["Gujarati", "Vegetarian", "Traditional"]
    },
    {
      id: 7,
      title: "Festival Catering: Celebrating Diwali with Traditional Flavors",
      excerpt: "How to plan authentic festival celebrations that honor traditions while accommodating modern dietary preferences.",
      category: "Event Catering Tips",
      author: "Festival Events Team",
      date: "February 28, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400&h=250&fit=crop",
      tags: ["Diwali", "Festival", "Traditional"]
    },
    {
      id: 8,
      title: "The Future of Corporate Dining: Trends and Innovations",
      excerpt: "Explore emerging trends in workplace dining, from personalized nutrition to technology-enabled meal services.",
      category: "Corporate Wellness & Food",
      author: "Innovation Team",
      date: "February 25, 2024",
      readTime: "11 min read",
      image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=400&h=250&fit=crop",
      tags: ["Innovation", "Future", "Technology"]
    },
    {
      id: 9,
      title: "South Indian Breakfast: Beyond Idli and Dosa",
      excerpt: "Discover the incredible diversity of South Indian morning meals, from regional specialties to healthy alternatives.",
      category: "Regional Cuisine Stories",
      author: "Chef Meera Nair",
      date: "February 22, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=400&h=250&fit=crop",
      tags: ["South Indian", "Breakfast", "Healthy"]
    }
  ];

  const categories = [
    { name: "Event Catering Tips", count: 3, icon: ChefHat },
    { name: "Corporate Wellness & Food", count: 3, icon: Building2 },
    { name: "Regional Cuisine Stories", count: 3, icon: MapPin }
  ];

  const featuredPost = blogPosts[0];
  const regularPosts = blogPosts.slice(1);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Food <span className="text-saffron">Stories</span> & Tips
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Discover the rich heritage of Indian cuisine, expert catering tips, and insights 
              into corporate wellness through our curated collection of food stories.
            </p>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {categories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card key={index} className="border-0 shadow-elegant bg-card/60 backdrop-blur-sm hover:shadow-warm transition-all duration-300 cursor-pointer">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="font-bold text-foreground mb-2">{category.name}</h3>
                      <Badge variant="outline" className="border-saffron text-saffron">
                        {category.count} Articles
                      </Badge>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12 bg-gradient-to-b from-muted to-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-8">
              <Badge variant="outline" className="border-saffron text-saffron mb-4">
                Featured Article
              </Badge>
              <h2 className="text-3xl font-bold text-foreground">Latest Insights</h2>
            </div>

            <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm overflow-hidden">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="aspect-video lg:aspect-auto relative overflow-hidden">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="outline" className="bg-white/90 backdrop-blur-sm">
                      {featuredPost.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold text-foreground mb-4">{featuredPost.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                  
                  <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredPost.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <Button variant="hero">
                    Read Full Article
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                More <span className="text-saffron">Articles</span>
              </h2>
              <p className="text-muted-foreground">
                Explore our collection of expert insights, tips, and stories from the world of Indian cuisine
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <Card key={post.id} className="border-0 shadow-elegant hover:shadow-warm transition-all duration-300 bg-card/80 backdrop-blur-sm overflow-hidden cursor-pointer">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="outline" className="bg-white/90 backdrop-blur-sm text-xs">
                        {post.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-bold text-foreground mb-3 leading-tight hover:text-saffron transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Button variant="outline-warm" size="sm" className="w-full">
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="bg-gradient-to-r from-saffron/10 to-deep-red/10 rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Stay Updated with Our <span className="text-saffron">Food Stories</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Get the latest articles, catering tips, and culinary insights delivered straight to your inbox
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-saffron"
                />
                <Button variant="hero">
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                No spam, unsubscribe anytime. We value your privacy.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;