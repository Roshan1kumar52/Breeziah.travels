import { useState } from "react";
import { Link } from "wouter";
import { ChevronDown, MapPin, Shield, Users, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import PackageCard from "@/components/ui/package-card";
import QuoteModal from "@/components/ui/quote-modal";
import { getFeaturedPackages } from "@/lib/packages";

export default function Home() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const featuredPackages = getFeaturedPackages();

  const scrollToPackages = () => {
    document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
  };

  const features = [
    {
      icon: MapPin,
      title: "Local Expertise",
      description: "Deep knowledge of Northeast India's hidden gems and local culture",
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Comprehensive travel insurance and 24/7 support throughout your journey",
    },
    {
      icon: Users,
      title: "Small Groups",
      description: "Intimate group experiences for personalized attention and authentic connections",
    },
    {
      icon: Leaf,
      title: "Sustainable Travel",
      description: "Responsible tourism supporting local communities and preserving nature",
    },
  ];

  return (
    <>
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')"
            }}
          ></div>
          <div className="absolute inset-0 hero-gradient"></div>
          
          <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Discover the Hidden Beauty of{" "}
              <span className="text-yellow-300">Northeast India</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-gray-100 max-w-2xl mx-auto">
              Experience pristine landscapes, rich culture, and unforgettable adventures with Breeziah Travel & Tours. Your gateway to the Seven Sisters.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={scrollToPackages}
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100"
                size="lg"
                data-testid="explore-packages-btn"
              >
                Explore Packages
              </Button>
              <Button 
                onClick={() => setIsQuoteModalOpen(true)}
                variant="outline"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary"
                size="lg"
                data-testid="plan-journey-btn"
              >
                Plan Your Journey
              </Button>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="text-white text-2xl opacity-70" />
          </div>
        </section>

        {/* Featured Packages */}
        <section id="packages" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Northeast Packages</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Curated experiences showcasing the best of Northeast India's natural beauty and cultural heritage
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredPackages.map((pkg) => (
                <PackageCard key={pkg.id} package={pkg} />
              ))}
            </div>
            
            <div className="text-center">
              <Button 
                onClick={() => setIsQuoteModalOpen(true)}
                className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold text-lg hover:opacity-90"
                data-testid="customize-journey-btn"
              >
                Customize Your Northeast Journey
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose Breeziah?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Your trusted partner for authentic Northeast India experiences
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="text-primary text-2xl" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Explore Northeast India?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Let us create your perfect Northeast adventure. From the misty hills of Meghalaya to the wildlife of Kaziranga, we'll make your journey unforgettable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setIsQuoteModalOpen(true)}
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100"
                data-testid="get-custom-quote-btn"
              >
                Get Custom Quote
              </Button>
              <Button 
                asChild
                variant="outline"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary"
              >
                <Link href="/packages" data-testid="view-all-packages-btn">
                  View All Packages
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />
    </>
  );
}
