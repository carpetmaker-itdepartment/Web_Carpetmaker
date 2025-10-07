import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import LoadingPage from '../components/LoadingPage';



function NewsEvents() {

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
                <div className="sectionBlogNew">
                    <div className="textTitleBlogNews">
                        <h1>News & Events</h1>
                    </div>
                    <div className="contentBlogList">
                        <div className="domotex">
                            <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/3783be4dc7a8257fc7dbcc8b784f0872.jpg)" }}>
                                <Link to="domotex" className="textDomotex">
                                    <span>Read more</span>
                                </Link>
                            </div>
                        </div>
                        <div className='domotexText'>
                            <div>
                                <h3><Link to="domotex" className='linkDomotex' >DOMOTEX Fair 2019</Link></h3>
                                <p>The Carpet Maker is ready to meet all its partners and customers in DOMOTEX Fair 2019 in Hannover in Germany from 11th to 14th January. </p>
                                <div className='domotexReadMore'>
                                    <Link to="domotex" className='linkReadMoreBlog'>Read more +</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="contentBlogList">
                        <div className="domotex">
                            <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/2ec2854241daf63e1064bc41591c74e8.png)" }}>
                                <Link to="milano" className="textDomotex">
                                    <span>Read more</span>
                                </Link>
                            </div>
                        </div>
                        <div className='domotexText'>
                            <div>
                                <h3><Link to="milano" className='linkDomotex'  >The Carpet Maker at Salone del Mobile Milano</Link></h3>
                                <p>As every important carpets manufacturers in the world The Carpet Maker is taking part to many fairs during the year in order to exhibit its products to new customers.</p>
                                <div className='domotexReadMore'>
                                    <Link to="milano" className='linkReadMoreBlog'>Read more +</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default NewsEvents