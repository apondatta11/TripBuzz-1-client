// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router';
// import { Input } from '@/components/ui/input';
// import { Button } from '@/components/ui/button';
// import { Search, X, MapPin, Filter, Users, Calendar } from 'lucide-react';
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from '@/components/ui/select';
// import useAxiosSecure from '@/Hooks/useAxiosSecure';
// import { Badge } from '@/components/ui/badge';
// import useAxios from '@/hooks/useAxios';

// const AllPackages = () => {
//     const [packages, setPackages] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState('');
//     const [filteredPackages, setFilteredPackages] = useState([]);
//     const [priceFilter, setPriceFilter] = useState('all');
//     const [destinationFilter, setDestinationFilter] = useState('all');
//     const [popularityFilter, setPopularityFilter] = useState('all');
//     const axiosSecure = useAxiosSecure();
//     const useAxios1= useAxios();

//     useEffect(() => {

//         useAxios1.get('/packages')
//             .then(res => {
//                 setPackages(res.data);
//                 setFilteredPackages(res.data);
//                 setLoading(false);
//             })
//             .catch(error => {
//                 console.error('Error fetching packages:', error);
//                 setLoading(false);
//             });
//     }, [axiosSecure]);

//     // Apply filters and search
//     useEffect(() => {
//         let result = packages;

//         // Apply search filter
//         if (searchTerm) {
//             const searchLower = searchTerm.toLowerCase();
//             result = result.filter(pkg =>
//                 pkg.tourName.toLowerCase().includes(searchLower) ||
//                 pkg.destination?.toLowerCase().includes(searchLower) ||
//                 pkg.description?.toLowerCase().includes(searchLower) ||
//                 pkg.details?.toLowerCase().includes(searchLower)
//             );
//         }

//         // Apply price filter
//         if (priceFilter !== 'all') {
//             result = result.filter(pkg => {
//                 const price = parseInt(pkg.price);
//                 switch (priceFilter) {
//                     case 'under-50k':
//                         return price < 50000;
//                     case '50k-100k':
//                         return price >= 50000 && price < 100000;
//                     case '100k-200k':
//                         return price >= 100000 && price < 200000;
//                     case 'over-200k':
//                         return price >= 200000;
//                     default:
//                         return true;
//                 }
//             });
//         }

//         // Apply destination filter
//         if (destinationFilter !== 'all') {
//             result = result.filter(pkg => 
//                 pkg.destination?.toLowerCase() === destinationFilter.toLowerCase()
//             );
//         }

//         // Apply popularity filter
//         if (popularityFilter !== 'all') {
//             result = result.filter(pkg => {
//                 const bookingCount = pkg.booking_count || 0;
//                 switch (popularityFilter) {
//                     case 'popular':
//                         return bookingCount >= 10;
//                     case 'trending':
//                         return bookingCount >= 5 && bookingCount < 10;
//                     case 'new':
//                         return bookingCount < 5;
//                     default:
//                         return true;
//                 }
//             });
//         }

//         setFilteredPackages(result);
//     }, [searchTerm, priceFilter, destinationFilter, popularityFilter, packages]);

//     // Get unique destinations for filter
//     const uniqueDestinations = [...new Set(packages.map(pkg => pkg.destination).filter(Boolean))];

//     const clearFilters = () => {
//         setSearchTerm('');
//         setPriceFilter('all');
//         setDestinationFilter('all');
//         setPopularityFilter('all');
//     };

//     const hasActiveFilters = searchTerm || priceFilter !== 'all' || destinationFilter !== 'all' || popularityFilter !== 'all';

//     return (
//         <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
//             <div className="max-w-7xl mx-auto">
//                 {/* Hero Section */}
//                 <div className="text-center mb-12">
//                     <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
//                         Discover Your Next Adventure
//                     </h1>
//                     <p className="text-xl text-base-content/80 max-w-3xl mx-auto mb-8">
//                         Explore our curated collection of travel packages designed to create unforgettable experiences.
//                     </p>

//                     {/* Search and Filter Section */}
//                     <div className="max-w-2xl mx-auto mb-8">
//                         <div className="relative">
//                             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
//                             <Input
//                                 type="text"
//                                 placeholder="Search packages by name, destination, or description..."
//                                 value={searchTerm}
//                                 onChange={(e) => setSearchTerm(e.target.value)}
//                                 className="pl-10 pr-10 py-6 text-lg border-2 border-border focus:border-primary"
//                             />
//                             {searchTerm && (
//                                 <button
//                                     onClick={() => setSearchTerm('')}
//                                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
//                                 >
//                                     <X className="h-5 w-5" />
//                                 </button>
//                             )}
//                         </div>
//                     </div>

