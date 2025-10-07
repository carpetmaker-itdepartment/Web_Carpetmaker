import React, { useEffect, useState } from 'react'
import LoadingPage from '../components/LoadingPage';
import "../css/Blog.css";
import { Link, Route, Routes } from 'react-router-dom';
import ins from "../assets/imageBlog/Inspirations.jpg";
import news from "../assets/imageBlog/newEvent.jpg";
import Inspirations from './Inspirations';
import NewsEvents from './NewsEvents';
import Press from './Press';
import Domotex from '../BlogNews/Domotex';
import Milano from '../BlogNews/Milano';
import Upcycling from '../BlogInspirations/Upcycling';
import First from '../BlogInspirations/First';
import Summer from '../BlogInspirations/Summer';
import Awards from '../BlogPress/Awards';
import CarpetXl from '../BlogPress/CarpetXl';


function Blog() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., fetching data)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // 3 seconds

        // Cleanup the timeout when component unmounts
        return () => clearTimeout(timer);
    }, []);

    // const [selectedOption, setSelectedOption] = useState('');

    // const handleOptionClick = (option) => {
    //     setSelectedOption(option);
    // };



    return (
        <div>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div className='blog'>
                    <section className='section-blog'>
                        <div>
                            <div className="sectionBlogTitle">
                                <div className="textTitleBlog">
                                    <h1 className='text-center'>BLOG</h1>
                                </div>
                            </div>
                            <div className="sectionBlogNavList">
                                <div>
                                    <div className="blogPageList">
                                        <div className="blogGridList">
                                            <div className="blogItem">
                                                <div class="block-imageBlog" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/4429e57f34d92b65947339616ba4006d.jpg)" }}>
                                                    <div class="block-textBlog">
                                                        <div class="titleBlog">
                                                            <div>Inspirations</div>
                                                        </div>
                                                    </div>
                                                    <Link to="inspirations" class="link-overlay"></Link>
                                                </div>
                                            </div>
                                            {/* --- */}
                                            <div className="blogItem">
                                                <div class="block-imageBlog" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/fd94168d616dea37d3e1124530b7b320.jpg)" }}>
                                                    <div class="block-textBlog">
                                                        <div class="titleBlog">
                                                            <div>News & Events</div>
                                                        </div>
                                                    </div>
                                                    <Link to="NewsEvents" class="link-overlay"></Link>
                                                </div>
                                            </div>
                                            {/* --- */}
                                            <div className="blogItem">
                                                <div class="block-imageBlog" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/cache/thumbnails/2fc73fa96f6854ffeca01c6b48990321.jpg)" }}>
                                                    <div class="block-textBlog">
                                                        <div class="titleBlog">
                                                            <div>Press</div>
                                                        </div>
                                                    </div>
                                                    <Link to="Press" class="link-overlay"></Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <hr />
                                    <div>
                                        <Routes>
                                            <Route path='inspirations' element={<Inspirations />} />
                                            <Route path='NewsEvents' element={<NewsEvents />} />
                                            <Route path='Press' element={<Press />} />
                                            <Route path='NewsEvents/domotex' element={<Domotex />} />
                                            <Route path='NewsEvents/milano' element={<Milano />} />
                                            <Route path='inspirations/upcycling' element={<Upcycling />} />
                                            <Route path='inspirations/first' element={<First />} />
                                            <Route path='inspirations/summer' element={<Summer />} />
                                            <Route path='Press/awards' element={<Awards />} />
                                            <Route path='Press/carpetxl' element={<CarpetXl />} />
                                        </Routes>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </div>
    )
}

export default Blog