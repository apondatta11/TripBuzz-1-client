import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';

const AllPackages = () => {
    const [packages, setpackages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:3000/packages')
            .then(res => res.json())
            .then(data => {
                setpackages(data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching packages:', error);
                setLoading(false);
            });
    }, []);
    return (
        <div className="p-8 w-[90vw] mx-auto">
            <h1 className="text-4xl font-bold mb-6 text-center">Take a look at our Packages</h1>

            {loading ? (
                <div className="flex justify-center items-center h-screen">
                    <span className="loading loading-ring loading-lg text-accent"></span>
                </div>
            ) : (
                <div className="overflow-x-auto shadow-xl rounded-lg border border-accent grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {
                        packages.map((pkg) => (
                            <div className="card bg-base-100 shadow-sm">
                                <figure>
                                    <img
                                        src={pkg.image}
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">{pkg.tourName}</h2>
                                    <p>{pkg.description}</p>
                                    <div className="card-actions justify-end">
                                        <Link to={`/packages/${pkg._id}`}><button className="btn btn-primary">View Details</button></Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            )}
        </div>
    );
};

export default AllPackages;