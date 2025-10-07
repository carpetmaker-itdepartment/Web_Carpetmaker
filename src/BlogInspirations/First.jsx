import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import LoadingPage from '../components/LoadingPage';
import first1 from "../assets/imageBlog/first1.jpg";
import first2 from "../assets/imageBlog/first2.jpg";
import first3 from "../assets/imageBlog/first3.jpg";
import first4 from "../assets/imageBlog/first4.jpg";
import first5 from "../assets/imageBlog/first5.jpg";
import "../css/First.css";




function First() {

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
                            <h1>2019 First inspiration</h1>
                        </div>
                        <div className="contentDomotex">
                            <div className='textDomotex'>
                                <p>With this second article sharing our designers latest inspirations we will have a look at the design of Miss Warangkhana Intarapreecha, known among us as May, who worked on a new collection for Yacht carpets.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling' src={first1} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>May decided to create her designs by imagining herself through the eyes of the yacht and drew on paper what it would see during its lifetime and travels.</p>
                                <p>She then divided her Yacht collection into two opposing themes: the ocean side and the land side.</p>
                                <p>Indeed for her during its lifetime a yacht will know two different landscapes, the wide and open sea mixing the shades of blue from the water and the sky and another more stable landscape, represented by the rocky environment of brown and gray grounds where the yacht is moored.</p>
                                <p className='text-center'>Let us start by discovering the sea side of May's inspiration.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className=' imgUpcycling pb-5' src={first2} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>This picture is the one May used to inspire herself. We can notice waves splashing on the beach and making foam. Then May combined those images with her imagination in order to create the following designs.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgFirst pb-5' src={first3} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>There are three designs.</p>
                                <p>The first one represents the wave movement as well as the strong currents existing in the open sea. It is named Caspian after to the Caspian sea which is the world's largest inland sea in western Asia.</p>
                                <p>The second design was to remind May of the sand marks left on the beach after the waves recede. Its name is Bohol in reference to the Bohol or Mindanao sea located in the Philippines which is famous for its magnificent beaches.</p>
                                <p>The third design was the picture May had in her mind when she was thinking about the foam made by waves splashing against the boat. This one is named Mediterranean just like the famous sea which divides the European and African continents.</p>
                                <p className='text-center'>Let us now move to the mountain side of this Yacht collection</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling pb-5' src={first4} alt="" />
                            </div>
                            <div className="textDomotex text-center">
                                <p>Once again May took inspiration from this picture where we can see rocks and cliffs with multiple shades of colors reminding us of marble.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgFirst pb-5' src={first5} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>As a big fan of climbing May baptized her designs according to renown mountains and peaks of our planet.</p>
                                <p>The first design, Kamet, which represents the rough texture of the rock, got its name from the first peak of over 7600 meters to be climbed in the Himalaya mountain range.</p>
                                <p>Then comes Chomo, which clearly shows us the beautiful shades of colors existing in the marble and refers to the Chomo Lonzo mountain (7790m) located in the Tibetan region of China.</p>
                                <p>The last design Nanda is the splendid combination of the two previous designs in one, mixing both texture and color shades and was named according to highest mountain in India, Nanda Devi (7816m).</p>
                                <p>That's it for the first inspiration of The Carpet Maker designers. We can fairly say that 2019 is starting pretty well and we can thank May for these wonderful artworks. We hope to see them turned into full-size rugs and carpets as soon as possible.</p>
                                <p>For those who would be interested in our other Yacht collection, feel free to visit our Collections page <Link to="/Collections">(https://www.thecarpetmaker.com/collections)</Link></p>
                            </div>
                            <div class="date">09/01/2019</div>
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

export default First