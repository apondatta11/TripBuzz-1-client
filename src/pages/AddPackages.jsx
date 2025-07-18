import React, { use } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../provider/AuthContext';
import axios from 'axios';

const AddPackages = () => {
    const { user } = use(AuthContext)
    console.log(user)

    const handleAddPackages = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newPost = Object.fromEntries(formData.entries())
        console.log(newPost);
        //pathanor age status niye ekta kahini ase,status name notun ekta property declare type dekha jak
        // send listing data to the db
        axios.post('http://localhost:3000/jobs', newPost)
            .then(res => {
                if (res.data.insertedId) {
                    Swal.fire({
                        position: "top-end",
                        icon: "success",
                        title: "Package added successfully!",
                        showConfirmButton: false,
                        timer: 1500
                    });
                    //form.reset();
                }
            })
            .catch(error => {
                console.log(error);
            })



    }
    return (
        <div>
            <div className="bg-background min-h-screen py-10 px-4">
                <div className="max-w-4xl mx-auto bg-secondary p-8 rounded-2xl shadow-lg">
                    <h2 className="text-3xl font-bold mb-6 text-center text-accent">📋 Submit Tour Package</h2>

                    <form onSubmit={handleAddPackages} className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Tour Name */}
                        <div>
                            <label className="block font-medium mb-1">Tour Name</label>
                            <input type="text" name="tourName" className="input input-bordered w-full" required />
                        </div>

                        {/* Image Upload */}
                        <div>
                            <label className="block font-medium mb-1">Tour Image</label>
                            <input type="url" name="image" className="input input-bordered w-full" placeholder="Image URL" required />
                        </div>

                        {/* Duration */}
                        <div>
                            <label className="block font-medium mb-1">Duration</label>
                            <input type="text" name="duration" className="input input-bordered w-full" placeholder="3 Days 2 Nights" required />
                        </div>

                        {/* Departure Date */}
                        <div>
                            <label className="block font-medium mb-1">Departure Date</label>
                            <input type="date" name="departureDate" className="input input-bordered w-full" required />
                        </div>

                        {/* Departure Location */}
                        <div>
                            <label className="block font-medium mb-1">Departure Location</label>
                            <input type="text" name="departureLocation" className="input input-bordered w-full" required />
                        </div>

                        {/* Destination */}
                        <div>
                            <label className="block font-medium mb-1">Destination</label>
                            <input type="text" name="destination" className="input input-bordered w-full" required />
                        </div>

                        {/* Price */}
                        <div>
                            <label className="block font-medium mb-1">Price (in BDT)</label>
                            <input type="number" name="price" className="input input-bordered w-full" required />
                        </div>

                        {/* Contact No */}
                        <div>
                            <label className="block font-medium mb-1">Contact Number</label>
                            <input type="tel" name="contact" className="input input-bordered w-full" required />
                        </div>

                        {/* Package Details - Full width */}
                        <div className="md:col-span-2">
                            <label className="block font-medium mb-1">Package Details</label>
                            <textarea name="details" rows="4" className="textarea textarea-bordered w-full" placeholder="Describe the tour package..." required />
                        </div>

                        {/* Guide Info */}
                        <div className="md:col-span-2 border-t pt-6 mt-4">
                            <h3 className="text-xl font-semibold mb-4 text-primary">👨‍💼 Guide Info (Auto-filled)</h3>

                            <div className="grid md:grid-cols-3 gap-4">
                                <input type="text" name="guideName" className="input input-bordered w-full" value={user.displayName} readOnly />
                                <input type="email" name="guideEmail" className="input input-bordered w-full" value={user.email} readOnly />
                                <input type="url" name="guidePhoto" className="input input-bordered w-full" value={user.photoURL} readOnly />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="md:col-span-2 text-center mt-6">
                            <button type="submit" className="btn bg-accent text-white hover:bg-accent/90 px-6 py-2">
                                Submit Tour Package
                            </button>
                        </div>
                    </form>
                </div>
            </div>

        </div>
    );
};

export default AddPackages;