//                     {/* Filter Controls */}
//                     <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
//                         <div className="flex items-center gap-2">
//                             <Filter className="h-5 w-5 text-muted-foreground" />
//                             <span className="text-sm font-medium">Filters:</span>
//                         </div>
                        
//                         <Select value={priceFilter} onValueChange={setPriceFilter}>
//                             <SelectTrigger className="w-full sm:w-[180px]">
//                                 <SelectValue placeholder="Price Range" />
//                             </SelectTrigger>
//                             <SelectContent>
//                                 <SelectItem value="all">All Prices</SelectItem>
//                                 <SelectItem value="under-50k">Under ৳50,000</SelectItem>
//                                 <SelectItem value="50k-100k">৳50,000 - ৳100,000</SelectItem>
//                                 <SelectItem value="100k-200k">৳100,000 - ৳200,000</SelectItem>
//                                 <SelectItem value="over-200k">Over ৳200,000</SelectItem>
//                             </SelectContent>
//                         </Select>

//                         <Select value={destinationFilter} onValueChange={setDestinationFilter}>
//                             <SelectTrigger className="w-full sm:w-[200px]">
//                                 <SelectValue placeholder="Destination" />
//                             </SelectTrigger>
//                             <SelectContent>
//                                 <SelectItem value="all">All Destinations</SelectItem>
//                                 {uniqueDestinations.map(destination => (
//                                     <SelectItem key={destination} value={destination}>
//                                         {destination}
//                                     </SelectItem>
//                                 ))}
//                             </SelectContent>
//                         </Select>

//                         <Select value={popularityFilter} onValueChange={setPopularityFilter}>
//                             <SelectTrigger className="w-full sm:w-[180px]">
//                                 <SelectValue placeholder="Popularity" />
//                             </SelectTrigger>
//                             <SelectContent>
//                                 <SelectItem value="all">All Popularity</SelectItem>
//                                 <SelectItem value="popular">Popular (10+ bookings)</SelectItem>
//                                 <SelectItem value="trending">Trending (5-9 bookings)</SelectItem>
//                                 <SelectItem value="new">New (0-4 bookings)</SelectItem>
//                             </SelectContent>
//                         </Select>

//                         {hasActiveFilters && (
//                             <Button
//                                 variant="outline"
//                                 onClick={clearFilters}
//                                 className="flex items-center gap-2"
//                             >
//                                 <X className="h-4 w-4" />
//                                 Clear Filters
//                             </Button>
//                         )}
//                     </div>

//                     {/* Results Count */}
//                     <div className="text-center mb-6">
//                         <p className="text-muted-foreground">
//                             Showing {filteredPackages.length} of {packages.length} packages
//                             {hasActiveFilters && ' (filtered)'}
//                         </p>
//                     </div>
//                 </div>

//                 {loading ? (
//                     <div className="flex justify-center items-center h-64">
//                         <div className="animate-pulse flex space-x-4">
//                             <div className="rounded-full bg-primary h-12 w-12"></div>
//                         </div>
//                     </div>
//                 ) : (
//                     <>
//                         {/* Packages Grid */}
//                         {filteredPackages.length > 0 ? (
//                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                                 {filteredPackages.map((pkg) => (
//                                     <div 
//                                         key={pkg._id}
//                                         className="group relative overflow-hidden rounded-2xl shadow-2xl transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
//                                     >
//                                         <div className="relative h-64 overflow-hidden">
//                                             <img
//                                                 src={pkg.image}
//                                                 alt={pkg.tourName}
//                                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                                                 onError={(e) => {
//                                                     e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
//                                                 }}
//                                             />
//                                             <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                            
//                                             {/* Booking Count Badge */}
//                                             <div className="absolute top-4 right-4">
//                                                 <Badge variant="secondary" className="flex items-center gap-1 bg-background text-foreground">
//                                                     <Users className="h-3 w-3" />
//                                                     <span className="font-semibold">{pkg.booking_count || 0}</span>
//                                                     <span className="hidden sm:inline">bookings</span>
//                                                 </Badge>
//                                             </div>

