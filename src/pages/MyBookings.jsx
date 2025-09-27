import { useState, useEffect } from 'react';
import useAxiosSecure from '@/Hooks/useAxiosSecure';
import useAuth from '@/Hooks/useAuth';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Calendar,
  MapPin,
  User,
  Phone,
  Navigation,
  MessageSquare,
  CheckCircle,
  Search,
  Filter
} from 'lucide-react';
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [packages, setPackages] = useState({});
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  // useEffect(() => {
  //   if (user && user.email) {
  //     axiosSecure.get(`/bookings?email=${user.email}`)
  //       .then(bookingsRes => {
  //         console.log('Bookings data:', bookingsRes.data);
  //         setBookings(bookingsRes.data);
  //         setFilteredBookings(bookingsRes.data);
          
  //         const packageIds = bookingsRes.data
  //           .map(booking => booking.packageId)
  //           .filter((id, index, arr) => id && arr.indexOf(id) === index);
          
  //         if (packageIds.length > 0) {
  //           return Promise.all(
  //             packageIds.map(id => 
  //               axiosSecure.get(`/packages/${id}`)
  //                 .then(res => res.data)
  //                 .catch(err => {
  //                   console.error(`Error fetching package ${id}:`, err);
  //                   return null;
  //                 })
  //             )
  //           );
  //         }
  //         return [];
  //       })
  //       .then(packagesData => {
  //         const packagesMap = {};
  //         packagesData.forEach(pkg => {
  //           if (pkg) {
  //             packagesMap[pkg._id] = pkg;
  //           }
  //         });
  //         setPackages(packagesMap);
  //         setLoading(false);
  //       })
  //       .catch(err => {
  //         console.error('Error fetching data:', err);
  //         setLoading(false);
  //       });
  //   }else {
  //   setLoading(false);}
  // }, [user, axiosSecure]);
  
  useEffect(() => {
  if (user && user.email) {
    const timer = setTimeout(() => {
      setLoading(true);
      
      axiosSecure.get(`/bookings?email=${user.email}`)
        .then(bookingsRes => {
          setBookings(bookingsRes.data);
          setFilteredBookings(bookingsRes.data);
          
          const packageIds = bookingsRes.data
            .map(booking => booking.packageId)
            .filter((id, index, arr) => id && arr.indexOf(id) === index);
          
          if (packageIds.length > 0) {
            return Promise.all(
              packageIds.map(id => 
                axiosSecure.get(`/packages/${id}`)
                  .then(res => res.data)
                  .catch(err => {
                    console.error(`Error fetching package ${id}:`, err);
                    return null;
                  })
              )
            );
          }
          return [];
        })
        .then(packagesData => {
          const packagesMap = {};
          packagesData.forEach(pkg => {
            if (pkg) {
              packagesMap[pkg._id] = pkg;
            }
          });
          setPackages(packagesMap);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error fetching data:', err);
          setLoading(false);
        });
    }, 1000);

    return () => clearTimeout(timer);
  } else {
    setLoading(false);
  }
}, [user, axiosSecure]);

  useEffect(() => {
    let result = bookings;

    if (searchTerm) {
      result = result.filter(booking =>
        booking.tourName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (packages[booking.packageId]?.destination?.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (packages[booking.packageId]?.departureLocation?.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (statusFilter !== 'all') {
      result = result.filter(booking => booking.status === statusFilter);
    }

    setFilteredBookings(result);
  }, [searchTerm, statusFilter, bookings, packages]);

  const getEnrichedBooking = (booking) => {
    const packageData = packages[booking.packageId] || {};
    return {
      ...booking,
      departureDate: packageData.departureDate || booking.departureDate,
      departureLocation: packageData.departureLocation,
      destination: packageData.destination,
      guideName: packageData.guideName,
      guideContact: packageData.contact,
      guideEmail: packageData.guideEmail,
      guidePhoto: packageData.guidePhoto,
      duration: packageData.duration
    };
  };

  const handleConfirmBooking = (bookingId) => {
    Swal.fire({
      title: 'Confirm Booking Completion',
      text: 'Are you sure you want to mark this booking as completed?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10B981',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, mark as completed!'
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.patch(`/bookings/${bookingId}`, { status: 'completed' })
          .then(() => {
            setBookings(prev => prev.map(booking =>
              booking._id === bookingId ? { ...booking, status: 'completed' } : booking
            ));
            setPackages(prev => {
              const updatedPackages = { ...prev };
              const booking = bookings.find(b => b._id === bookingId);
              if (booking && booking.packageId && updatedPackages[booking.packageId]) {
                updatedPackages[booking.packageId] = {
                  ...updatedPackages[booking.packageId],
                  status: 'completed'
                };
              }
              return updatedPackages;
            });

            Swal.fire(
              'Completed!',
              'Your booking has been marked as completed.',
              'success'
            );
          })
          .catch(err => {
            console.error('Error updating booking status:', err);
            Swal.fire(
              'Error!',
              'There was an error updating the booking status.',
              'error'
            );
          });
      }
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 min-h-[70vh]"> 
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <Skeleton className="h-10 w-64 mb-2" />
              <Skeleton className="h-4 w-80" />
            </div>
            <Skeleton className="h-8 w-32" />
          </div>

          <div className="flex gap-4 max-w-md">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-32" />
          </div>

          <Card>
            <CardHeader className="pb-3">
              <Skeleton className="h-6 w-40" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <Skeleton className="h-10 flex-1" />
                <Skeleton className="h-10 w-[180px]" />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 mb-6">
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-6 w-64" />
                    <Skeleton className="h-4 w-48" />
                  </div>
                  <Skeleton className="h-6 w-24" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                  {[...Array(4)].map((_, j) => (
                    <div key={j} className="flex items-start">
                      <Skeleton className="h-10 w-10 rounded-lg mr-3" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t">
                  <Skeleton className="h-4 w-40" />
                  <div className="flex gap-2">
                    <Skeleton className="h-9 w-28" />
                    <Skeleton className="h-9 w-40" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 min-h-[70vh]"> 
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Bookings</h1>
          <p className="text-muted-foreground mt-2">
            Manage and view all your tour bookings in one place
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm py-1.5 px-3">
            {filteredBookings.length} {filteredBookings.length === 1 ? 'Booking' : 'Bookings'}
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="all" onClick={() => setStatusFilter('all')}>
            All
          </TabsTrigger>
          <TabsTrigger value="pending" onClick={() => setStatusFilter('pending')}>
            Pending
          </TabsTrigger>
          <TabsTrigger value="completed" onClick={() => setStatusFilter('completed')}>
            Completed
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <Card className="mb-8">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Filter Bookings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search by tour, destination, or location..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <div className="flex items-center">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by status" />
                </div>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {filteredBookings.length === 0 ? (
        <Card className="min-h-[400px] flex items-center justify-center"> 
          <CardContent className="flex flex-col items-center justify-center py-12">
            <div className="rounded-full bg-muted p-4 mb-4">
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium mb-2">No bookings found</h3>
            <p className="text-muted-foreground text-center">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria.'
                : "You haven't made any bookings yet."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6">
          {filteredBookings.map((booking) => {
            const enrichedBooking = getEnrichedBooking(booking);
            
            return (
              <Card key={enrichedBooking._id} className="overflow-hidden">
                <CardHeader className="pb-3 bg-muted/30">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div>
                      <CardTitle className="text-xl">{enrichedBooking.tourName}</CardTitle>
                      <CardDescription className="flex items-center mt-1">
                        <Calendar className="h-4 w-4 mr-1" />
                        Booked on {formatDate(enrichedBooking.bookingDate)}
                      </CardDescription>
                    </div>
                    <Badge 
                      variant={enrichedBooking.status === 'completed' ? 'default' : 'secondary'} 
                      className="self-start"
                    >
                      {enrichedBooking.status === 'completed' ? 'Completed' : 'Pending'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                    <div className="flex items-start">
                      <div className="bg-primary/10 p-2 rounded-lg mr-3">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Guide</p>
                        <p className="font-semibold">{enrichedBooking.guideName || 'Not assigned'}</p>
                        {enrichedBooking.guideContact && (
                          <div className="flex items-center mt-1 text-sm text-muted-foreground">
                            <Phone className="h-3 w-3 mr-1" />
                            {enrichedBooking.guideContact}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-lg mr-3 dark:bg-blue-900/20">
                        <Navigation className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Departure</p>
                        <p className="font-semibold">{enrichedBooking.departureLocation || 'Not specified'}</p>
                        {enrichedBooking.departureDate && (
                          <div className="flex items-center mt-1 text-sm text-muted-foreground">
                            <Calendar className="h-3 w-3 mr-1" />
                            {formatDate(enrichedBooking.departureDate)}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-green-100 p-2 rounded-lg mr-3 dark:bg-green-900/20">
                        <MapPin className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Destination</p>
                        <p className="font-semibold">{enrichedBooking.destination || 'Not specified'}</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="bg-purple-100 p-2 rounded-lg mr-3 dark:bg-purple-900/20">
                        <MessageSquare className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Special Note</p>
                        <p className={enrichedBooking.specialNote ? "font-semibold" : "text-muted-foreground italic"}>
                          {enrichedBooking.specialNote || 'No special notes'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t">
                    <div className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Price: </span>
                      BDT {enrichedBooking.price}
                    </div>
                    
                    <div className="flex gap-2">
                      <Link
                        to={`/packages/${enrichedBooking.packageId}`}
                        className="btn btn-outline btn-sm border-border hover:border-primary"
                      >
                        View Package
                      </Link>
                      
                      {enrichedBooking.status !== 'completed' && (
                        <Button 
                          onClick={() => handleConfirmBooking(enrichedBooking._id)}
                          className="flex items-center gap-2"
                          variant="outline"
                        >
                          <CheckCircle className="h-4 w-4" />
                          Mark as Completed
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBookings;