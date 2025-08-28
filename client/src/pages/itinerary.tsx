import { useState } from "react";
import { useParams } from "wouter";
import { Star, Check, FileText, Phone } from "lucide-react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import QuoteModal from "@/components/ui/quote-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getPackageById } from "@/lib/packages";
import NotFound from "@/pages/not-found";

export default function Itinerary() {
  const { packageId } = useParams();
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  
  if (!packageId) {
    return <NotFound />;
  }

  const packageData = getPackageById(packageId);
  
  if (!packageData) {
    return <NotFound />;
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-amber-500 fill-current" : "text-gray-300"
        }`}
      />
    ));
  };

  const generateWhatsAppLink = () => {
    const message = `Hi! I want to book ${packageData.title} package. Please share more details and pricing.`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative">
          <div className="h-64 md:h-96 overflow-hidden">
            <img 
              src={packageData.image} 
              alt={packageData.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          </div>
          <div className="absolute bottom-4 left-4 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{packageData.title}</h1>
            <div className="flex items-center space-x-4 flex-wrap">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {packageData.duration}
              </Badge>
              <div className="flex items-center space-x-1">
                {renderStars(packageData.rating)}
                <span className="text-sm ml-1">({packageData.reviews} reviews)</span>
              </div>
              <span className="text-2xl font-bold">{packageData.price}/person</span>
            </div>
          </div>
        </section>

        {/* Package Content */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Package Highlights */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">Package Highlights</h2>
                  <ul className="space-y-3">
                    {packageData.highlights.map((highlight) => (
                      <li key={highlight.id} className="flex items-start space-x-3">
                        <Check className="text-primary mt-1 flex-shrink-0 w-5 h-5" />
                        <span className="text-muted-foreground">{highlight.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Day-wise Itinerary */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">Day-wise Itinerary</h2>
                  <div className="space-y-6">
                    {packageData.itinerary.map((day, index) => (
                      <Card key={index} className="overflow-hidden" data-testid={`itinerary-day-${index + 1}`}>
                        <CardContent className="p-0">
                          <div className="flex flex-col md:flex-row">
                            <div className="md:flex-grow p-6">
                              <div className="flex items-start space-x-4">
                                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                                  {index + 1}
                                </div>
                                <div className="flex-grow">
                                  <h3 className="font-bold text-foreground mb-1">
                                    {day.day}: {day.title}
                                  </h3>
                                  <p className="text-muted-foreground">{day.description}</p>
                                </div>
                              </div>
                            </div>
                            <img 
                              src={day.image} 
                              alt={day.title}
                              className="w-full md:w-48 h-32 md:h-auto object-cover"
                            />
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* What's Included */}
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-6">What's Included</h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-semibold text-foreground mb-3 text-green-600">✓ Included</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Accommodation (3-4 star hotels)</li>
                        <li>• All transfers and sightseeing by private vehicle</li>
                        <li>• Professional tour guide</li>
                        <li>• All entrance fees and permits</li>
                        <li>• Breakfast and dinner</li>
                        <li>• Travel insurance</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-3 text-red-600">✗ Not Included</h3>
                      <ul className="space-y-2 text-muted-foreground">
                        <li>• Flight tickets to/from departure city</li>
                        <li>• Lunch and beverages</li>
                        <li>• Personal expenses and tips</li>
                        <li>• Camera fees (if any)</li>
                        <li>• Additional activities not mentioned</li>
                        <li>• GST (5% extra)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Booking Card */}
                <Card className="sticky top-24">
                  <CardContent className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-3xl font-bold text-primary mb-2">
                        {packageData.price}
                        <span className="text-lg font-normal text-muted-foreground">/person</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Starting price for {packageData.duration}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <Button 
                        onClick={() => setIsQuoteModalOpen(true)}
                        className="w-full quote-btn text-white hover:opacity-90"
                        data-testid="get-quote-itinerary-btn"
                      >
                        <FileText className="w-4 h-4 mr-2" />
                        Get Custom Quote
                      </Button>
                      
                      <Button 
                        asChild
                        className="w-full whatsapp-btn text-white hover:opacity-90"
                      >
                        <a 
                          href={generateWhatsAppLink()}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="whatsapp-itinerary-btn"
                        >
                          <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488z"/>
                          </svg>
                          WhatsApp Booking
                        </a>
                      </Button>
                      
                      <Button 
                        variant="outline"
                        className="w-full"
                        data-testid="call-now-itinerary-btn"
                      >
                        <Phone className="w-4 h-4 mr-2" />
                        Call: +91 98765 43210
                      </Button>
                    </div>
                    
                    <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">Need Help?</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Our travel experts are available 24/7 to help you plan your perfect Northeast adventure.
                      </p>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>📞 +91 98765 43210</div>
                        <div>📧 info@breeziahtours.com</div>
                        <div>🕒 Mon-Sun: 9 AM - 9 PM</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Trust Indicators */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Why Book With Us</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-center space-x-2">
                        <Check className="text-green-600 w-4 h-4" />
                        <span>Best Price Guarantee</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="text-green-600 w-4 h-4" />
                        <span>24/7 Customer Support</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="text-green-600 w-4 h-4" />
                        <span>Local Expert Guides</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="text-green-600 w-4 h-4" />
                        <span>Flexible Cancellation</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Check className="text-green-600 w-4 h-4" />
                        <span>Travel Insurance Included</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Similar Packages */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">You Might Also Like</h2>
              <p className="text-muted-foreground">Explore more amazing Northeast India destinations</p>
            </div>
            
            <div className="text-center">
              <Button 
                asChild
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90"
              >
                <a href="/packages" data-testid="view-all-packages-itinerary-btn">
                  View All Packages
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <QuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)}
        preselectedPackage={packageData.title}
      />
    </>
  );
}
