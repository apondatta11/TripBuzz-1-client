// import React, { useEffect, useState } from 'react';
// import { Link, useParams } from 'react-router';
// import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaUser, FaStar } from 'react-icons/fa';
// import { FaBangladeshiTakaSign } from 'react-icons/fa6';
// import Loading from '@/Components/Loading/Loading';
// import useAxiosSecure from '@/Hooks/useAxiosSecure';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import DestinationMap from '@/Components/DestinationMap';
// import WeatherWidget from '@/Components/WeatherWidget';
// import CompareButton from '@/Components/CompareButton';
// import WishlistButton from '@/Components/WishlistButton';
// import TravelChecklist from '@/Components/TravelChecklist';

// const Details = () => {
//     const { id } = useParams();
//     const [listing, setListing] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const axiosSecure = useAxiosSecure();

//     useEffect(() => {
//         axiosSecure.get(`/packages/${id}`)
//             .then((res) => {
//                 setListing(res.data);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.error('Error fetching package:', err);
//                 setLoading(false);
//             });
//     }, [id, axiosSecure]);

//     if (loading) {
//         return (
//             <div className="min-h-[70vh] flex items-center justify-center">
//                 <Loading />
//             </div>
//         );
//     }

//     if (!listing) {
//         return (
//             <div className="min-h-[70vh] flex items-center justify-center">
//                 <div className="text-center">
//                     <div className="text-6xl mb-4">😔</div>
//                     <h2 className="text-2xl font-bold text-foreground mb-2">Package Not Found</h2>
//                     <p className="text-muted-foreground">The tour package you're looking for doesn't exist.</p>
//                     <Link to="/packages" className="btn btn-primary mt-4">
//                         Browse All Packages
//                     </Link>
//                 </div>
//             </div>
//         );
//     }

//     const { 
//         tourName, 
//         image, 
//         duration, 
//         departureDate, 
//         departureLocation, 
//         destination, 
//         price, 
//         details, 
//         guidePhoto, 
//         guideName, 
//         guideEmail,
//         contact,
//         category 
//     } = listing;

//     const renderStars = () => {
//         return Array.from({ length: 5 }, (_, i) => (
//             <FaStar key={i} className="w-4 h-4 text-yellow-400" />
//         ));
//     };

//     return (
//         <div className="min-h-[70vh] bg-background py-8">
//             <div className="max-w-7xl mx-auto px-4">
//                 {/* Header Section */}
//                 <div className="text-center mb-8">
//                     <Badge variant="secondary" className="mb-4">
//                         {category || 'Adventure Tour'}
//                     </Badge>
//                     <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{tourName}</h1>
//                     <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
//                         {details}
//                     </p>
//                 </div>

//                 {/* Main Image */}
//                 <div className="rounded-2xl overflow-hidden shadow-2xl mb-8">
//                     <img
//                         src={image}
//                         alt={tourName}
//                         className="w-full h-96 object-cover transition-transform duration-300 hover:scale-105"
//                     />
//                 </div>

//                 {/* Content Grid */}
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//                     {/* Left Column - Tour Information */}
//                     <div className="lg:col-span-2 space-y-8">
//                         {/* Quick Facts Card */}
//                         <Card className="bg-card border-border shadow-lg">
//                             <CardContent className="p-8">
//                                 <h2 className="text-3xl font-bold text-foreground mb-6 pb-4 border-b border-border">
//                                     Tour Highlights
//                                 </h2>
                                
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                     <div className="space-y-6">
//                                         <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
//                                             <div className="bg-primary/10 p-3 rounded-lg">
//                                                 <FaMapMarkerAlt className="w-6 h-6 text-primary" />
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-muted-foreground font-medium">Destination</p>
//                                                 <p className="text-lg font-semibold text-foreground">{destination}</p>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
//                                             <div className="bg-primary/10 p-3 rounded-lg">
//                                                 <FaMapMarkerAlt className="w-6 h-6 text-primary" />
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-muted-foreground font-medium">Departure Point</p>
//                                                 <p className="text-lg font-semibold text-foreground">{departureLocation}</p>
//                                             </div>
//                                         </div>
//                                           <DestinationMap destination={destination} />
//   <WeatherWidget destination={destination} />
//                                     </div>

