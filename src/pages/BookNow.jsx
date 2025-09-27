import { useParams, useNavigate } from 'react-router';
import { useEffect, useState } from 'react';
import useAxiosSecure from '@/Hooks/useAxiosSecure';
import useAuth from '@/Hooks/useAuth';
import Swal from 'sweetalert2';
import { Button } from '@/components/ui/button';
import Loading, { BookingLoading } from '@/Components/Loading/Loading';

const BookNow = () => {
    const { id } = useParams();
    const [packageData, setPackageData] = useState(null);
    const [specialNote, setSpecialNote] = useState('');
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();

    const [date, setDate] = useState('');
    useEffect(() => {
        const timestamp = Date.now();
        const today = new Date(timestamp).toISOString().split('T')[0];
        setDate(today);
    }, []);

    useEffect(() => {
        axiosSecure.get(`/packages/${id}`)
            .then(res => setPackageData(res.data))
            .catch(err => console.error(err));
    }, [axiosSecure, id]);

    const handleBooking = () => {
        const bookingInfo = {
            packageId: id,
            tourName: packageData.tourName,
            price: packageData.price,
            userEmail: user.email,
            userName: user.displayName,
            userImage: user.photoURL,
            specialNote,
            status: 'pending',
            payment_status: 'pending',
            bookingDate: date,
        };

        axiosSecure.post('/bookings', bookingInfo)
            .then(res => {
                console.log(res.data);
                if (res.data.insertedId) {
                    return axiosSecure.patch(`/packages/${id}/increment-booking`);
                }
                throw new Error('Failed to create booking');
            })
            .then(incrementRes => {
                console.log('Booking count incremented:', incrementRes.data);

                Swal.fire({
                    title: 'Booking Confirmed!',
                    text: 'Your booking has been successfully created.',
                    icon: 'success',
                    showConfirmButton: true,
                    confirmButtonText: 'Go to My Bookings',
                    timer: 3000,
                    timerProgressBar: true,
                    didOpen: () => {
                        Swal.showLoading();
                    }
                }).then((result) => {
                    navigate('/mybookings');
                });

                // Auto-redirect after 3 seconds
                setTimeout(() => {
                    navigate('/mybookings');
                }, 3000);
            })
            .catch(err => {
                console.log(err);
                Swal.fire({
                    title: 'Error!',
                    text: 'Failed to create booking. Please try again.',
                    icon: 'error',
                    confirmButtonText: 'OK'
                });
            });
    };

    if (!packageData) return <BookingLoading></BookingLoading>
    
    const { tourName, price } = packageData;

    return (
        <div className="w-[90vw] max-w-4xl mx-auto p-8 bg-card rounded-2xl shadow-lg mt-20 border border-border">
            <h2 className="text-2xl font-bold mb-6 text-center text-accent">Confirm Your Booking</h2>

            <div className="grid grid-cols-2 gap-6">
                {/* Tour Name */}
                <div>
                    <label className="block mb-2 text-sm font-medium text-muted-foreground">
                        Tour Package Name
                    </label>
                    <input
                        type="text"
                        defaultValue={tourName}
                        readOnly
                        className="w-full p-3 rounded-lg border border-input bg-input text-foreground"
                    />
                </div>

                {/* Price */}
                <div>
                    <label className="block mb-2 text-sm font-medium text-muted-foreground">
                        Price (BDT)
                    </label>
                    <input
                        type="text"
                        defaultValue={price}
                        readOnly
                        className="w-full p-3 rounded-lg border border-input bg-input text-foreground"
                    />
                </div>

                {/* Buyer Name */}
                <div>
                    <label className="block mb-2 text-sm font-medium text-muted-foreground">
                        Buyer Name
                    </label>
                    <input
                        type="text"
                        defaultValue={user?.displayName}
                        readOnly
                        className="w-full p-3 rounded-lg border border-input bg-input text-foreground"
                    />
                </div>

                {/* Buyer Email */}
                <div>
                    <label className="block mb-2 text-sm font-medium text-muted-foreground">
                        Buyer Email
                    </label>
                    <input
                        type="email"
                        defaultValue={user?.email}
                        readOnly
                        className="w-full p-3 rounded-lg border border-input bg-input text-foreground"
                    />
                </div>

                {/* Booking Date */}
                <div>
                    <label className="block mb-2 text-sm font-medium text-muted-foreground">
                        Booking Date
                    </label>
                    <input
                        type="date"
                        value={date}
                        readOnly
                        className="w-full p-3 rounded-lg border border-input bg-input text-foreground"
                    />
                </div>

                {/* Special Notes */}
                <div className='col-span-2'>
                    <label className="block mb-3 text-sm font-medium text-muted-foreground">
                        Special Notes
                    </label>
                    <textarea
                        className="w-full p-3 rounded-2xl border border-input bg-input text-foreground text-lg"
                        rows="4"
                        value={specialNote}
                        onChange={(e) => setSpecialNote(e.target.value)}
                        placeholder="Anything we should know?"
                    ></textarea>
                </div>

                <div className="col-span-2 text-center">
                    <Button className="mt-4 w-full" onClick={handleBooking}>
                        Confirm Booking
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default BookNow;