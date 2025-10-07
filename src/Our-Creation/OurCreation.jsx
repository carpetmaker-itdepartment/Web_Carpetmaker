import React, { useEffect, useState } from 'react';
import "../css/OurCreation.css";
import LoadingPage from '../components/LoadingPage';



function OurCreation() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., fetching data)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // 3 seconds

        // Cleanup the timeout when component unmounts
        return () => clearTimeout(timer);
    }, []);


    return (
        <>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div className='OurCreation'>OurCreation</div>
            )}
        </>
    )
}

export default OurCreation