//                                     <div className="space-y-6">
//                                         <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
//                                             <div className="bg-primary/10 p-3 rounded-lg">
//                                                 <FaCalendarAlt className="w-6 h-6 text-primary" />
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-muted-foreground font-medium">Departure Date</p>
//                                                 <p className="text-lg font-semibold text-foreground">
//                                                     {new Date(departureDate).toLocaleDateString('en-US', {
//                                                         year: 'numeric',
//                                                         month: 'long',
//                                                         day: 'numeric'
//                                                     })}
//                                                 </p>
//                                             </div>
//                                         </div>

//                                         <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-xl">
//                                             <div className="bg-primary/10 p-3 rounded-lg">
//                                                 <FaClock className="w-6 h-6 text-primary" />
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-muted-foreground font-medium">Duration</p>
//                                                 <p className="text-lg font-semibold text-foreground">{duration}</p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </div>

//                                 {/* Price Display */}
//                                 <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl text-center">
//                                     <div className="flex items-center justify-center gap-3 mb-2">
//                                         <FaBangladeshiTakaSign className="text-3xl text-primary" />
//                                         <span className="text-4xl font-bold text-foreground">{price}</span>
//                                     </div>
//                                     <p className="text-muted-foreground">All inclusive price per person</p>
//                                 </div>
//                             </CardContent>
//                         </Card>

//                         {/* Detailed Description */}
//                         <Card className="bg-card border-border shadow-lg">
//                             <CardContent className="p-8">
//                                 <h2 className="text-3xl font-bold text-foreground mb-6">Experience Details</h2>
//                                 <div className="prose prose-lg max-w-none text-foreground">
//                                     <p className="text-lg leading-relaxed mb-6">
//                                         {details}
//                                     </p>
                                    
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
//                                         <div>
//                                             <h4 className="font-semibold text-foreground mb-3">What's Included</h4>
//                                             <ul className="space-y-2">
//                                                 {['Professional tour guide', 'Comfortable transportation', 'All entrance fees', 'Refreshments and meals', 'Photo opportunities'].map((item, index) => (
//                                                     <li key={index} className="flex items-center gap-3">
//                                                         <div className="w-2 h-2 bg-primary rounded-full"></div>
//                                                         <span className="text-foreground">{item}</span>
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                         <div>
//                                             <h4 className="font-semibold text-foreground mb-3">What to Bring</h4>
//                                             <ul className="space-y-2">
//                                                 {['Comfortable walking shoes', 'Camera for photos', 'Weather-appropriate clothing', 'Personal medications', 'Adventure spirit!'].map((item, index) => (
//                                                     <li key={index} className="flex items-center gap-3">
//                                                         <div className="w-2 h-2 bg-accent rounded-full"></div>
//                                                         <span className="text-foreground">{item}</span>
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </CardContent>
//                         </Card>
//                     </div>

//                     {/* Right Column - Booking & Guide Info */}
//                     <div className="space-y-8">
//                         {/* Booking Card */}
//                         <Card className="bg-card border-border shadow-lg">
//                             <CardContent className="p-6">
//                                 <h3 className="text-2xl font-bold text-foreground mb-4 text-center">Ready to Explore?</h3>
//                                 <p className="text-muted-foreground text-center mb-6">
//                                     Secure your spot on this unforgettable journey
//                                 </p>
                                
//                                 <div className="text-center mb-6">
//                                     <div className="flex items-center justify-center gap-2 mb-2">
//                                         <FaBangladeshiTakaSign className="text-2xl text-primary" />
//                                         <span className="text-3xl font-bold text-foreground">{price}</span>
//                                     </div>
//                                     <p className="text-sm text-muted-foreground">per person</p>
//                                 </div>

//                                 <Link to={`/bookings/${id}`} className="block w-full">
//                                     <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 text-lg font-semibold shadow-lg transition-all duration-300 hover:shadow-xl">
//                                         Book This Tour
//                                     </Button>
//                                 </Link>


//                                 <div className="mt-4 text-center">
//                                     <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
//                                         <FaStar className="w-4 h-4 text-green-500" />
//                                         <span>Free cancellation 24 hours before tour</span>
//                                     </div>
//                                 </div>
//                             </CardContent>
//                         </Card>

//                         {/* Guide Information */}
//                         <Card className="bg-card border-border shadow-lg">
//                             <CardContent className="p-6">
//                                 <h3 className="text-2xl font-bold text-foreground mb-4 text-center">Your Expert Guide</h3>
                                
