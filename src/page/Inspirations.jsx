import React, { useEffect, useState } from 'react'
import LoadingPage from '../components/LoadingPage';
import { Link } from 'react-router-dom';



function Inspirations() {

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
                <div>
                    <div className="sectionBlogNew">
                        <div className="textTitleBlogNews">
                            <h1>Inspirations</h1>
                        </div>
                        <div className="contentBlogList">
                            <div className="domotex">
                                <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/5f1d48b568efe7d8bde3d3a2037698d3.jpg)" }}>
                                    <Link to="upcycling" className="textDomotex">
                                        <span>Read more</span>
                                    </Link>
                                </div>
                            </div>
                            <div className='domotexText'>
                                <div>
                                    <h3><Link to="upcycling" className='linkDomotex' >Upcycling Carpet</Link></h3>
                                    <p>As an eco-friendly company The Carpet Maker decided to manufacture carpets with upcycling carpet made from plastic trash polluting the oceans. </p>
                                    <div className='domotexReadMore'>
                                        <Link to="upcycling" className='linkReadMoreBlog'>Read more +</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="contentBlogList">
                            <div className="domotex">
                                <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/32f897ef1e41cc994f2239e2fc5da098.jpg)" }}>
                                    <Link to="first" className="textDomotex">
                                        <span>Read more</span>
                                    </Link>
                                </div>
                            </div>
                            <div className='domotexText'>
                                <div>
                                    <h3><Link to="first" className='linkDomotex'  >2019 First inspiration</Link></h3>
                                    <p>The Carpet Maker designers are proud to present you their new inspirations about a future Yacht collection.</p>
                                    <div className='domotexReadMore'>
                                        <Link to="first" className='linkReadMoreBlog'>Read more +</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="contentBlogList">
                            <div className="domotex">
                                <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/9609374a7f878ebb7f98a2708e597c95.jpg)" }}>
                                    <Link to="summer" className="textDomotex">
                                        <span>Read more</span>
                                    </Link>
                                </div>
                            </div>
                            <div className='domotexText'>
                                <div>
                                    <h3><Link to="summer" className='linkDomotex'  >Summer 2018 Inspiration</Link></h3>
                                    <p>Please have a preview showing of The Carpet Maker last inspirations for carpet designs.</p>
                                    <div className='domotexReadMore'>
                                        <Link to="summer" className='linkReadMoreBlog'>Read more +</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Inspirations