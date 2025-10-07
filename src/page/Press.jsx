import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import LoadingPage from '../components/LoadingPage';



function Press() {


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
                        <h1>PRESS</h1>
                    </div>
                    <div className="contentBlogList">
                        <div className="domotex">
                            <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/74b7e67749eb8128fc3e433742292364.png)" }}>
                                <Link to="awards" className="textDomotex">
                                    <span>Read more</span>
                                </Link>
                            </div>
                        </div>
                        <div className='domotexText'>
                            <div>
                                <h3><Link to="awards" className='linkDomotex' >The Carpet Maker P2W Awards from Prime Minister of Industry</Link></h3>
                                <p>The Carpet Maker sister brand P2W received an Awards from Thailand Prime Minister of Industry.</p>
                                <div className='domotexReadMore'>
                                    <Link to="awards" className='linkReadMoreBlog'>Read more +</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="contentBlogList">
                        <div className="domotex">
                            <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/b2dd3de5cc72707991a34453afe19d20.jpg)" }}>
                                <Link to="carpetxl" className="textDomotex">
                                    <span>Read more</span>
                                </Link>
                            </div>
                        </div>
                        <div className='domotexText'>
                            <div>
                                <h3><Link to="carpetxl" className='linkDomotex'  >The Carpet Maker in the "Carpet XL" catalog</Link></h3>
                                <p>On 2nd February 2017 the monthly catalog of Carpet XL has been published.</p>
                                <div className='domotexReadMore'>
                                    <Link to="carpetxl" className='linkReadMoreBlog'>Read more +</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Press