//                                 <div className="text-center space-y-4">
//                                     <div className="relative inline-block">
//                                         <img
//                                             src={guidePhoto}
//                                             alt={guideName}
//                                             className="w-24 h-24 rounded-full object-cover border-4 border-primary/20 mx-auto shadow-lg"
//                                         />
//                                         <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2 shadow-lg">
//                                             <FaUser className="w-4 h-4" />
//                                         </div>
//                                     </div>

//                                     <div>
//                                         <h4 className="text-xl font-bold text-foreground">{guideName}</h4>
//                                         <p className="text-muted-foreground">{guideEmail}</p>
//                                         {contact && (
//                                             <p className="text-sm text-muted-foreground mt-1">Contact: {contact}</p>
//                                         )}
//                                     </div>

//                                     <div className="flex justify-center items-center gap-1 mb-3">
//                                         {renderStars()}
//                                         <span className="text-sm text-muted-foreground ml-2">5.0 (24 reviews)</span>
//                                     </div>

//                                     <div className="bg-muted/30 rounded-lg p-4">
//                                         <p className="text-sm text-foreground text-center">
//                                             Certified tour guide with extensive knowledge of {destination} and its hidden gems.
//                                         </p>
//                                     </div>
//                                 </div>
//                             </CardContent>
//                         </Card>
// <TravelChecklist package={listing} />
//                         {/* Quick Contact */}
//                         <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-border shadow-lg">
//                             <CardContent className="p-6 text-center">
//                                 <h4 className="font-semibold text-foreground mb-2">Questions?</h4>
//                                 <p className="text-sm text-muted-foreground mb-4">
//                                     Contact us for more information
//                                 </p>
//                                 <Button variant="outline" className="w-full">
//                                     Contact Guide
//                                 </Button>
//                             </CardContent>
//                         </Card>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Details;

// import React, { useEffect, useState } from 'react';
// import { Link, useParams } from 'react-router';
// import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaUser, FaStar } from 'react-icons/fa';
// import { FaBangladeshiTakaSign } from 'react-icons/fa6';
// import Loading from '@/Components/Loading/Loading';
// import useAxiosSecure from '@/Hooks/useAxiosSecure';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent } from '@/components/ui/card';
// import { Badge } from '@/components/ui/badge';
// import DestinationMap from '@/Components/DestinationMap';
// import WishlistButton from '@/Components/WishlistButton';
// import TravelChecklist from '@/Components/TravelChecklist';

// const Details = () => {
//     const { id } = useParams();
//     const [listing, setListing] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const axiosSecure = useAxiosSecure();

//     useEffect(() => {
//         axiosSecure.get(`/packages/${id}`)
//             .then((res) => {
//                 setListing(res.data);
//                 setLoading(false);
//             })
//             .catch((err) => {
//                 console.error('Error fetching package:', err);
//                 setLoading(false);
//             });
//     }, [id, axiosSecure]);

//     if (loading) {
//         return (
//             <div className="min-h-[70vh] flex items-center justify-center">
//                 <Loading />
//             </div>
//         );
//     }

//     if (!listing) {
//         return (
//             <div className="min-h-[70vh] flex items-center justify-center">
//                 <div className="text-center">
//                     <div className="text-6xl mb-4">😔</div>
//                     <h2 className="text-2xl font-bold text-foreground mb-2">Package Not Found</h2>
//                     <p className="text-muted-foreground">The tour package you're looking for doesn't exist.</p>
//                     <Link to="/packages" className="btn btn-primary mt-4">
//                         Browse All Packages
//                     </Link>
//                 </div>
//             </div>
//         );
//     }

//     const { 
//         tourName, 
//         image, 
//         duration, 
//         departureDate, 
//         departureLocation, 
//         destination, 
//         price, 
//         details, 
//         guidePhoto, 
//         guideName, 
//         guideEmail,
//         contact,
//         category 
//     } = listing;

//     const renderStars = () => {
//         return Array.from({ length: 5 }, (_, i) => (
//             <FaStar key={i} className="w-4 h-4 text-yellow-400" />
//         ));
//     };

