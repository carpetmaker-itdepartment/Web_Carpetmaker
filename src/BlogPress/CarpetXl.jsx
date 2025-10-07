import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import "../css/CarpetXl.css";
import LoadingPage from '../components/LoadingPage';
import carpetxl1 from "../assets/imageBlog/CarpetXL1.jpg";
import carpetxl2 from "../assets/imageBlog/CarpetXL2.jpg";
import carpetxl3 from "../assets/imageBlog/CarpetXL3.jpg";
import carpetxl4 from "../assets/imageBlog/CarpetXL4.jpg";




function CarpetXl() {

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
                            <h1>The Carpet Maker in the "Carpet XL" catalog</h1>
                        </div>
                        <div className="contentDomotex">
                            <div className="textDomotex">
                                <p>On 2<sub>nd</sub> &nbsp; February 2017 the monthly catalog of Carpet XL has been published.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgDomotex1' src={carpetxl1} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>It is a magazine written in German and English for every specialists of the carpets and rugs industry. It deals with the international news  about rug business such as upcoming fairs and innovative designs or products. It also tell stories about successful carpet designers or companies and shows examples of custom-made carpets which are as original as fashion.</p>
                                <p>If you would like to know more about it do not hesitate to visit their website: <Link to="http://www.carpet-xl.com/">www.carpet-xl.com</Link> </p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgDomotex1' src={carpetxl2} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>This catalog is one of the best reference among carpets business magazines. Production managers and executives of each flooring companies read it regularly. Carpet XL is published throughout the planet and mostly in Europe in every German-speaking countries. It celebrated its 10 years anniversary last year with this February catalog.</p>
                                <p>In this special edition The Carpet Maker's most recent and well-designed product was displayed among other famous carpet industry brands.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgDomotex2 w-100' src={carpetxl3} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>In the “Highlights” section of the magazine they were samples from different companies which have reached a next level in the high-end hand-tufted rugs manufacturing. We can list some of our partners or competitors such as Jan Kath or Tai Ping.</p>
                                <p>Have you found The Carpet Maker's one?</p>
                                <p>Here have it in bigger !</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgDomotex2 w-100' src={carpetxl4} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>This picture has been made from a wool carpet which belongs to the “Color” collection of The Carpet Maker. It is a selection of designs which play with colors mixing and color gradations in order to reproduce sight scenes from the real life. This one represents a sunset in Thailand.</p>
                                <p>This product has been exhibited to different fairs and has been quite successful with our customers.</p>
                                <p>What about you, which one do you prefer?</p>
                                <p>If you want to know more about The Carpet Maker collections, please feel free to visit our website : <Link to="/">www.thecarpetmakers.com</Link> </p>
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

export default CarpetXl