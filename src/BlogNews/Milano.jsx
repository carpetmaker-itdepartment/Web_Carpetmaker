import React, { useEffect, useState } from 'react';
import "../css/Milano.css";
import { Link } from 'react-router-dom';

import image1 from "../assets/imageBlog/milano1.png";
import image2 from "../assets/imageBlog/milano2.png";
import image3 from "../assets/imageBlog/milano3.png";
import image4 from "../assets/imageBlog/milano4.png";
import image5 from "../assets/imageBlog/milano5.png";
import image6 from "../assets/imageBlog/milano6.png";
import LoadingPage from '../components/LoadingPage';



function Milano() {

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
        <div>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div>
                    <div className="sectionBlogNew">
                        <div className="textTitleBlogNews">
                            <h1>The Carpet Maker at Salone del <br /> Mobile Milano</h1>
                        </div>
                        <div className="contentDomotex">
                            <div className='textDomotex'>
                                <p>As every important carpets manufacturers in the world The Carpet Maker is taking part to many fairs during the year in order to exhibit its products to new customers.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex1 pb-5' src={image1} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>On 17<sup>th</sup> and 18<sup>th</sup> April The Carpet Maker sent its products to be displayed at Salone del Mobile in Milano.</p>
                                <p>It is one of the best fair in Europe for home furniture. It happens twice every year and the location changes as well.</p>
                                <p>A good way to travel and visit other European countries for a week end and why not bring back some nice furniture for your homes.</p>
                                <p>If you want to know more about this event, have a look on the website: <Link to="https://www.salonemilano.it/" target='_blank'>https://www.salonemilano.it/</Link>.</p>
                                <p>At this fair The Carpet Maker was displaying its products in partnership with the famous home furniture Thai brand HH with which we shared a stand.</p>
                                <p>We were located in the booth number 8 as you can see in the map below.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex2 pb-5' src={image2} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>As I mentioned before The Carpet Maker presented 3 different products at Salone del Mobile. Let us have a quick look on these products.</p>
                            </div>
                            <div className='textDomotex'>
                                <p>1</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex2 pb-5' src={image3} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>The first one is an outdoor rug baptized “Ferro” which can also be used inside the houses and fits perfectly with dining rooms. It is made from polypropylene an extremely resistant material. The color does not fade after bleaching or being exposed to the sunlight and it isn't affected by moisture or mildew which makes it ideal for outdoor.</p>
                            </div>
                            <div className='textDomotex'>
                                <p>2</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex2 pb-5' src={image4} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>The second product is a handmade carpet named “Foggy”. It is made from a 100% wool coming from New Zealand, a country famous for its high quality wool material. Wool is an excellent material because it is as soft and comfortable as water absorbent and easy to clean.</p>
                            </div>
                            <div className='textDomotex'>
                                <p>3</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex2 pb-5' src={image5} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>The last product is called “Messi”. Nothing to do with the famous soccer player except maybe its design are as sophisticated as the player skills with a ball. It is an area rug made from bamboo which is a shiny and soft material similar to silk but made from a plant instead of an insect.</p>
                                <p>You can see now how the booth looked like for those who sadly couldn't move to the fair.</p>
                                <p>It was a very nice and good-looking place and many people took part to the event.</p>
                                <p>It was like walking through a huge house with so many different rooms of different styles.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='w-100 imgDomotex2 pb-5' src={image6} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>Do not worry if you want to take part to this event and see more of our products we will keep you inform about the next one.</p>
                                <p>By that time if you desire to know more about us feel free to visit our website: <Link to="/">www.thecarpetmakers.com.</Link></p>
                                <div class="date">23/08/2018</div>
                            </div>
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
        </div>
    )
}

export default Milano