//     return (
//         <div className="min-h-screen bg-background py-8">
//             <div className="max-w-7xl mx-auto px-4">
//                 {/* Hero Section with Bento Grid Inspiration */}
//                 <div className="relative mb-12">
//                     <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//                         {/* Main Image - Takes 2 columns */}
//                         <div className="lg:col-span-2">
//                             <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
//                                 <img
//                                     src={image}
//                                     alt={tourName}
//                                     className="w-full h-96 lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
//                                 />
//                                 <div className="absolute top-6 left-6">
//                                     <Badge variant="secondary" className="text-sm font-semibold">
//                                         {category || 'Adventure Tour'}
//                                     </Badge>
//                                 </div>
//                                 <div className="absolute top-6 right-6">
//                                     <WishlistButton package={listing} />
//                                 </div>
//                                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
//                                     <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">{tourName}</h1>
//                                     <p className="text-white/80 text-lg line-clamp-2">{details}</p>
//                                 </div>
//                             </div>
//                         </div>

//                         {/* Quick Info & Booking - Takes 1 column */}
//                         <div className="space-y-6">
//                             {/* Price & Booking Card */}
//                             <Card className="bg-card border-border shadow-xl rounded-2xl">
//                                 <CardContent className="p-6">
//                                     <div className="text-center mb-6">
//                                         <div className="flex items-center justify-center gap-2 mb-3">
//                                             <FaBangladeshiTakaSign className="text-3xl text-primary" />
//                                             <span className="text-4xl font-bold text-foreground">{price}</span>
//                                         </div>
//                                         <p className="text-muted-foreground">All inclusive price per person</p>
//                                     </div>

//                                     <Link to={`/bookings/${id}`} className="block w-full mb-4">
//                                         <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
//                                             Book This Tour
//                                         </Button>
//                                     </Link>

//                                     <div className="text-center">
//                                         <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
//                                             <FaStar className="w-4 h-4 text-green-500" />
//                                             <span>Free cancellation 24 hours before tour</span>
//                                         </div>
//                                     </div>
//                                 </CardContent>
//                             </Card>

//                             {/* Quick Stats */}
//                             <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-border rounded-2xl">
//                                 <CardContent className="p-6">
//                                     <div className="space-y-4">
//                                         <div className="flex items-center gap-4">
//                                             <div className="bg-primary/10 p-3 rounded-xl">
//                                                 <FaMapMarkerAlt className="w-5 h-5 text-primary" />
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-muted-foreground">Destination</p>
//                                                 <p className="font-semibold text-foreground">{destination}</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-4">
//                                             <div className="bg-primary/10 p-3 rounded-xl">
//                                                 <FaClock className="w-5 h-5 text-primary" />
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-muted-foreground">Duration</p>
//                                                 <p className="font-semibold text-foreground">{duration}</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex items-center gap-4">
//                                             <div className="bg-primary/10 p-3 rounded-xl">
//                                                 <FaCalendarAlt className="w-5 h-5 text-primary" />
//                                             </div>
//                                             <div>
//                                                 <p className="text-sm text-muted-foreground">Departure</p>
//                                                 <p className="font-semibold text-foreground">
//                                                     {new Date(departureDate).toLocaleDateString()}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </CardContent>
//                             </Card>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Bento Grid Layout for Features */}
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
//                     {/* Left Column - Map Only */}
//                     <div className="space-y-6">
// <DestinationMap 
//   destination={destination} 
//   departureLocation={departureLocation} 
// />
//                     </div>

//                     {/* Middle Column - Detailed Information */}
//                     <div className="lg:col-span-2">
//                         <Card className="bg-card border-border shadow-lg rounded-2xl">
//                             <CardContent className="p-8">
//                                 <h2 className="text-3xl font-bold text-foreground mb-6">Experience Details</h2>
//                                 <div className="prose prose-lg max-w-none text-foreground">
//                                     <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
//                                         {details}
//                                     </p>
                                    
