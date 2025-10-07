import React, { useEffect, useState } from 'react';
import "../css/Collections.css";
import picture1 from "../assets/imageCollections/1_CMT_Website_Collection_Cover_Modern-Hand-Tuft.png";
import picture2 from "../assets/imageCollections/2_CMT_Website_Collection_Cover_W-Tuft.png";
import picture3 from "../assets/imageCollections/3_CMT_Website_Collection_Cover_Wall-to-wall.png";
import picture4 from "../assets/imageCollections/4_CMT_Website_Collection_Cover_Hand-Woven.png";
import picture5 from "../assets/imageCollections/5_CMT_Website_Collection_Cover_Braided.png";
import picture6 from "../assets/imageCollections/6_CMT_Website_Collection_Cover_Outdoor.png";
import picture7 from "../assets/imageCollections/7_CMT_Website_Collection_Cover_Yacht.png";
import picture8 from "../assets/imageCollections/8_CMT_Website_Collection_Cover_Classical.png";
import LoadingPage from '../components/LoadingPage';



function Collections() {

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
                <div class='collections'>
                    <div class="sectionCollectiontop">
                        <div class="text-center">
                            <h1 class="text-uppercase">Collections</h1>
                        </div>
                        <hr />
                    </div>
                    <div class="sectionContentPage">
                        <div class="pageWrapper">
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/uceg/mobile/index.html">
                                    <picture>
                                        <video style={{ display: "none" }}></video>
                                        <img src={picture1} alt="" class="ccm-image-block img-responsive bID-1391 w-100" title="Modern Collection" />
                                    </picture>
                                </a>
                            </div>
                            {/* ------- */}
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/qdoa/mobile/index.html">
                                    <picture>
                                        <video style={{ display: "none" }}></video>
                                        <img src={picture2} alt="" class="ccm-image-block img-responsive bID-1393 w-100" title="W Tuft Collection" />
                                    </picture>
                                </a>
                            </div>
                            {/* ------ */}
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/dpec/mobile/index.html">
                                    <picture>
                                        <img src={picture3} alt="" class="ccm-image-block img-responsive bID-1395 w-100" title="CUSTOM WALL TO WALL CARPET" />
                                    </picture>
                                </a>
                            </div>
                            {/* ------ */}
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/fcka/mobile/index.html">
                                    <picture>
                                        <img src={picture4} alt="" class="ccm-image-block img-responsive bID-1397 w-100" title="HAND WOVEN CARPET" />
                                    </picture>
                                </a>
                            </div>
                            {/* ------ */}
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/vlzs/mobile/index.html">
                                    <picture>
                                        <img src={picture5} alt="" class="ccm-image-block img-responsive bID-1399 w-100" title="Braided Collection" />
                                    </picture>
                                </a>
                            </div>
                            {/* ------ */}
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/zauu/mobile/index.html">
                                    <picture>
                                        <img src={picture6} alt="" class="ccm-image-block img-responsive bID-1401 w-100" title="Outdoor Collection" />
                                    </picture>
                                </a>
                            </div>
                            {/* ----- */}
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/tdvg/mobile/index.html">
                                    <picture>
                                        <img src={picture7} alt="" class="ccm-image-block img-responsive bID-1404 w-100" title="Yacht Collection" />
                                    </picture>
                                </a>
                            </div>
                            {/* ------ */}
                            <div class="content-row">
                                <a href="https://online.anyflip.com/loiqq/otkg/mobile/index.html">
                                    <picture>
                                        <img src={picture8} alt="" class="ccm-image-block img-responsive bID-1405 w-100" title="HT Classic Collection" />
                                    </picture>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Collections