import React, { useState, useEffect } from 'react';
import HeroBanner from '../pages/Home/HeroBanner';
import { AuthContext } from '../provider/AuthContext';
import FeaturedPackages from '../pages/Home/FeaturedPackages';
import WhyChooseUs from '../pages/Home/WhyChooseUs';
import Testimonials from '../pages/Home/Testimonials';
import PopularDestinations from '@/pages/Home/PopularDestinations';
import useAxios from '@/Hooks/useAxios';

const HomeLayout = () => {
    const { user } = React.useContext(AuthContext);
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);
    const axiosInstance = useAxios();

    useEffect(() => {
        axiosInstance.get('/packages')
            .then(response => {
                setPackages(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error('Error fetching packages:', error);
                setLoading(false);
            });
    }, [axiosInstance]);

    const featuredPackages = packages.slice(0, 6);

    return (
        <div className=''>
            <HeroBanner />
            <FeaturedPackages   
                packages={featuredPackages}
                loading={loading}
            />
            <WhyChooseUs />
            <Testimonials />
            <PopularDestinations packages={packages} />
        </div>
    );
};

export default HomeLayout;