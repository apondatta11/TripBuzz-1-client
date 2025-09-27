// const WhyChooseUs = () => (
//     <section className="py-16 px-4 bg-primary text-neutral-content">
//         <div className="max-w-7xl mx-auto">
//             <h2 className="text-3xl font-bold text-center mb-12">Why Choose TripBuzz?</h2>
//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                 {[
//                     {
//                         icon: '🏆',
//                         title: 'Expert Guides',
//                         desc: 'Our certified guides have 5+ years of experience'
//                     },
//                     {
//                         icon: '💰',
//                         title: 'Best Price Guarantee',
//                         desc: 'We offer the best prices for premium experiences'
//                     },
//                     {
//                         icon: '🛡️',
//                         title: 'Safe Travel',
//                         desc: 'Your safety is our top priority'
//                     }
//                 ].map((item, index) => (
//                     <div key={index} className="text-center p-6 bg-primary/80 rounded-lg">
//                         <div className="text-4xl mb-4">{item.icon}</div>
//                         <h3 className="text-xl font-bold mb-2">{item.title}</h3>
//                         <p>{item.desc}</p>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     </section>
// );
// export default WhyChooseUs;

import { Shield, Star, Users, Globe } from "lucide-react";

const WhyChooseUs = () => {
    const features = [
        {
            icon: <Shield className="h-8 w-8" />,
            title: "Trust & Safety",
            description: "Verified guides and secure payment system for your peace of mind"
        },
        {
            icon: <Star className="h-8 w-8" />,
            title: "Best Price Guarantee",
            description: "Get the best deals with our price match guarantee"
        },
        {
            icon: <Users className="h-8 w-8" />,
            title: "Expert Local Guides",
            description: "Experience destinations through the eyes of local experts"
        },
        {
            icon: <Globe className="h-8 w-8" />,
            title: "24/7 Support",
            description: "Round-the-clock customer support during your journey"
        }
    ];

    return (
        <section className="py-16 px-4 bg-muted/30">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose TripBuzz?</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        We're committed to making your travel experiences unforgettable with exceptional service and curated adventures
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="text-center p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                            <p className="text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-8 border-t border-border">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">500+</div>
                        <div className="text-muted-foreground">Happy Travelers</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">50+</div>
                        <div className="text-muted-foreground">Destinations</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">98%</div>
                        <div className="text-muted-foreground">Satisfaction Rate</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                        <div className="text-muted-foreground">Customer Support</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
