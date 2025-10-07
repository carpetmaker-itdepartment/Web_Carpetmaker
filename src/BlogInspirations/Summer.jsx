import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LoadingPage from '../components/LoadingPage';
import summer1 from "../assets/imageBlog/summer1.png";
import summer2 from "../assets/imageBlog/summer2.png";
import summer3 from "../assets/imageBlog/summer3.png";
import summer4 from "../assets/imageBlog/summer4.png";



function Summer() {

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
                            <h1>Summer 2018 Inspiration</h1>
                        </div>
                        <div className="contentDomotex">
                            <div className='textDomotex'>
                                <p>Please have a preview showing of The Carpet Maker last inspirations for carpet designs.</p>
                                <p>As mentioned in the title these inspirations come from the summer vibes of Thailand and their side effects on the nature.
                                    While it is really hot and dry in most of the western countries, summer in Thailand is mostly characterized by heavy rains, storms and a flourishing vegetation.</p>
                                <p>Also called raining season by Thais from June to August it is the time of the year where you will not enjoy the beautiful thai beaches but rather astonishing landscapes such as green forests with many different kind of flowers or impressive hurricanes.</p>
                                <p>Let me know present you the magnificent artworks of our designer Miss Siriwan Khaymaranoisee.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling' src={summer1} alt="" />
                            </div>
                            <div className="textDomotex pt-5">
                                <p>After talking with Miss Siriwan she told me this pattern represents strong energies of water and wind mixed together to form a typhoon of colors. She also likes to imagine this design as how the soul of an extremely motivated person would look like. A burning and determined soul ready to give its maximum to reach its goals.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className=' imgUpcycling pb-5' src={summer2} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>This design might be easier to recognize for those who are fascinated by storms. Indeed this intense painting represents black and grey clouds in a sky filled up with lightning. Miss Siriwan explained to me that storms are really frequent in Thailand because of the very hot temperatures and it also always exciting to watch it.</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling pb-5' src={summer3} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>Let's move now to a calmer and more relaxing atmosphere. Storms and rain are gone and what is left is a splendid vegetation with trees full of green leaves or in this case pink leaves. The nature lovers among you would have recognized it this picture is indeed representing a cherry tree at its best season of the year. Who said only Sakura trees in Japan were worth seeing?</p>
                            </div>
                            <div className="imgDomotex">
                                <img className='imgUpcycling pb-5' src={summer4} alt="" />
                            </div>
                            <div className="textDomotex">
                                <p>To finish with the last design we will remain in a peaceful ambiance as well. Miss Siriwan illustrated here probably one of the most common but superb scenery ever, a sunrise. Who never had a sleepless night on the beach and enjoyed watching the sun rising up slowly in the horizon? If you never had. It is a thing to add to your bucket list and to do at list once in your life.</p>
                                <p>The final comment of Miss Siriwan was to say that all these inspirations are also a window to human feelings such as the determination (Soul Energy), the anger (Storm), love (Cherry Tree) and peacefulness (Sunrise).</p>
                                <p>We conclude here this article and we thank a lot Miss Siriwan for these wonderful artworks and hope to see new ones soon!</p>
                            </div>
                            <div class="date">23/08/2018</div>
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

export default Summer