import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingPage from '../components/LoadingPage';
import awards1 from "../assets/imageBlog/awards1.jpg";
import awards2 from "../assets/imageBlog/awards2.jpg";
import awards3 from "../assets/imageBlog/awards3.jpg";



function Awards() {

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
                            <h1>The Carpet Maker P2W Awards from <br /> Prime Minister of Industry</h1>
                        </div>
                        <div className="contentDomotex">
                            <div className="textDomotex">
                                <p>On Thursday 20<sub>th</sub> December the Industry Award 2018 ceremony was held in Bangkok, hosted by both the Thai Government House and the Ministry of Industry.</p>
                                <p>This was an occasion to recognize some of the best Small and Medium Enterprises (SME) of Thailand for their excellent standards. The Prime Minister Gen Prayut Chan-ocha himself presided over the awards ceremony.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgDomotex1' width={281} height={400} src={awards1} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>At this event P2W, a sister company of The Carpet Maker had been selected to receive the prestigious award.</p>
                                <p>This trophy was offered to the SMEs according to 4 important criteria:</p>
                                <ul>
                                    <li>representing the role of entrepreneurs and creative leadership</li>
                                    <li>managing product development</li>
                                    <li>working on research and development</li>
                                    <li>producing outstanding work</li>
                                </ul>
                                <p>It is then with a huge pride P2W received the Industry Award 2018 as a symbol of a hard working year where progress and competitiveness were the main keywords.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgDomotex2' width={300} height={300} src={awards2} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>Besides, each of the 11 SMEs which received the trophy also got the chance to get a full page in the Industry Award 2018 catalog to present each one of them and some of their best work.</p>
                                <p>As first on the list P2W is being presented on the page 107 of the catalog for those who are interested in having a detailed look.</p>
                                <p>A copy of the page is shown below.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgDomotex2 w-100' src={awards3} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>We can conclude this article by thanking Mr Soonthorn Kraitrakul, the owner of P2W and The Carpet Maker as well as every worker and employee of the company whose hard work has been acknowledged through this award.</p>
                                <p>There is no better way to finish a business year and to cheer up everyone for the incoming one.</p>
                            </div>
                            <div class="date">11/01/2019</div>
                        </div>
                    </div>
                    <div class="section-related-list">
                        <div className="textTitleBlogNews">
                            <h1>Latest News</h1>
                        </div>
                        <div className='flexDomotex'>
                            <div className="contentBlogListdomotex">
                                <div className="domotex">
                                    <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/74b7e67749eb8128fc3e433742292364.png)" }}>
                                        <Link to="/Blog/Press/awards" className="textDomotex">
                                            <span>Read more</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className='domotexText'>
                                    <div>
                                        <h3><Link to="/Blog/Press/awards" className='linkDomotex' >The Carpet Maker P2W Awards from Prime Minister of Industry</Link></h3>
                                        <p className='dateContentDomotex'>11/01/2019</p>
                                    </div>
                                </div>
                            </div>
                            <div className="contentBlogListdomotex">
                                <div className="domotex">
                                    <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/b2dd3de5cc72707991a34453afe19d20.jpg)" }}>
                                        <Link to="/Blog/Press/carpetxl" className="textDomotex">
                                            <span>Read more</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className='domotexText'>
                                    <div>
                                        <h3><Link to="/Blog/Press/carpetxl" className='linkDomotex'  >The Carpet Maker in the "Carpet XL" catalog</Link></h3>
                                        <p className='dateContentDomotex'>24/08/2018</p>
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

export default Awards