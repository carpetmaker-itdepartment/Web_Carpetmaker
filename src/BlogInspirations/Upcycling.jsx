import React, { useEffect, useState } from 'react';
import "../css/Upcycling.css";
import { Link } from 'react-router-dom';
import LoadingPage from '../components/LoadingPage';
import upcycling1 from "../assets/imageBlog/upcycling1.jpg";
import upcycling2 from "../assets/imageBlog/upcycling2.jpg";
import upcycling3 from "../assets/imageBlog/upcycling3.jpg";
import upcycling4 from "../assets/imageBlog/upcycling4.jpg";
import upcycling5 from "../assets/imageBlog/upcycling5.jpg";



function Upcycling() {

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
                            <h1>Upcycling Carpet</h1>
                        </div>
                        <div className="contentDomotex">
                            <div className='textDomotex'>
                                <p>Undeniably, the innovation of plastics has played a major part in improving our quality of life and creating convenience. However, if we continue to use plastic irresponsibly like we do now, it will eventually become an immense problem that will change this world forever.</p>
                            </div>
                            <div className='textDomotex'>
                                <p>At present, there is enough plastic waste in the ocean to be lined up 400 times around the earth. Possibly, in 2050, there will even be more plastic in the sea than fish.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling' width={700} height={525} src={upcycling1} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>RISC, PTTGC and The Carpet Maker have foreseen this problem and come forward with an aim to reduce plastic waste, and become part of the Upcycling Project. The project does far more than simply recycling. Instead, it focuses on using the most advanced innovative technology to transform the clear and colorless PET plastic bottles into clean fibers. In addition to using lower processing energy, the quality of fibers are ensured to be better than normal plastic counterparts. They are then used to create more valuable and higher quality products.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className=' imgUpcycling pb-5' width={121} height={300} src={upcycling2} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>From RISC PTTGC's advanced technology combined with The Carpet Maker's expertise, meticulosity, and ground-breaking carpet making technology emerges the world's first carpet made from plastic debris.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling pb-5' width={200} height={300} src={upcycling3} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>Every Upcycling Carpet from plastic waste is endowed with uncompromised qualities, such as water repellency, flame retardancy, stain and mildew resistance. In the meantime, it maintains the feeling of softness to the touch, and upholds the exquisite craftsmanship details of The Carpet Maker's signature hand- and loom-weaving, just like that from natural fibers.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling pb-5' width={500} height={333} src={upcycling4} alt="" />
                            </div>
                            <div className="textDomotex text-center">
                                <p>Upcycling Carpet by Carpet Maker</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling pb-5' width={500} height={333} src={upcycling5} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>The Carpet Maker is proud to present a product rich with artistic and cultural heritage that has long been our signature. We want you to become part of the project that helps transform unwanted plastic waste into a beneficial product, sustainably restoring the balance of the beautiful nature back to our world.</p>
                                <p>Click for Video : <Link to="https://www.youtube.com/watch?v=1P7L0KJAYr4">UPCYCLING BY CARPET MAKER THAILAND</Link></p>
                            </div>
                            <div class="date">14/02/2020</div>
                        </div>
                    </div>
                    <div class="section-related-list">
                        <div className="textTitleBlogNews">
                            <h1>Latest News</h1>
                        </div>
                        <div className='flexUpcycling'>
                            <div className="contentBlogListdomotex">
                                <div className="domotex">
                                    <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/5f1d48b568efe7d8bde3d3a2037698d3.jpg)" }}>
                                        <Link to="/Blog/inspirations/upcycling" className="textDomotex">
                                            <span>Read more</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className='domotexText'>
                                    <div>
                                        <h3><Link to="/Blog/inspirations/upcycling" className='linkDomotex' >Upcycling Carpet</Link></h3>
                                        <p className='dateContentDomotex'>14/02/2020</p>
                                    </div>
                                </div>
                            </div>
                            <div className="contentBlogListdomotex">
                                <div className="domotex">
                                    <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/32f897ef1e41cc994f2239e2fc5da098.jpg)" }}>
                                        <Link to="/Blog/inspirations/first" className="textDomotex">
                                            <span>Read more</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className='domotexText'>
                                    <div>
                                        <h3><Link to="/Blog/inspirations/first" className='linkDomotex'  >2019 First inspiration</Link></h3>
                                        <p className='dateContentDomotex'>09/01/2019</p>
                                    </div>
                                </div>
                            </div>
                            <div className="contentBlogListdomotex">
                                <div className="domotex">
                                    <div className="domotexImg" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/9609374a7f878ebb7f98a2708e597c95.jpg)" }}>
                                        <Link to="/Blog/inspirations/summer" className="textDomotex">
                                            <span>Read more</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className='domotexText'>
                                    <div>
                                        <h3><Link to="/Blog/inspirations/summer" className='linkDomotex'  >Summer 2018 Inspiration</Link></h3>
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

export default Upcycling