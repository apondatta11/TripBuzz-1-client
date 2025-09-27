// import { Link } from "react-router";
// import { MapPin, Star, Calendar } from "lucide-react";

// const PopularDestinations = ({ packages }) => {
//     // Get unique destinations from packages
//     const destinations = [...new Set(packages.map(pkg => pkg.destination))].filter(Boolean);
    
//     // Get top 6 destinations with package counts
//     const popularDestinations = destinations.slice(0, 6).map(destination => {
//         const destinationPackages = packages.filter(pkg => pkg.destination === destination);
//         return {
//             name: destination,
//             packageCount: destinationPackages.length,
//             image: destinationPackages[0]?.image || 'https://via.placeholder.com/400x300?text=Destination',
//             startingPrice: Math.min(...destinationPackages.map(pkg => parseInt(pkg.price))),
//             rating: 4.5 // You can calculate this from reviews if available
//         };
//     });

//     return (
//         <section className="py-16 px-4 bg-card">
//             <div className="max-w-7xl mx-auto">
//                 <div className="text-center mb-12">
//                     <h2 className="text-4xl font-bold text-foreground mb-4">Popular Destinations</h2>
//                     <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
//                         Explore our most sought-after travel destinations that promise unforgettable experiences
//                     </p>
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                     {popularDestinations.map((destination, index) => (
//                         <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500">
//                             {/* Destination Image */}
//                             <div className="relative h-64 overflow-hidden">
//                                 <img 
//                                     src={destination.image} 
//                                     alt={destination.name}
//                                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                 />
//                                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                
//                                 {/* Overlay Content */}
//                                 <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
//                                     <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
//                                     <div className="flex items-center justify-between">
//                                         <div className="flex items-center gap-4 text-sm">
//                                             <span className="flex items-center gap-1">
//                                                 <MapPin className="h-4 w-4" />
//                                                 {destination.packageCount} packages
//                                             </span>
//                                             <span className="flex items-center gap-1">
//                                                 <Star className="h-4 w-4 text-yellow-400" />
//                                                 {destination.rating}
//                                             </span>
//                                         </div>
//                                         <span className="text-lg font-bold">
//                                             From ৳{destination.startingPrice?.toLocaleString()}
//                                         </span>
//                                     </div>
//                                 </div>

//                                 {/* Popular Badge */}
//                                 <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
//                                     Popular
//                                 </div>
//                             </div>

//                             {/* Hover Action */}
//                             <Link 
//                                 to={`/allpackages?destination=${encodeURIComponent(destination.name)}`}
//                                 className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//                             >
//                                 <span className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold">
//                                     Explore Packages
//                                 </span>
//                             </Link>
//                         </div>
//                     ))}
//                 </div>

//                 {/* View All Destinations Button */}
//                 <div className="text-center mt-12">
//                     <Link 
//                         to="/allpackages" 
//                         className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-all duration-200"
//                     >
//                         <Globe className="h-5 w-5" />
//                         Explore All Destinations
//                     </Link>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default PopularDestinations;

import { Link } from "react-router";
import { MapPin, Star, Globe } from "lucide-react";

const PopularDestinations = ({ packages = [] }) => {
    // Get unique destinations from packages with proper error handling
    const destinations = [...new Set(packages.map(pkg => pkg.destination))].filter(Boolean);
    
    // Get top 6 destinations with package counts and details
    const popularDestinations = destinations.slice(0, 6).map(destination => {
        const destinationPackages = packages.filter(pkg => pkg.destination === destination);
        const prices = destinationPackages.map(pkg => parseInt(pkg.price)).filter(price => !isNaN(price));
        
        return {
            name: destination,
            packageCount: destinationPackages.length,
            image: destinationPackages[0]?.image || 'https://via.placeholder.com/400x300?text=Destination+Image',
            startingPrice: prices.length > 0 ? Math.min(...prices) : 0,
            rating: 4.5 // Default rating, you can update this if you have review data
        };
    });

    // Don't show section if no destinations
    if (popularDestinations.length === 0) {
        return null;
    }

    return (
        <section className="py-16 px-4 bg-card">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-foreground mb-4">Popular Destinations</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Explore our most sought-after travel destinations that promise unforgettable experiences
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {popularDestinations.map((destination, index) => (
                        <div key={index} className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500">
                            {/* Destination Image */}
                            <div className="relative h-64 overflow-hidden">
                                <img 
                                    src={destination.image} 
                                    alt={destination.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/400x300?text=Destination+Image';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                
                                {/* Overlay Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-2">{destination.name}</h3>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4 text-sm">
                                            <span className="flex items-center gap-1">
                                                <MapPin className="h-4 w-4" />
                                                {destination.packageCount} {destination.packageCount === 1 ? 'package' : 'packages'}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Star className="h-4 w-4 text-yellow-400" />
                                                {destination.rating}
                                            </span>
                                        </div>
                                        {destination.startingPrice > 0 && (
                                            <span className="text-lg font-bold">
                                                From ৳{destination.startingPrice.toLocaleString()}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Popular Badge */}
                                <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold">
                                    Popular
                                </div>
                            </div>

                            {/* Hover Action */}
                            <Link 
                                to={`/allpackages?destination=${encodeURIComponent(destination.name)}`}
                                className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            >
                                <span className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold">
                                    Explore Packages
                                </span>
                            </Link>
                        </div>
                    ))}
                </div>

                {/* View All Destinations Button */}
                <div className="text-center mt-12">
                    <Link 
                        to="/allpackages" 
                        className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-all duration-200"
                    >
                        <Globe className="h-5 w-5" />
                        Explore All Destinations
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default PopularDestinations;