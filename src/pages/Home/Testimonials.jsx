// const Testimonials = () => (
//     <section className="py-16 px-4 max-w-7xl mx-auto">
//         <h2 className="text-3xl font-bold text-center mb-12 text-primary">What Our Travelers Say</h2>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {[
//                 {
//                     name: "Rahim Khan",
//                     trip: "Sundarban Adventure",
//                     review: "The tour exceeded all expectations! Our guide was incredibly knowledgeable.",
//                     rating: 5
//                 },
//                 {
//                     name: "Fatima Ahmed",
//                     trip: "Cox's Bazar Retreat",
//                     review: "Perfect balance of relaxation and activities. Will book again!",
//                     rating: 4
//                 },
//                 {
//                     name: "Jamal Hossain",
//                     trip: "Bandarban Trekking",
//                     review: "Unforgettable experience with excellent organization.",
//                     rating: 5
//                 }
//             ].map((testimonial, index) => (
//                 <div key={index} className="card bg-neutral p-6 shadow-md">
//                     <div className="flex items-center mb-4">
//                         <div className="avatar placeholder">
//                             <div className="bg-secondary text-neutral-content rounded-full w-12">
//                                 <span>{testimonial.name.charAt(0)}</span>
//                             </div>
//                         </div>
//                         <div className="ml-4">
//                             <h4 className="font-bold text-text">{testimonial.name}</h4>
//                             <p className="text-sm text-text/80">{testimonial.trip}</p>
//                         </div>
//                     </div>
//                     <p className="mb-4 text-text">"{testimonial.review}"</p>
//                     <div className="flex text-secondary">
//                         {[...Array(5)].map((_, i) => (
//                             <span key={i}>{i < testimonial.rating ? '★' : '☆'}</span>
//                         ))}
//                     </div>
//                 </div>
//             ))}
//         </div>
//     </section>
// );
// export default Testimonials;

import { Star, Quote } from "lucide-react";

const Testimonials = () => {
    const testimonials = [
        {
            name: "Rahim Khan",
            trip: "Sundarban Adventure",
            review: "The tour exceeded all expectations! Our guide was incredibly knowledgeable about the mangrove forest and wildlife. The accommodations were comfortable and the food was authentic Bengali cuisine.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
        },
        {
            name: "Fatima Ahmed",
            trip: "Cox's Bazar Retreat",
            review: "Perfect balance of relaxation and activities. The sunset at the world's longest beach was breathtaking. The resort was luxurious and the staff went above and beyond to make our stay memorable.",
            rating: 4,
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
        },
        {
            name: "Jamal Hossain",
            trip: "Bandarban Trekking",
            review: "Unforgettable experience with excellent organization. Trekking through the hills was challenging but rewarding. Our guide's expertise in local culture made the journey truly special.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
        },
        {
            name: "Ayesha Begum",
            trip: "Sylhet Tea Gardens",
            review: "The tea garden tour was magical! Waking up to misty hills and learning about tea processing was fascinating. The local cuisine experience was an added bonus.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
        },
        {
            name: "Tahmid Rahman",
            trip: "Saint Martin's Island",
            review: "Crystal clear waters and pristine beaches. Snorkeling was incredible! The island hopping tour showed us hidden gems we would have never found on our own.",
            rating: 4,
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face"
        },
        {
            name: "Nusrat Jahan",
            trip: "Rangamati Lake Tour",
            review: "Serene and peaceful experience. The boat ride through the lake surrounded by hills was therapeutic. The tribal village visit gave us deep cultural insights.",
            rating: 5,
            image: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=100&h=100&fit=crop&crop=face"
        }
    ];

    return (
        <section className="py-20 px-4 bg-gradient-to-br from-background to-muted/30">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                        <Quote className="h-4 w-4" />
                        Traveler Stories
                    </div>
                    <h2 className="text-4xl font-bold text-foreground mb-4">
                        What Our Travelers Say
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Discover why thousands of travelers trust us for their unforgettable adventures
                    </p>
                </div>

                {/* Testimonials Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div 
                            key={index}
                            className="group relative bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Quote Icon */}
                            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                                <Quote className="h-4 w-4 text-primary-foreground" />
                            </div>

                            {/* Rating */}
                            <div className="flex items-center gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star 
                                        key={i}
                                        className={`h-5 w-5 ${
                                            i < testimonial.rating 
                                                ? "text-yellow-400 fill-current" 
                                                : "text-muted-foreground"
                                        }`}
                                    />
                                ))}
                                <span className="text-sm text-muted-foreground ml-2">
                                    {testimonial.rating}.0
                                </span>
                            </div>

                            {/* Review Text */}
                            <blockquote className="text-foreground/90 leading-relaxed mb-6 line-clamp-4">
                                "{testimonial.review}"
                            </blockquote>

                            {/* Traveler Info */}
                            <div className="flex items-center gap-4">
                                <img 
                                    src={testimonial.image} 
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                                    onError={(e) => {
                                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.name)}&background=primary&color=fff&size=100`;
                                    }}
                                />
                                <div>
                                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                                    <p className="text-sm text-muted-foreground">{testimonial.trip}</p>
                                </div>
                            </div>

                            {/* Hover Effect */}
                            <div className="absolute inset-0 rounded-2xl border-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-border">
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">1,200+</div>
                        <div className="text-muted-foreground">Happy Travelers</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">4.9/5</div>
                        <div className="text-muted-foreground">Average Rating</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">50+</div>
                        <div className="text-muted-foreground">Destinations</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold text-primary mb-2">98%</div>
                        <div className="text-muted-foreground">Recommend Us</div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="text-center mt-12">
                    <div className="bg-primary/5 rounded-2xl p-8 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-foreground mb-4">
                            Ready for Your Next Adventure?
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            Join thousands of satisfied travelers and create your own unforgettable memories
                        </p>
                        <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-colors duration-200">
                            Explore All Packages
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
