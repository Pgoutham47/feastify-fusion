import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Building2, User, Lock, Calendar, CreditCard, MessageCircle, Settings, FileText, BarChart3 } from "lucide-react";

const CorporatePortal = () => {
  // Mock data for demonstration
  const subscriptionData = {
    company: "TechCorp Solutions",
    plan: "Business Plan",
    employees: 85,
    monthlyBudget: "₹1,87,000",
    nextBilling: "April 15, 2024",
    accountManager: "Priya Sharma"
  };

  const recentOrders = [
    {
      date: "March 18, 2024",
      type: "Lunch",
      quantity: 85,
      amount: "₹6,800",
      status: "Delivered"
    },
    {
      date: "March 17, 2024", 
      type: "Dinner",
      quantity: 45,
      amount: "₹5,400",
      status: "Delivered"
    },
    {
      date: "March 16, 2024",
      type: "Lunch",
      quantity: 82,
      amount: "₹6,560",
      status: "Delivered"
    }
  ];

  const upcomingOrders = [
    {
      date: "March 19, 2024",
      type: "Lunch",
      quantity: 88,
      menu: "North Indian Combo",
      time: "12:30 PM"
    },
    {
      date: "March 19, 2024",
      type: "Dinner", 
      quantity: 42,
      menu: "Gujarati Thali",
      time: "7:00 PM"
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-12 bg-gradient-to-b from-background to-muted">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                  Corporate <span className="text-saffron">Client Portal</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Manage your corporate meal subscriptions, track orders, and access billing information
                </p>
              </div>
              <div className="hidden md:block">
                <Badge variant="outline" className="border-saffron text-saffron px-4 py-2">
                  <Building2 className="w-4 h-4 mr-2" />
                  Corporate Account
                </Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Login/Portal Content */}
        <section className="py-12 bg-background">
          <div className="max-w-7xl mx-auto px-6">
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="dashboard">Dashboard Demo</TabsTrigger>
              </TabsList>

              {/* Login Tab */}
              <TabsContent value="login">
                <div className="max-w-md mx-auto">
                  <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                    <CardHeader className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                        <Building2 className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-2xl text-foreground">Corporate Login</CardTitle>
                      <CardDescription>
                        Access your company's meal management portal
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <Label htmlFor="company-id">Company ID / Email</Label>
                        <Input 
                          id="company-id" 
                          placeholder="your-company@example.com" 
                          type="email"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="password">Password</Label>
                        <Input 
                          id="password" 
                          type="password" 
                          placeholder="Enter your password"
                        />
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="rounded" />
                          <span className="text-muted-foreground">Remember me</span>
                        </label>
                        <a href="#" className="text-saffron hover:underline">
                          Forgot password?
                        </a>
                      </div>

                      <Button variant="hero" className="w-full" size="lg">
                        <Lock className="w-4 h-4 mr-2" />
                        Login to Portal
                      </Button>

                      <div className="text-center space-y-4 pt-4 border-t border-border/50">
                        <p className="text-sm text-muted-foreground">
                          Don't have a corporate account?
                        </p>
                        <Button variant="outline-warm" size="sm">
                          Request Account Setup
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              {/* Dashboard Demo Tab */}
              <TabsContent value="dashboard">
                <div className="space-y-8">
                  {/* Account Overview */}
                  <div className="grid lg:grid-cols-4 gap-6">
                    <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Building2 className="w-5 h-5 text-saffron" />
                          <h3 className="font-semibold text-foreground">Company</h3>
                        </div>
                        <p className="text-lg font-bold text-foreground">{subscriptionData.company}</p>
                        <p className="text-sm text-muted-foreground">{subscriptionData.plan}</p>
                      </CardContent>
                    </Card>

                    <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <User className="w-5 h-5 text-deep-red" />
                          <h3 className="font-semibold text-foreground">Employees</h3>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{subscriptionData.employees}</p>
                        <p className="text-sm text-muted-foreground">Active subscribers</p>
                      </CardContent>
                    </Card>

                    <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <CreditCard className="w-5 h-5 text-gold" />
                          <h3 className="font-semibold text-foreground">Monthly Budget</h3>
                        </div>
                        <p className="text-2xl font-bold text-foreground">{subscriptionData.monthlyBudget}</p>
                        <p className="text-sm text-muted-foreground">Current plan limit</p>
                      </CardContent>
                    </Card>

                    <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <Calendar className="w-5 h-5 text-saffron" />
                          <h3 className="font-semibold text-foreground">Next Billing</h3>
                        </div>
                        <p className="text-lg font-bold text-foreground">{subscriptionData.nextBilling}</p>
                        <p className="text-sm text-muted-foreground">Auto-renewal enabled</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Main Dashboard */}
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Orders Management */}
                    <div className="lg:col-span-2 space-y-6">
                      {/* Recent Orders */}
                      <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-3">
                            <BarChart3 className="w-5 h-5 text-saffron" />
                            Recent Orders
                          </CardTitle>
                          <CardDescription>Last 3 meal deliveries</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {recentOrders.map((order, index) => (
                              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                                <div>
                                  <p className="font-medium text-foreground">{order.type} - {order.date}</p>
                                  <p className="text-sm text-muted-foreground">{order.quantity} meals</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-foreground">{order.amount}</p>
                                  <Badge variant="secondary" className="text-xs">
                                    {order.status}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>

                      {/* Upcoming Orders */}
                      <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-3">
                            <Calendar className="w-5 h-5 text-deep-red" />
                            Upcoming Deliveries
                          </CardTitle>
                          <CardDescription>Scheduled for today</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-4">
                            {upcomingOrders.map((order, index) => (
                              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-saffron/5 border border-saffron/20">
                                <div>
                                  <p className="font-medium text-foreground">{order.type} - {order.time}</p>
                                  <p className="text-sm text-muted-foreground">{order.menu}</p>
                                </div>
                                <div className="text-right">
                                  <p className="font-bold text-foreground">{order.quantity} meals</p>
                                  <Badge variant="outline" className="border-saffron text-saffron text-xs">
                                    Scheduled
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Quick Actions & Account Info */}
                    <div className="space-y-6">
                      {/* Account Manager */}
                      <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-3">
                            <User className="w-5 h-5 text-saffron" />
                            Account Manager
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="text-center">
                            <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-saffron to-deep-red rounded-full flex items-center justify-center">
                              <User className="w-8 h-8 text-white" />
                            </div>
                            <p className="font-bold text-foreground">{subscriptionData.accountManager}</p>
                            <p className="text-sm text-muted-foreground mb-4">Your dedicated support</p>
                            <div className="flex gap-2">
                              <Button variant="outline-warm" size="sm" className="flex-1">
                                <MessageCircle className="w-3 h-3 mr-1" />
                                Chat
                              </Button>
                              <Button variant="hero" size="sm" className="flex-1">
                                Call
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Quick Actions */}
                      <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-3">
                            <Settings className="w-5 h-5 text-deep-red" />
                            Quick Actions
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <Button variant="outline-warm" className="w-full justify-start">
                            <Calendar className="w-4 h-4 mr-2" />
                            Modify Tomorrow's Order
                          </Button>
                          <Button variant="outline-warm" className="w-full justify-start">
                            <FileText className="w-4 h-4 mr-2" />
                            Download Invoice
                          </Button>
                          <Button variant="outline-warm" className="w-full justify-start">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            Submit Feedback
                          </Button>
                          <Button variant="outline-warm" className="w-full justify-start">
                            <Settings className="w-4 h-4 mr-2" />
                            Account Settings
                          </Button>
                        </CardContent>
                      </Card>

                      {/* Billing Summary */}
                      <Card className="border-0 shadow-elegant bg-card/80 backdrop-blur-sm">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-3">
                            <CreditCard className="w-5 h-5 text-gold" />
                            This Month
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Meals Delivered:</span>
                              <span className="font-medium text-foreground">1,247</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Amount Spent:</span>
                              <span className="font-medium text-foreground">₹1,42,580</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Budget Remaining:</span>
                              <span className="font-medium text-saffron">₹44,420</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Features for Non-Clients */}
        <section className="py-20 bg-gradient-to-b from-muted to-background">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">
                Corporate Portal <span className="text-saffron">Features</span>
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Streamline your corporate meal management with our comprehensive digital platform
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Calendar,
                  title: "Manage Subscriptions",
                  description: "Modify meal plans, adjust quantities, and schedule deliveries"
                },
                {
                  icon: BarChart3,
                  title: "Track Orders",
                  description: "Real-time order tracking and delivery confirmations"
                },
                {
                  icon: FileText,
                  title: "Billing & Invoices", 
                  description: "Download invoices, view payment history, and manage billing"
                },
                {
                  icon: MessageCircle,
                  title: "Feedback & Support",
                  description: "Direct communication with your account manager and support team"
                }
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="border-0 shadow-elegant bg-card/60 backdrop-blur-sm hover:shadow-warm transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-saffron/20 to-deep-red/20 rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-saffron" />
                      </div>
                      <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA for New Clients */}
        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ready to Streamline Your <span className="text-saffron">Corporate Meals</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join 50+ companies already using our corporate portal for efficient meal management. 
              Get personalized service, transparent billing, and complete control over your corporate dining program.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Request Corporate Account
              </Button>
              <Button variant="outline-warm" size="lg">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CorporatePortal;