//                                             <div className="absolute bottom-0 left-0 p-6">
//                                                 <h2 className="text-2xl font-bold text-white">{pkg.tourName}</h2>
//                                                 <div className="flex items-center gap-2 mt-2">
//                                                     <MapPin className="h-4 w-4 text-white" />
//                                                     <span className="text-white text-sm">{pkg.destination}</span>
//                                                 </div>
//                                                 <div className="flex items-center gap-3 mt-2">
//                                                     <div className="badge badge-primary p-2">
//                                                         ৳{parseInt(pkg.price).toLocaleString()}
//                                                     </div>
//                                                     {pkg.duration && (
//                                                         <div className="badge badge-outline badge-secondary flex items-center gap-1">
//                                                             <Calendar className="h-3 w-3" />
//                                                             {pkg.duration}
//                                                         </div>
//                                                     )}
//                                                 </div>
//                                             </div>
//                                         </div>
//                                         <div className="bg-base-100 p-6">
//                                             <p className="text-base-content/80 mb-4 line-clamp-3">
//                                                 {pkg.description || pkg.details || 'No description available.'}
//                                             </p>
                                            
//                                             {/* Popularity Indicator */}
//                                             <div className="mb-4">
//                                                 {pkg.booking_count >= 10 && (
//                                                     <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
//                                                         🎉 Popular Choice
//                                                     </Badge>
//                                                 )}
//                                                 {pkg.booking_count >= 5 && pkg.booking_count < 10 && (
//                                                     <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
//                                                         🔥 Trending
//                                                     </Badge>
//                                                 )}
//                                                 {(pkg.booking_count === 0 || !pkg.booking_count) && (
//                                                     <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
//                                                         🌟 New Package
//                                                     </Badge>
//                                                 )}
//                                             </div>

//                                             <div className="flex justify-between items-center">
//                                                 <div className="flex items-center space-x-1 text-yellow-400">
//                                                     {[1, 2, 3, 4, 5].map((star) => (
//                                                         <svg key={star} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                                                             <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                                                         </svg>
//                                                     ))}
//                                                 </div>
//                                                 <Link 
//                                                     to={`/packages/${pkg._id}`}
//                                                     className="btn btn-primary btn-outline hover:btn-primary transition-all"
//                                                 >
//                                                     Explore
//                                                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
//                                                         <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
//                                                     </svg>
//                                                 </Link>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         ) : (
//                             <div className="text-center py-16">
//                                 <div className="text-6xl mb-4">🧭</div>
//                                 <h3 className="text-2xl font-bold mb-2">No Packages Found</h3>
//                                 <p className="text-base-content/70 mb-4">
//                                     {hasActiveFilters 
//                                         ? "No packages match your search criteria. Try adjusting your filters."
//                                         : "No packages available at the moment."
//                                     }
//                                 </p>
//                                 {hasActiveFilters && (
//                                     <Button
//                                         onClick={clearFilters}
//                                         className="mt-4"
//                                     >
//                                         Clear All Filters
//                                     </Button>
//                                 )}
//                             </div>
//                         )}
//                     </>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default AllPackages;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X, MapPin, Filter, Users, Calendar, Heart } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import useAxiosSecure from '@/Hooks/useAxiosSecure';
import { Badge } from '@/components/ui/badge';
import useAxios from '@/hooks/useAxios';
import WishlistButton from '@/Components/WishlistButton';