//                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//                                         <div>
//                                             <h4 className="font-semibold text-foreground text-xl mb-4 flex items-center gap-2">
//                                                 <div className="w-2 h-2 bg-primary rounded-full"></div>
//                                                 What's Included
//                                             </h4>
//                                             <ul className="space-y-3">
//                                                 {['Professional tour guide', 'Comfortable transportation', 'All entrance fees', 'Refreshments and meals', 'Photo opportunities', 'Travel insurance'].map((item, index) => (
//                                                     <li key={index} className="flex items-center gap-3 text-foreground">
//                                                         <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
//                                                         <span>{item}</span>
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                         <div>
//                                             <h4 className="font-semibold text-foreground text-xl mb-4 flex items-center gap-2">
//                                                 <div className="w-2 h-2 bg-accent rounded-full"></div>
//                                                 What to Bring
//                                             </h4>
//                                             <ul className="space-y-3">
//                                                 {['Comfortable walking shoes', 'Camera for photos', 'Weather-appropriate clothing', 'Personal medications', 'Adventure spirit!', 'Travel documents'].map((item, index) => (
//                                                     <li key={index} className="flex items-center gap-3 text-foreground">
//                                                         <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
//                                                         <span>{item}</span>
//                                                     </li>
//                                                 ))}
//                                             </ul>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </CardContent>
//                         </Card>
//                     </div>
//                 </div>

//                 {/* Bottom Bento Grid - Guide Info & Travel Checklist */}
//                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//                     {/* Guide Information */}
//                     <Card className="bg-card border-border shadow-lg rounded-2xl">
//                         <CardContent className="p-8">
//                             <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Your Expert Guide</h3>
                            
//                             <div className="text-center space-y-6">
//                                 <div className="relative inline-block">
//                                     <img
//                                         src={guidePhoto}
//                                         alt={guideName}
//                                         className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 mx-auto shadow-2xl"
//                                     />
//                                     <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
//                                         <FaUser className="w-5 h-5" />
//                                     </div>
//                                 </div>

//                                 <div>
//                                     <h4 className="text-2xl font-bold text-foreground mb-2">{guideName}</h4>
//                                     <p className="text-muted-foreground text-lg">{guideEmail}</p>
//                                     {contact && (
//                                         <p className="text-sm text-muted-foreground mt-2">Contact: {contact}</p>
//                                     )}
//                                 </div>

//                                 <div className="flex justify-center items-center gap-1 mb-4">
//                                     {renderStars()}
//                                     <span className="text-sm text-muted-foreground ml-2">5.0 (24 reviews)</span>
//                                 </div>

//                                 <div className="bg-muted/30 rounded-xl p-6">
//                                     <p className="text-foreground text-center leading-relaxed">
//                                         Certified tour guide with extensive knowledge of {destination} and its hidden gems. 
//                                         Passionate about creating unforgettable travel experiences.
//                                     </p>
//                                 </div>
//                             </div>
//                         </CardContent>
//                     </Card>

//                     {/* Travel Checklist */}
//                     <TravelChecklist package={listing} />
//                 </div>

//                 {/* Additional Information Grid */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
//                     <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-border rounded-2xl">
//                         <CardContent className="p-6 text-center">
//                             <div className="bg-primary/20 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
//                                 <FaMapMarkerAlt className="w-6 h-6 text-primary" />
//                             </div>
//                             <h4 className="font-semibold text-foreground mb-2">Departure Point</h4>
//                             <p className="text-muted-foreground">{departureLocation}</p>
//                         </CardContent>
//                     </Card>

//                     <Card className="bg-gradient-to-br from-secondary/10 to-primary/10 border-border rounded-2xl">
//                         <CardContent className="p-6 text-center">
//                             <div className="bg-primary/20 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
//                                 <FaCalendarAlt className="w-6 h-6 text-primary" />
//                             </div>
//                             <h4 className="font-semibold text-foreground mb-2">Next Departure</h4>
//                             <p className="text-muted-foreground">
//                                 {new Date(departureDate).toLocaleDateString('en-US', {
//                                     month: 'long',
//                                     day: 'numeric',
//                                     year: 'numeric'
//                                 })}
//                             </p>
//                         </CardContent>
//                     </Card>

//                     <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-border rounded-2xl">
//                         <CardContent className="p-6 text-center">
//                             <div className="bg-primary/20 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
//                                 <FaClock className="w-6 h-6 text-primary" />
//                             </div>
//                             <h4 className="font-semibold text-foreground mb-2">Tour Duration</h4>
//                             <p className="text-muted-foreground">{duration}</p>
//                         </CardContent>
//                     </Card>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Details;

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { FaCalendarAlt, FaMapMarkerAlt, FaClock, FaUser, FaStar } from 'react-icons/fa';
import { FaBangladeshiTakaSign } from 'react-icons/fa6';
import Loading from '@/Components/Loading/Loading';
import useAxiosSecure from '@/Hooks/useAxiosSecure';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import DestinationMap from '@/Components/DestinationMap';
import WishlistButton from '@/Components/WishlistButton';
import TravelChecklist from '@/Components/TravelChecklist';

