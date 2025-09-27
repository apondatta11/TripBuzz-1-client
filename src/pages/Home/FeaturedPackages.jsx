// import { Link } from "react-router";
// import PackageCard from "./PackageCard";

// const FeaturedPackages = ({ packages, loading }) => (
//     <section className="py-16 px-4 max-w-7xl mx-auto">
//         <h2 className="text-3xl font-bold text-center mb-12 text-primary">Featured Tour Packages</h2>
        
//         {loading ? (
//             <div className="flex justify-center">
//                 <span className="loading loading-spinner loading-lg text-primary"></span>
//             </div>
//         ) : (
//             <>
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                     {packages.map(pkg => (
//                         <PackageCard key={pkg._id} pkg={pkg} />
//                     ))}
//                 </div>
//                 <div className="text-center mt-12">
//                     <Link to="/allpackages" className="btn btn-outline btn-primary">
//                         Show All Packages
//                     </Link>
//                 </div>
//             </>
//         )}
//     </section>
// );


// export default FeaturedPackages;

import { Link } from "react-router";
import { Calendar, Clock, MapPin, User } from "lucide-react";

const PackageCard = ({ pkg }) => (
    <div className="bg-card rounded-xl shadow-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        {/* Tour Image */}
        <div className="relative h-48 overflow-hidden">
            <img 
                src={pkg.image} 
                alt={pkg.tourName}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                }}
            />
            {/* Price Badge */}
            <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full font-bold text-sm">
                ৳{parseInt(pkg.price).toLocaleString()}
            </div>
        </div>

        {/* Card Content */}
        <div className="p-6">
            {/* Tour Name */}
            <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                {pkg.tourName}
            </h3>

            {/* Guide Info */}
            <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-2">
                    {pkg.guidePhoto ? (
                        <img 
                            src={pkg.guidePhoto} 
                            alt={pkg.guideName}
                            className="w-8 h-8 rounded-full object-cover"
                        />
                    ) : (
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                            <User className="h-4 w-4 text-muted-foreground" />
                        </div>
                    )}
                    <span className="text-sm font-medium text-foreground">{pkg.guideName}</span>
                </div>
            </div>

            {/* Package Details */}
            <div className="space-y-2 mb-4">
                {/* Duration */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{pkg.duration || 'Duration not specified'}</span>
                </div>

                {/* Departure Date */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>
                        {pkg.departureDate ? 
                            new Date(pkg.departureDate).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                            }) : 
                            'Date not set'
                        }
                    </span>
                </div>

                {/* Departure Location */}
                {pkg.departureLocation && (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>Departs from {pkg.departureLocation}</span>
                    </div>
                )}
            </div>

            {/* View Details Button */}
            <Link 
                to={`/packages/${pkg._id}`}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
                View Details
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </Link>
        </div>
    </div>
);

const FeaturedPackages = ({ packages, loading }) => {
    // Take only first 6 packages for featured section
    const featuredPackages = packages.slice(0, 6);

    return (
        <section className="py-16 px-4 max-w-7xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-foreground mb-4">Featured Tour Packages</h2>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Discover our most popular travel experiences curated for unforgettable adventures
                </p>
            </div>
            
            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <div className="animate-pulse flex space-x-4">
                        <div className="rounded-full bg-primary h-12 w-12"></div>
                    </div>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredPackages.map(pkg => (
                            <PackageCard key={pkg._id} pkg={pkg} />
                        ))}
                    </div>
                    
                    {/* Show All Button */}
                    {packages.length > 6 && (
                        <div className="text-center mt-12">
                            <Link 
                                to="/allpackages" 
                                className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-8 rounded-lg transition-all duration-200 hover:shadow-lg"
                            >
                                Show All Packages
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </div>
                    )}
                </>
            )}
        </section>
    );
};

export default FeaturedPackages;