import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-indian-food.jpg";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Delicious Indian food spread for catering"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Delicious
            <span className="block bg-gradient-to-r from-gold to-saffron bg-clip-text text-transparent">
              Catering & Corporate Meals
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-3xl mx-auto leading-relaxed">
            From grand weddings to daily office meals - we bring the rich flavors of India 
            to every occasion with fresh, hygienic, and customizable menu options.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              Book Event Catering
            </Button>
            <Button variant="outline-warm" size="lg" className="text-lg px-8 py-6 bg-white/10 backdrop-blur-sm">
              Get Corporate Meal Quote
            </Button>
          </div>
          
          {/* Quick Links */}
          <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">Weddings</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">Corporate Events</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">Daily Office Meals</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">Private Parties</span>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};