const Details = () => {
    const { id } = useParams();
    const [listing, setListing] = useState(null);
    const [loading, setLoading] = useState(true);
    const axiosSecure = useAxiosSecure();

    useEffect(() => {
        axiosSecure.get(`/packages/${id}`)
            .then((res) => {
                setListing(res.data);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Error fetching package:', err);
                setLoading(false);
            });
    }, [id, axiosSecure]);

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <Loading />
            </div>
        );
    }

    if (!listing) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">😔</div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Package Not Found</h2>
                    <p className="text-muted-foreground">The tour package you're looking for doesn't exist.</p>
                    <Link to="/packages" className="btn btn-primary mt-4">
                        Browse All Packages
                    </Link>
                </div>
            </div>
        );
    }

    const { 
        tourName, 
        image, 
        duration, 
        departureDate, 
        departureLocation, 
        destination, 
        price, 
        details, 
        guidePhoto, 
        guideName, 
        guideEmail,
        contact,
        category 
    } = listing;

    const renderStars = () => {
        return Array.from({ length: 5 }, (_, i) => (
            <FaStar key={i} className="w-4 h-4 text-yellow-400" />
        ));
    };

    return (
        <div className="min-h-screen bg-background py-8">
            <div className="max-w-7xl mx-auto px-4">
                {/* Hero Section */}
                <div className="relative mb-12">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Image - Takes 2 columns */}
                        <div className="lg:col-span-2">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                                <img
                                    src={image}
                                    alt={tourName}
                                    className="w-full h-96 lg:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-6 left-6">
                                    <Badge variant="secondary" className="text-sm font-semibold">
                                        {category || 'Adventure Tour'}
                                    </Badge>
                                </div>
                                <div className="absolute top-6 right-6">
                                    <WishlistButton package={listing} />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                                    <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">{tourName}</h1>
                                    <p className="text-white/80 text-lg line-clamp-2">{details}</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Info & Booking - Takes 1 column */}
                        <div className="space-y-6">
                            {/* Price & Booking Card */}
                            <Card className="bg-card border-border shadow-xl rounded-2xl">
                                <CardContent className="p-6">
                                    <div className="text-center mb-6">
                                        <div className="flex items-center justify-center gap-2 mb-3">
                                            <FaBangladeshiTakaSign className="text-3xl text-primary" />
                                            <span className="text-4xl font-bold text-foreground">{price}</span>
                                        </div>
                                        <p className="text-muted-foreground">All inclusive price per person</p>
                                    </div>

                                    <Link to={`/bookings/${id}`} className="block w-full mb-4">
                                        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                                            Book This Tour
                                        </Button>
                                    </Link>

                                    <div className="text-center">
                                        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                                            <FaStar className="w-4 h-4 text-green-500" />
                                            <span>Free cancellation 24 hours before tour</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Quick Stats */}
                            <Card className="bg-gradient-to-br from-primary/5 to-accent/5 border-border rounded-2xl">
                                <CardContent className="p-6">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary/10 p-3 rounded-xl">
                                                <FaMapMarkerAlt className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Destination</p>
                                                <p className="font-semibold text-foreground">{destination}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary/10 p-3 rounded-xl">
                                                <FaClock className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Duration</p>
                                                <p className="font-semibold text-foreground">{duration}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="bg-primary/10 p-3 rounded-xl">
                                                <FaCalendarAlt className="w-5 h-5 text-primary" />
                                            </div>
                                            <div>
                                                <p className="text-sm text-muted-foreground">Departure</p>
                                                <p className="font-semibold text-foreground">
                                                    {new Date(departureDate).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </div>

                {/* Enhanced Bento Grid with Larger Map */}
                <div className="grid grid-cols-1 xl:grid-cols-4 gap-8 mb-12">
                    {/* Map - Takes 2 columns on XL screens */}
                    <div className="xl:col-span-2">
                        <DestinationMap 
                            destination={destination} 
                            departureLocation={departureLocation}
                            className="h-96" 
                        />
                    </div>

                    {/* Detailed Information - Takes 2 columns on XL screens */}
                    <div className="xl:col-span-2">
                        <Card className="bg-card border-border shadow-lg rounded-2xl h-full">
                            <CardContent className="p-8">
                                <h2 className="text-3xl font-bold text-foreground mb-6">Experience Details</h2>
                                <div className="prose prose-lg max-w-none text-foreground">
                                    <p className="text-lg leading-relaxed mb-8 text-muted-foreground">
                                        {details}
                                    </p>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div>
                                            <h4 className="font-semibold text-foreground text-xl mb-4 flex items-center gap-2">
                                                <div className="w-2 h-2 bg-primary rounded-full"></div>
                                                What's Included
                                            </h4>
                                            <ul className="space-y-3">
                                                {['Professional tour guide', 'Comfortable transportation', 'All entrance fees', 'Refreshments and meals', 'Photo opportunities', 'Travel insurance'].map((item, index) => (
                                                    <li key={index} className="flex items-center gap-3 text-foreground">
                                                        <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-foreground text-xl mb-4 flex items-center gap-2">
                                                <div className="w-2 h-2 bg-accent rounded-full"></div>
                                                What to Bring
                                            </h4>
                                            <ul className="space-y-3">
                                                {['Comfortable walking shoes', 'Camera for photos', 'Weather-appropriate clothing', 'Personal medications', 'Adventure spirit!', 'Travel documents'].map((item, index) => (
                                                    <li key={index} className="flex items-center gap-3 text-foreground">
                                                        <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Bottom Bento Grid - Guide Info & Travel Checklist */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Guide Information */}
                    <Card className="bg-card border-border shadow-lg rounded-2xl">
                        <CardContent className="p-8">
                            <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Your Expert Guide</h3>
                            
                            <div className="text-center space-y-6">
                                <div className="relative inline-block">
                                    <img
                                        src={guidePhoto}
                                        alt={guideName}
                                        className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 mx-auto shadow-2xl"
                                    />
                                    <div className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
                                        <FaUser className="w-5 h-5" />
                                    </div>
                                </div>

                                <div>
                                    <h4 className="text-2xl font-bold text-foreground mb-2">{guideName}</h4>
                                    <p className="text-muted-foreground text-lg">{guideEmail}</p>
                                    {contact && (
                                        <p className="text-sm text-muted-foreground mt-2">Contact: {contact}</p>
                                    )}
                                </div>

                                <div className="flex justify-center items-center gap-1 mb-4">
                                    {renderStars()}
                                    <span className="text-sm text-muted-foreground ml-2">5.0 (24 reviews)</span>
                                </div>

                                <div className="bg-muted/30 rounded-xl p-6">
                                    <p className="text-foreground text-center leading-relaxed">
                                        Certified tour guide with extensive knowledge of {destination} and its hidden gems. 
                                        Passionate about creating unforgettable travel experiences.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Travel Checklist */}
                    <TravelChecklist package={listing} />
                </div>

                {/* Additional Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                    <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-border rounded-2xl">
                        <CardContent className="p-6 text-center">
                            <div className="bg-primary/20 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                                <FaMapMarkerAlt className="w-6 h-6 text-primary" />
                            </div>
                            <h4 className="font-semibold text-foreground mb-2">Departure Point</h4>
                            <p className="text-muted-foreground">{departureLocation}</p>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-secondary/10 to-primary/10 border-border rounded-2xl">
                        <CardContent className="p-6 text-center">
                            <div className="bg-primary/20 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                                <FaCalendarAlt className="w-6 h-6 text-primary" />
                            </div>
                            <h4 className="font-semibold text-foreground mb-2">Next Departure</h4>
                            <p className="text-muted-foreground">
                                {new Date(departureDate).toLocaleDateString('en-US', {
                                    month: 'long',
                                    day: 'numeric',
                                    year: 'numeric'
                                })}
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-border rounded-2xl">
                        <CardContent className="p-6 text-center">
                            <div className="bg-primary/20 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                                <FaClock className="w-6 h-6 text-primary" />
                            </div>
                            <h4 className="font-semibold text-foreground mb-2">Tour Duration</h4>
                            <p className="text-muted-foreground">{duration}</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Details;