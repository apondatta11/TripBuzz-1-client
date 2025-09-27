import { Link } from "react-router";
import { 
    Globe, 
    Shield, 
    Heart, 
    Users, 
    Star, 
    MapPin, 
    Clock, 
    Phone,
    Mail,
    Map,
    Award,
    Calendar
} from "lucide-react";

const AboutUs = () => {
    const teamMembers = [
        {
            name: "Sarah Johnson",
            role: "Founder & CEO",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTza1mG69LTfByDZwUHarw1ebNUqAr4TSvYkA&s",
            bio: "Passionate traveler with 15+ years of experience in tourism industry"
        },
        {
            name: "Michael Chen",
            role: "Head of Operations",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
            bio: "Expert in logistics and customer experience management"
        },
        {
            name: "Aisha Rahman",
            role: "Tour Curator",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
            bio: "Local culture enthusiast with deep knowledge of Bangladeshi heritage"
        },
        {
            name: "David Park",
            role: "Customer Success",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
            bio: "Dedicated to ensuring every traveler has an unforgettable experience"
        }
    ];

    const values = [
        {
            icon: <Shield className="h-8 w-8" />,
            title: "Trust & Safety",
            description: "Your safety is our top priority with verified guides and secure experiences"
        },
        {
            icon: <Heart className="h-8 w-8" />,
            title: "Passion for Travel",
            description: "We genuinely love exploring and sharing beautiful destinations"
        },
        {
            icon: <Globe className="h-8 w-8" />,
            title: "Sustainable Tourism",
            description: "Committed to responsible travel that benefits local communities"
        },
        {
            icon: <Users className="h-8 w-8" />,
            title: "Personalized Service",
            description: "Tailored experiences that match your unique travel style"
        }
    ];

    const milestones = [
        { year: "2013", event: "TripBuzz Founded", description: "Started with a vision to make travel accessible" },
        { year: "2015", event: "1000+ Travelers", description: "Served our first thousand happy customers" },
        { year: "2018", event: "Award Winning", description: "Received Best Travel Agency award" },
        { year: "2023", event: "50+ Destinations", description: "Expanded to cover major tourist spots" },
        { year: "2024", event: "Digital Platform", description: "Launched our modern booking platform" }
    ];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="max-w-7xl mx-auto text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                        About TripBuzz
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                        We're passionate about creating unforgettable travel experiences that connect 
                        people with the beauty and culture of Bangladesh and beyond.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/allpackages" className="btn btn-primary btn-lg">
                            Explore Packages
                        </Link>
                        {/* <Link to="/contact" className="btn btn-outline btn-lg">
                            Contact Us
                        </Link> */}
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
                            <div className="space-y-4 text-muted-foreground">
                                <p>
                                    Founded in 2013, TripBuzz began as a small team of travel enthusiasts 
                                    with a big dream: to make extraordinary travel experiences accessible to everyone. 
                                    What started as a passion project has grown into one of Bangladesh's 
                                    most trusted travel platforms.
                                </p>
                                <p>
                                    We believe that travel has the power to transform lives, broaden perspectives, 
                                    and create lasting memories. That's why we carefully curate each package, 
                                    working with local experts to ensure authentic and meaningful experiences.
                                </p>
                                <p>
                                    Today, we're proud to have helped thousands of travelers discover the 
                                    incredible beauty of our country while maintaining our commitment to 
                                    quality, safety, and customer satisfaction.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <img 
                                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Travel team discussing"
                                className="rounded-2xl shadow-xl"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-2xl shadow-lg">
                                <div className="text-3xl font-bold">10+</div>
                                <div className="text-sm">Years of Excellence</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="py-20 px-4 bg-muted/30">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-foreground mb-4">Our Values</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            These core principles guide everything we do at TripBuzz
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {values.map((value, index) => (
                            <div key={index} className="text-center p-6">
                                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                                <p className="text-muted-foreground">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-20 px-4">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center text-foreground mb-12">Our Journey</h2>
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary/20 h-full"></div>
                        
                        <div className="space-y-12">
                            {milestones.map((milestone, index) => (
                                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                    {/* Content */}
                                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                                        <div className="bg-card p-6 rounded-2xl shadow-lg border border-border">
                                            <div className="text-2xl font-bold text-primary mb-2">{milestone.year}</div>
                                            <h3 className="text-xl font-semibold text-foreground mb-2">{milestone.event}</h3>
                                            <p className="text-muted-foreground">{milestone.description}</p>
                                        </div>
                                    </div>
                                    
                                    {/* Dot */}
                                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 px-4 bg-muted/30">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-foreground mb-4">Meet Our Team</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            The passionate individuals behind your unforgettable journeys
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map((member, index) => (
                            <div key={index} className="text-center group">
                                <div className="relative mb-4">
                                    <img 
                                        src={member.image} 
                                        alt={member.name}
                                        className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-card group-hover:border-primary transition-colors duration-300"
                                    />
                                    <div className="absolute inset-0 rounded-full bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300"></div>
                                </div>
                                <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                                <p className="text-primary font-medium mb-3">{member.role}</p>
                                <p className="text-muted-foreground text-sm">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 bg-primary text-primary-foreground">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
                    <p className="text-xl mb-8 opacity-90">
                        Join thousands of satisfied travelers and create memories that last a lifetime
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link to="/allpackages" className="btn btn-secondary btn-lg">
                            Browse Packages
                        </Link>
                        {/* <Link to="/contact" className="btn btn-outline btn-lg border-white text-white hover:bg-white hover:text-primary">
                            Get in Touch
                        </Link> */}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;