const AllPackages = () => {
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredPackages, setFilteredPackages] = useState([]);
    const [priceFilter, setPriceFilter] = useState('all');
    const [destinationFilter, setDestinationFilter] = useState('all');
    const [popularityFilter, setPopularityFilter] = useState('all');
    const axiosSecure = useAxiosSecure();
    const useAxios1= useAxios();

    useEffect(() => {
        useAxios1.get('/packages')
            .then(res => {
                setPackages(res.data);
                setFilteredPackages(res.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching packages:', error);
                setLoading(false);
            });
    }, [axiosSecure]);

    // Apply filters and search
    useEffect(() => {
        let result = packages;

        // Apply search filter
        if (searchTerm) {
            const searchLower = searchTerm.toLowerCase();
            result = result.filter(pkg =>
                pkg.tourName.toLowerCase().includes(searchLower) ||
                pkg.destination?.toLowerCase().includes(searchLower) ||
                pkg.description?.toLowerCase().includes(searchLower) ||
                pkg.details?.toLowerCase().includes(searchLower)
            );
        }

        // Apply price filter
        if (priceFilter !== 'all') {
            result = result.filter(pkg => {
                const price = parseInt(pkg.price);
                switch (priceFilter) {
                    case 'under-50k':
                        return price < 50000;
                    case '50k-100k':
                        return price >= 50000 && price < 100000;
                    case '100k-200k':
                        return price >= 100000 && price < 200000;
                    case 'over-200k':
                        return price >= 200000;
                    default:
                        return true;
                }
            });
        }

        // Apply destination filter
        if (destinationFilter !== 'all') {
            result = result.filter(pkg => 
                pkg.destination?.toLowerCase() === destinationFilter.toLowerCase()
            );
        }

        // Apply popularity filter
        if (popularityFilter !== 'all') {
            result = result.filter(pkg => {
                const bookingCount = pkg.booking_count || 0;
                switch (popularityFilter) {
                    case 'popular':
                        return bookingCount >= 10;
                    case 'trending':
                        return bookingCount >= 5 && bookingCount < 10;
                    case 'new':
                        return bookingCount < 5;
                    default:
                        return true;
                }
            });
        }

        setFilteredPackages(result);
    }, [searchTerm, priceFilter, destinationFilter, popularityFilter, packages]);

    // Get unique destinations for filter
    const uniqueDestinations = [...new Set(packages.map(pkg => pkg.destination).filter(Boolean))];

    const clearFilters = () => {
        setSearchTerm('');
        setPriceFilter('all');
        setDestinationFilter('all');
        setPopularityFilter('all');
    };

    const hasActiveFilters = searchTerm || priceFilter !== 'all' || destinationFilter !== 'all' || popularityFilter !== 'all';

    return (
        <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Hero Section */}
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-4">
                        Discover Your Next Adventure
                    </h1>
                    <p className="text-xl text-base-content/80 max-w-3xl mx-auto mb-8">
                        Explore our curated collection of travel packages designed to create unforgettable experiences.
                    </p>

                    {/* Search and Filter Section */}
                    <div className="max-w-2xl mx-auto mb-8">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                            <Input
                                type="text"
                                placeholder="Search packages by name, destination, or description..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-10 py-6 text-lg border-2 border-border focus:border-primary"
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    <X className="h-5 w-5" />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Filter Controls */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
                        <div className="flex items-center gap-2">
                            <Filter className="h-5 w-5 text-muted-foreground" />
                            <span className="text-sm font-medium">Filters:</span>
                        </div>
                        
                        <Select value={priceFilter} onValueChange={setPriceFilter}>
                            <SelectTrigger className="w-full sm:w-[180px]">
                                <SelectValue placeholder="Price Range" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Prices</SelectItem>
                                <SelectItem value="under-50k">Under ৳50,000</SelectItem>
                                <SelectItem value="50k-100k">৳50,000 - ৳100,000</SelectItem>
                                <SelectItem value="100k-200k">৳100,000 - ৳200,000</SelectItem>
                                <SelectItem value="over-200k">Over ৳200,000</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={destinationFilter} onValueChange={setDestinationFilter}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <SelectValue placeholder="Destination" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Destinations</SelectItem>
                                {uniqueDestinations.map(destination => (
                                    <SelectItem key={destination} value={destination}>
                                        {destination}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={popularityFilter} onValueChange={setPopularityFilter}>
                            <SelectTrigger className="w-full sm:w-[180px]">
                                <SelectValue placeholder="Popularity" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Popularity</SelectItem>
                                <SelectItem value="popular">Popular (10+ bookings)</SelectItem>
                                <SelectItem value="trending">Trending (5-9 bookings)</SelectItem>
                                <SelectItem value="new">New (0-4 bookings)</SelectItem>
                            </SelectContent>
                        </Select>

                        {hasActiveFilters && (
                            <Button
                                variant="outline"
                                onClick={clearFilters}
                                className="flex items-center gap-2"
                            >
                                <X className="h-4 w-4" />
                                Clear Filters
                            </Button>
                        )}
                    </div>

                    {/* Results Count */}
                    <div className="text-center mb-6">
                        <p className="text-muted-foreground">
                            Showing {filteredPackages.length} of {packages.length} packages
                            {hasActiveFilters && ' (filtered)'}
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
                            {[...Array(6)].map((_, index) => (
                                <div key={index} className="animate-pulse">
                                    <div className="bg-muted rounded-2xl h-96">
                                        <div className="h-48 bg-muted/50 rounded-t-2xl"></div>
                                        <div className="p-6 space-y-4">
                                            <div className="h-4 bg-muted/50 rounded w-3/4"></div>
                                            <div className="h-3 bg-muted/50 rounded w-1/2"></div>
                                            <div className="h-3 bg-muted/50 rounded w-2/3"></div>
                                            <div className="h-10 bg-muted/50 rounded"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <>
                        {/* Packages Grid */}
                        {filteredPackages.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {filteredPackages.map((pkg) => (
                                    <div 
                                        key={pkg._id}
                                        className="group relative bg-card border border-border rounded-2xl shadow-lg transition-all duration-500 hover:shadow-xl hover:-translate-y-2 flex flex-col h-full"
                                    >
                                        {/* Image Section */}
                                        <div className="relative h-48 overflow-hidden rounded-t-2xl">
                                            <img
                                                src={pkg.image}
                                                alt={pkg.tourName}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                                onError={(e) => {
                                                    e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Found';
                                                }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                            
                                            {/* Top Badges */}
                                            <div className="absolute top-3 left-3 right-3 flex justify-between items-start">
                                                {/* Booking Count Badge */}
                                                <Badge variant="secondary" className="flex items-center gap-1 bg-background/90 text-foreground backdrop-blur-sm">
                                                    <Users className="h-3 w-3" />
                                                    <span className="font-semibold">{pkg.booking_count || 0}</span>
                                                </Badge>

                                                {/* Wishlist Button */}
                                                <WishlistButton package={pkg} />
                                            </div>

                                            {/* Popularity Badge */}
                                            <div className="absolute top-12 left-3">
                                                {pkg.booking_count >= 10 && (
                                                    <Badge className="bg-green-500/90 text-white backdrop-blur-sm">
                                                        🎉 Popular
                                                    </Badge>
                                                )}
                                                {pkg.booking_count >= 5 && pkg.booking_count < 10 && (
                                                    <Badge className="bg-blue-500/90 text-white backdrop-blur-sm">
                                                        🔥 Trending
                                                    </Badge>
                                                )}
                                                {(pkg.booking_count === 0 || !pkg.booking_count) && (
                                                    <Badge className="bg-orange-500/90 text-white backdrop-blur-sm">
                                                        🌟 New
                                                    </Badge>
                                                )}
                                            </div>

                                            {/* Bottom Info Overlay */}
                                            <div className="absolute bottom-0 left-0 right-0 p-4">
                                                <h2 className="text-xl font-bold text-white line-clamp-1">{pkg.tourName}</h2>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <MapPin className="h-3 w-3 text-white/80" />
                                                    <span className="text-white/80 text-sm">{pkg.destination}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Content Section - Fixed Height */}
                                        <div className="p-6 flex flex-col flex-1">
                                            {/* Price and Duration */}
                                            <div className="flex justify-between items-center mb-4">
                                                <div className="text-2xl font-bold text-primary">
                                                    ৳{parseInt(pkg.price).toLocaleString()}
                                                </div>
                                                {pkg.duration && (
                                                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                        <Calendar className="h-4 w-4" />
                                                        {pkg.duration}
                                                    </div>
                                                )}
                                            </div>

                                            {/* Description - Fixed Height */}
                                            <div className="flex-1 mb-4">
                                                <p className="text-foreground/80 line-clamp-3 text-sm leading-relaxed">
                                                    {pkg.description || pkg.details || 'No description available.'}
                                                </p>
                                            </div>

                                            {/* Rating and Action Button */}
                                            <div className="flex justify-between items-center mt-auto">
                                                <div className="flex items-center space-x-1">
                                                    {[1, 2, 3, 4, 5].map((star) => (
                                                        <svg 
                                                            key={star} 
                                                            className="w-4 h-4 text-yellow-400" 
                                                            fill="currentColor" 
                                                            viewBox="0 0 20 20"
                                                        >
                                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                        </svg>
                                                    ))}
                                                </div>
                                                <Link 
                                                    to={`/packages/${pkg._id}`}
                                                    className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-all duration-300 font-medium text-sm"
                                                >
                                                    Explore
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                                    </svg>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                                <div className="text-6xl mb-4">🧭</div>
                                <h3 className="text-2xl font-bold text-foreground mb-2">No Packages Found</h3>
                                <p className="text-muted-foreground mb-4">
                                    {hasActiveFilters 
                                        ? "No packages match your search criteria. Try adjusting your filters."
                                        : "No packages available at the moment."
                                    }
                                </p>
                                {hasActiveFilters && (
                                    <Button
                                        onClick={clearFilters}
                                        className="mt-4"
                                    >
                                        Clear All Filters
                                    </Button>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default AllPackages;