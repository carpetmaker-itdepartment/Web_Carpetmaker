import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import LoadingPage from '../components/LoadingPage';
import imgdomotex from "../assets/imageBlog/domotex.jpg";
import imgdomotex1 from "../assets/imageBlog/domotex1.jpg";
import "../css/Domotex.css";


function Domotex() {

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
                            <h1>DOMOTEX Fair 2019</h1>
                        </div>
                        <div className="contentDomotex">
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex1' src={imgdomotex} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>To properly start the new year 2019, The Carpet Maker decided to take part to one of the biggest flooring fair in Europe, DOMOTEX.</p>
                                <p>DOMOTEX "the World of Flooring" is a big event which gathers about 38 000 visitors from more than 100 different countries. There are both professionals and amateurs who come to meet with 1400 exhibitors from 60 different countries in order to talk about floorings. Besides DOMOTEX is organizing many activities and forums in order for visitors to learn more about the floor covering market trends (innovative products, new technologies, etc)</p>
                                <p>At this occasion The Carpet Maker will present a dozen of its area rugs and wall-to-wall carpets showcase which are all manufactured either thank to the hand weaving technique or the hand tufting technique. They are being represented with new connecting creative designs and challenging colors techniques which have been developed to surprise you !!</p>
                                <p>Our stand will be held&nbsp;on the location D13/2 in the Hall 9. There will be members of our sales&nbsp;team to answer every of your questions. We are waiting for all of you with impatience and we wish you a Merry Christmas and a Happy New Year until that.&nbsp;</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex2' src={imgdomotex1} alt="" />
                            </div>
                            <div class="date">04/12/2018</div>
                        </div>
                    </div>
                    <div class="section-related-list">
                        <div className="textTitleBlogNews">
                            <h1>Latest News</h1>
                        </div>
                        <div className='flexDomotex'>
                            <div className="contentBlogListdomotex">
                                <div className="domotex">
                                    <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/3783be4dc7a8257fc7dbcc8b784f0872.jpg)" }}>
                                        <Link to="/Blog/NewsEvents/domotex" className="textDomotex">
                                            <span>Read more</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className='domotexText'>
                                    <div>
                                        <h3><Link to="/Blog/NewsEvents/domotex" className='linkDomotex' >DOMOTEX Fair 2019</Link></h3>
                                        <p className='dateContentDomotex'>04/12/2018</p>
                                    </div>
                                </div>
                            </div>
                            <div className="contentBlogListdomotex">
                                <div className="domotex">
                                    <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/2ec2854241daf63e1064bc41591c74e8.png)" }}>
                                        <Link to="/Blog/NewsEvents/milano" className="textDomotex">
                                            <span>Read more</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className='domotexText'>
                                    <div>
                                        <h3><Link to="/Blog/NewsEvents/milano" className='linkDomotex'  >The Carpet Maker at Salone del Mobile Milano</Link></h3>
                                        <p className='dateContentDomotex'>23/08/2018</p>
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

export default Domotex