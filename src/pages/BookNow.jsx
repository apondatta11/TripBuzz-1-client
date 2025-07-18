import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import useAuth from '../hooks/useAuth';
import axios from 'axios';
import Swal from 'sweetalert2';

const BookNow = () => {
    const { id } = useParams();
    // console.log(typeof tour_id);
    const { user } = useAuth();
    // console.log(tour_id, user)

    const [date, setDate] = useState('');
    useEffect(() => {
        const timestamp = Date.now();
        const today = new Date(timestamp).toISOString().split('T')[0];
        setDate(today);
    }, []);

    const [listing, setListing] = useState(null);
    
    useEffect(() => {
        fetch(`http://localhost:3000/packages/${id}`)
        .then((res) => res.json())
        .then((data) => {
            setListing(data);
        });
    }, [id]);

    console.log(listing);
    
    if (!listing) return (<div className="flex justify-center items-center h-screen">
        <span className="loading loading-ring loading-lg text-accent"></span>
    </div>)
    const {  tourName, price  } = listing;


    const handleSubmit = e => {
        e.preventDefault();
        const form = e.target;
        const specialNote = form.specialNote.value;
        // const tourName = tourName;
        // const buyerName = form.buyerName.value;
        // const buyerEmail = form.buyerEmail.value;
        const booking = {
            tour_id: id,
            buyer_email: user?.email,
            buyer_name: user?.displayName,
            tour_name: tourName,
            bookingDate: date,
            notes: specialNote,
        };

        console.log(booking);
            axios.post('http://localhost:3000/bookings', booking)
            .then(res => {
                console.log(res.data)
                if(res.data.insertedId){
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Your application has been submitted",
                        showConfirmButton: false,
                        timer: 1500
                      });
                }
            })
            .catch(error => {
                console.log(error)
            })
    }

    return (
        <div className="w-[90vw] max-w-4xl mx-auto p-8 bg-base-200 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-center text-accent">Book This Tour</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

                {/* Tour Name */}
                <div>
                    <label className="label">
                        <span className="label-text">Tour Package Name</span>
                    </label>
                    <input
                        type="text"
                        defaultValue={tourName}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Price */}
                <div>
                    <label className="label">
                        <span className="label-text">Price (BDT)</span>
                    </label>
                    <input
                        type="text"
                        defaultValue={price}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Buyer Name */}
                <div>
                    <label className="label">
                        <span className="label-text">Buyer Name</span>
                    </label>
                    <input
                        type="text"
                        defaultValue={user?.displayName}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Buyer Email */}
                <div>
                    <label className="label">
                        <span className="label-text">Buyer Email</span>
                    </label>
                    <input
                        type="email"
                        defaultValue={user?.email}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Booking Date */}
                <div>
                    <label className="label">
                        <span className="label-text">Booking Date</span>
                    </label>
                    <input
                        type="date"
                        value={date}
                        readOnly
                        className="input input-bordered w-full bg-gray-100"
                    />
                </div>

                {/* Special Note */}
                <div className="col-span-2">
                    <label className="label">
                        <span className="label-text">Special Note (optional)</span>
                    </label>
                    <textarea
                        name="specialNote"
                        className="textarea textarea-bordered w-full"
                        rows="4"
                        placeholder="Any preferences or instructions?"
                    ></textarea>
                </div>

                <div className="col-span-2 text-center">
                    <button className="btn btn-accent w-1/2 mt-4">Confirm Booking</button>
                </div>
            </form>
        </div>
    );
};

export default BookNow;