import React, { useEffect, useState } from 'react';
// import { AuthContext } from '../provider/AuthContext';
import { Link, useParams } from 'react-router';

const Details = () => {
    // const { user } = use(AuthContext);
    const { id } = useParams();
    const [listing, setListing] = useState(null);
    //   const [error, setError] = useState('');

    useEffect(() => {
        fetch(`http://localhost:3000/packages/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setListing(data);
            });
    }, [id]);

    // console.log(listing);

    if (!listing) return (<div className="flex justify-center items-center h-screen">
        <span className="loading loading-ring loading-lg text-accent"></span>
    </div>)
    const {_id, tourName, duration, departureDate, departureLocation, destination, price, details,guidePhoto, guideName, guideEmail } = listing;

    return (
        <div className='w-[90vw] mx-auto p-8 rounded-2xl '>
            <h1 className='text-4xl font-bold mb-6 text-center'>Package Details</h1>
            <div className="card  shadow-sm bg-secondary p-6 rounded-lg flex flex-col gap-6 ">
                <div className='flex justify-center items-center'>
                    {/* <img src={image} alt={listing.tourName} /> */}
                    <img src="https://i.ibb.co/mCk4Nj3n/photo-1549300461-11c5b94e8855.jpg" className='rounded-lg ' alt="" />
                </div >
                <div className='flex flex-col gap-2 text-center'>
                    <h2 className="text-4xl font-extrabold">{tourName}</h2>
                    <p className='text-lg font-bold'>{details}</p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-5 gap-14'>
                    <div className='col-span-3 flex flex-col bg-neutral rounded-lg  sm:flex-row '>
                        <div className='flex flex-col gap-3  p-4 '>
                            <p>Destination: {destination}</p>
                            <p>Departure Location: {departureLocation}</p>
                            <p>Departure Date: {departureDate}</p>
                        </div>
                        <div className='flex flex-col gap-3  p-4 '>
                            <p>Duration: {duration}</p>
                            <p>Price: ${price}</p>
                            <p>Booked for times.So Hurry up ,otherwise u'll surely regret!!</p>
                        </div>
                    </div>

                    <div className='col-span-2 flex flex-col gap-3 bg-neutral p-4 rounded-lg'>
                        <div className='flex justify-center items-center '>
                            <img src={guidePhoto} alt={guideName} className='rounded-3xl ' />
                            {/* <img src="https://i.ibb.co/2VK2sqn/73628841007-1767422-1195-b-2.webp"  className='rounded-3xl object-contain' alt="" /> */}
                        </div>
                        <div className='flex flex-col gap-2 text-center'>
                            <p>Guide Name: {guideName}</p>
                            <p>Guide Email: {guideEmail}</p>
                        </div>
                    </div>
                </div>
            <Link to={`/bookings/${_id}`}>
                <button className='btn btn-block btn-primary'>Book Now</button>
            </Link>
            </div>

        </div>
    );
};

export default Details;