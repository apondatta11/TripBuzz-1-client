// import React, { Suspense } from 'react';
// import MyBookingsList from './MyBookingsList';
// import useAuth from '../hooks/useAuth';
// import { myBookingsPromise } from '../api/bookingsApi';


// const MyBookings = () => {
//     const { user } = useAuth();
//     return (
//         <div>
//             <Suspense fallback={<div>Loading...</div>}>
//                 <MyBookingsList>
//                     myBookingsPromise={myBookingsPromise(user.email)}
//                 </MyBookingsList>
//             </Suspense>
//         </div>
//     );
// };

// export default MyBookings;
import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import { myBookingsPromise } from '../api/bookingsApi';

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      myBookingsPromise(user.email)
        .then(data => {
          setBookings(data);
          setLoading(false);
        })
        .catch(error => {
          console.error("Failed to fetch bookings", error);
          setLoading(false);
        });
    }
  }, [user?.email]);

  if (loading) {
    return <div>Loading your bookings...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>
      <ul>
        {bookings.map((booking, i) => (
          <li key={i} className="mb-2 p-4 bg-base-200 rounded">
            <strong>{booking.tour_name}</strong><br />
            Booked on: {new Date(booking.bookingDate).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyBookings;
