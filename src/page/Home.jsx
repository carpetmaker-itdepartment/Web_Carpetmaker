import React, { useEffect, useState } from 'react';
import "../css/Home.css";
import "../css/Responsive.css";
import Carousel from 'react-bootstrap/Carousel';
import banner1 from "../assets/imageslide/Option1_1600x614px-100.jpg";
import banner2 from "../assets/imageslide/1.Head_Banner_CMT_Opening_18JAN22.jpg";
import banner3 from "../assets/imageslide/2-Head_Banner_CMT_PET_18JAN22.jpg";
import banner4 from "../assets/imageslide/4.Head_Banner_CMT_Alfresco_18JAN22.jpg";
import banner5 from "../assets/imageslide/3-Head_Banner_CMT_Upcycling_18JAN22.jpg";
import { Link } from 'react-router-dom';
import carpet from "../assets/imageHome/carpet.svg";
import pencil from "../assets/imageHome/pencil.svg";
import slide1 from "../assets/imageHome/Who_Are_We_Final_Picture_1.jpeg";
import slide2 from "../assets/imageHome/Who-Are-We_Final-Picture-2.jpg";
import slide3 from "../assets/imageHome/Rolling_Banner01.png";
import close from "../assets/imageHome/close.svg";
import slideOur1 from "../assets/imageHome/Our_Strength_Final_Picture_1.jpeg";
import slideOur2 from "../assets/imageHome/Our-Strength_Final-Picture-2.jpg";
import slideOur3 from "../assets/imageHome/Our-Strength_Final-Picture-3.jpg";
import Modal from 'react-bootstrap/Modal';
import s1 from "../assets/imageslide/s1.jpg";
import s2 from "../assets/imageslide/Structure_Bosa.jpg";
import te1 from "../assets/imageslide/te1.jpg";
import te2 from "../assets/imageslide/te2.jpg";
import te3 from "../assets/imageslide/te3.jpg";
import te4 from "../assets/imageslide/te4.jpg";
import pa1 from "../assets/imageslide/pa1.jpg";
import pa2 from "../assets/imageslide/pa2.jpg";
import pa3 from "../assets/imageslide/pa3.jpg";
import co1 from "../assets/imageslide/co1.jpg";
import co2 from "../assets/imageslide/co2.jpg";
import co3 from "../assets/imageslide/co3.jpg";
import co4 from "../assets/imageslide/co4.jpg";
import LoadingPage from '../components/LoadingPage';

// import Button from 'react-bootstrap/Button';
// import ExampleCarouselImage from 'components/ExampleCarouselImage';

function Home() {
  const [index, setIndex] = useState(0);
  const [popUpWho, setPopUpWho] = useState(false);
  const [popUpOur, setPopUpOur] = useState(false);
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   // Simulate a loading delay (e.g., fetching data)
  //   const timer = setTimeout(() => {
  //     setIsLoading(false);
  //   }, 3000); // 3 seconds

  //   // Cleanup the timeout when component unmounts
  //   return () => clearTimeout(timer);
  // }, []);

  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  const popUpWhoToggle = () => {
    setPopUpWho(!popUpWho)
  }
  const popUpWhoClose = () => setPopUpWho(false);
  const popUpOurToggle = () => setPopUpOur(!popUpOur);
  const popUpOurClose = () => setPopUpOur(false);

  // ---- popup list

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading delay (e.g., fetching data)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000); // 3 seconds

    // Cleanup the timeout when component unmounts
    return () => clearTimeout(timer);
  }, []);

 useEffect(() => {
  const elements = document.querySelectorAll(".animate-left, .animate-right");
  if (elements.length === 0) return; // ถ้าไม่มี element ให้หยุด

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // เล่นครั้งเดียว
      }
    });
  }, { threshold: 0.2 });

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}, [isLoading]); // ให้รันหลังจากโหลดเสร็จ


  return (
    <>
      {isLoading ? (
        <LoadingPage />
      ) : (
        <div className='home'>
          <section>
            <div className="slideImage">
              <Carousel fade activeIndex={index} onSelect={handleSelect}>
                <Carousel.Item>
                  <img src={banner2} alt="" />
                </Carousel.Item>
                <Carousel.Item>
                  <img src={banner3} alt="" />
                </Carousel.Item>
                <Carousel.Item>
                  <img src={banner5} alt="" />
                </Carousel.Item>
                <Carousel.Item>
                  <img src={banner4} alt="" />
                </Carousel.Item>
                <Carousel.Item>
                  <img src={banner1} alt="" />
                </Carousel.Item>
              </Carousel>
            </div>
          </section>

          {/* ################################# */}
          <section>
            <div className='contentsDetail'>
              <hr />
              <div className='contentsFlex animate-left'>
                <div className='left'>
                  <h1>“</h1>
                  <h3>We measure success by our <br /> customers' delight and our <br /> employees' quality of life</h3>
                  <h1>”</h1>
                </div>
                <div className="rigth">
                  <p>At The Carpet Maker, our greatest pride is our ability to make products to  your specific requirement thanks to the widest range of high-quality  materials including wool, silk,  bamboo. </p>
                  <br />
                  <p> And now this year we would like to introduce you to our revolutionary new  material that is made exclusively from upcycled waste plastic bottles -
                    MONSILK™ Upcycling by The Carpet Maker Thailand. The goal is to
                    transform plastic waste into newly added products through an innovative
                    approach and to conserve the beauty of the planet's oceans in a sustainable manner.
                  </p>
                  <br />
                  <p> We are leading the world in turning waste into a masterpiece. We are
                    proud to be a part of this important effort to show our desire for a
                    beautiful, clean and sustainable planet.
                  </p>
                  <br />
                  <p> Throughout our carpet journey, a commitment to continuous improvement
                    always takes priority. Our philosophy is reflected in every step.
                  </p>
                </div>
              </div>
              <div className="aboutLink animate-right">
                <div className='block-icon-item'>
                  <Link to="/OurStory/Heritage">
                    <div className='block-icon icon-image'>
                      <img src={carpet} alt="" />
                    </div>
                    <div className='blockText'>
                      <p>OUR HERITAGE</p>
                    </div>
                  </Link>
                </div>
                <div className='block-icon-item'>
                  <Link to="/OurStory/HomeWeWork">
                    <div className='block-icon icon-image'>
                      <img src={pencil} alt="" />
                    </div>
                    <div className='blockText'>
                      <p>HOW WE WORK</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* ####################################### */}
          <section>
            <div className="slideImage2 animate-right">
              <div id="carouselExample" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="3000">
                <div className="carousel-inner">
                  <div className="carousel-item active imgSliderolling">
                    <img src={slide1} className=" d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item imgSliderolling">
                    <img src={slide2} className=" d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item imgSliderolling">
                    <img src={slide3} className=" d-block w-100" alt="..." />
                  </div>
                </div>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                  <span className="carousel-control-next-icon nextIcon" aria-hidden="true"></span>
                  <span className="visually-hidden">Next</span>
                </button>
              </div>
            </div>
            {/* ------------------------------------------------------------------------------- */}

            <div className="story-detail animate-left">
              <div className="block-wrapper">
                <div className="section-content">
                  <div className="caption">
                    <div className="text">
                      <h2><strong>WHO ARE WE</strong></h2>
                    </div>
                    <div className="detail">
                      <p>The company takes pride in the craftsmen of Northeastern Thailand, <br />
                        whose expertise derives from a culture of weaving combined with <br />
                        years of training, experience and continuous improvements.</p>
                    </div>
                    <div className="linkReadMore" onClick={popUpWhoToggle}>
                      <a className="popup-link lock-scroll toggle-pop" data-pop="popup-whoweare" href="#popup-whoweare">Read More</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* ------------------------------------------------------------------------------- */}
            <div className="slideImage2 animate-right">
              <div id="carouselExample2" className="carousel slide carousel-fade">
                <div className="carousel-inner">
                  <div className="carousel-item active">
                    <img src={slideOur1} className="imgSliderolling d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item">
                    <img src={slideOur2} className="imgSliderolling d-block w-100" alt="..." />
                  </div>
                  <div className="carousel-item">
                    <img src={slideOur3} className="imgSliderolling d-block w-100" alt="..." />
                  </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample2" data-bs-slide="prev">
                  <span className="carousel-control-prev-icon nextIcon" aria-hidden="true"></span>
                  <span className="visually-hidden">Previous</span>
                </button>
              </div>
            </div>

            <div className="story-detail animate-left">
              <div className="block-wrapper">
                <div className="section-content">
                  <div className="caption">
                    <div className="text">
                      <h2><strong>OUR STRENGTH</strong></h2>
                    </div>
                    <div className="detail">
                      <p>Your imagination is limitless? Our creativity too. Any colors, <br /> any sizes, any shapes, any materials, anytime.</p>
                    </div>
                    <div className="linkReadMore" onClick={popUpOurToggle}>
                      <a className="popup-link lock-scroll toggle-pop" data-pop="popup-whoweare" href="#popup-whoweare">Read More</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ######## popup ########## */}
            {popUpWho && (
              <div className='block-popup-content section-contents'>
                <div className="popUpBorder popup-wrapper">
                  <div>
                    <div className="titleWho text-center">
                      <h2>Who are we?</h2>
                    </div>
                    <div className="content">
                      <div>
                        <p>The Carpet Maker has gained a reputation as the most reliable high-end bespoke carpet manufacturer with&nbsp;more than&nbsp;3 decades of experience.</p>
                        <p>&nbsp;</p>
                        <p>Our company started at the bottom with a few employees and even without well-known designer labels supporting us at the first we became what we are today, a 700 more employees company exporting carpets and rugs in every corner of the world. We succeed in business because each of our workers know what it means to work hard in order to achieve a common goal.</p>
                        <p>None of our designers went to some private expensive schools but they are able to make any of your ideas become concrete like nobody else.</p>
                        <p>None of our craftsmen are living in fancy houses but they grew up among carpet makers who taught them everything you need to know about the creation of carpets.</p>
                        <p>From the dyeing process of the yarn to the carving and finishing of the designs.</p>
                        <p>As result of this hard and professional work we are able to provide you high value products at reasonable prices.</p>
                        <p>We care about our brand identity and our origins not only because of its value as carpet manufacturer but also because we want all our employees to remember they are another link of the carpet makers chain which exists for hundreds of years. Only by knowing our past we can make our future even better.</p> <p>Our product range is comprehensive, incorporating dramatic contemporary and trusted traditional rug designs as well as custom made patterns for wall-to-wall carpets.</p>
                        <p>The superiority of our indoor and outdoor carpets is found in the hand tufting, machine tufting and hand weaving. The Carpet Maker has served a diverse customer base drawn from top fashion brands, residential settings, private yachts and jets, royal residences and palaces to large hotel projects.</p> <p>Throughout our carpet journey, a commitment to continuous improvement always takes priority.</p> <p>Every step is reflected in our philosophy,</p>
                        <p>
                          <b>“We measure success by our customer’s delight and our employees’ quality of life.”</b>
                        </p>
                      </div>
                    </div>
                    <div className='popup-close lock-scroll toggle-pop active'>
                      <span className='closeWho'>
                        <img onClick={popUpWhoClose} src={close} alt="" style={{ cursor: 'pointer' }} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* #################################### */}
            {popUpOur && (
              <div className='block-popup-content section-contents'>
                <div className="popUpBorder popup-wrapper">
                  <div>
                    <div className="titleWho text-center">
                      <h2>Our strength</h2>
                    </div>
                    <div className="content">
                      <div>
                        <p>At The Carpet Maker our greatest pride is our wide range of products specifically made thanks to the highest quality materials such as wool, silk, bamboo, etc…</p>
                        <p>Our main strength is our adaptability.</p>
                        <p>We can ensure you to reproduce any design, pictures or drawing you would send to us and turn it into a real carpet through the traditional hand tufted or hand woven skills of our craftsmen.</p>
                        <p>Your imagination is limitless? Our creativity too. Any colors, any sizes, any shapes, any materials, anytime.&nbsp;&nbsp; &nbsp;</p>
                        <p>No matter how sophisticated the new tufted machines are, none can match a handmade carpet about esthetic and design. Every one of them is unique. Some consider it as artworks but for us it is more than only art it is also a direct representation of our company obligation to fully satisfy our customers.</p>
                        <p>Only the most resilient natural materials, including wool, silk, linen, and bamboo, are carefully selected for all our carpets, thus assuring a product with exquisite features and world-renowned quality.&nbsp;</p>
                        <p>All of them are manufactured due to a traditional know-how coming down from generation to generation in the North-East of Thailand which is a world-renowned area for its high quality silk and its skilled craftsmanship.&nbsp;</p>
                        <p>The company takes pride in the craftsmen of Northeastern Thailand, whose expertise derives from a culture of weaving combined with years of training, experience and continuous improvements.</p> <p>They are highly skilled in line drawing, tufting and carving our carpets.<br /> Excellence is our trademark and trust is our currency.&nbsp;</p>
                      </div>
                    </div>
                    <div className='popup-close lock-scroll toggle-pop active'>
                      <span className='closeWho'>
                        <img onClick={popUpOurClose} src={close} alt="" style={{ cursor: 'pointer' }} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section >


          <section className='section-creation section mb-5'>
            <div className='block-wrapper'>
              <div className='section-content'>
                <div className='creation-topic text-desc'>
                  <div className='topic-part'>
                    <h2 className="page-title">
                      OUR CREATIONS
                    </h2>
                  </div>
                </div>
                <div className='creation-list'>
                  <div className='block-creation-list '>
                    <div className="listGrid">
                      <div className='block-item'>
                        <div className="block-image homeImage1">
                          <div className='block-text'>
                            <div className="title">Structure</div>
                            <a className='creation-link' data-toggle="modal" data-target="#modalCenterSTR"></a>
                          </div>
                        </div>
                      </div>
                      {/* --- */}
                      <div className='block-item'>
                        <div className="block-image homeImage2">
                          <div className='block-text'>
                            <div className="title">Texture</div>
                            <a className='creation-link' data-toggle="modal" data-target="#modalCenterTEX"></a>
                          </div>
                        </div>
                      </div>
                      {/* ---- */}
                      <div className='block-item'>
                        <div className="block-image homeImage3" >
                          <div className='block-text'>
                            <div className="title">Pattern</div>
                            <a className='creation-link' data-toggle="modal" data-target="#modalCenterPAT"></a>
                          </div>
                        </div>
                      </div>
                      {/* ---- */}
                      <div className='block-item' >
                        <div className="block-image homeImage4">
                          <div className='block-text'>
                            <div className="title" >Color</div>
                            <a className='creation-link' data-toggle="modal" data-target="#modalCenterCOLOR"></a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* ############## */}
          {/* <section className='section-collection section bg-white pt-5 pb-5'>
            <div className="block-wrapper ">
              <div className="section-content">
                <div className='collection-topic text-desc'>
                  <div className='topic-part'>
                    <h2 className='page-title'>
                      LATEST RELEASES
                    </h2>
                  </div>
                </div>
                <div className='collection-list list-part'>
                  <div className="img-link-block">
                    <div className='each-block'>
                      <div className='titleNew'>
                        <p>NEWS & EVENTS</p>
                      </div>
                      <div className='block-link newImg' style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/9915/4383/2578/23.jpg)" }}>
                        <Link className='newLink' to="/Blog/NewsEvents">
                          <div>
                            <p className='block-btn'>Discover</p>
                          </div>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section> */}


          {/* --------------------------------------------------------------------------------------- popup ---------------------------------------------------------------------------------------------- */}
          {/* popupSTR */}
          <div className="modal fade bgModal" id="modalCenterSTR" tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content bgModalContent">
                <div className='tltleHeader'>
                  <div>Structure</div>
                </div>
                <div className="modalBody">
                  <div id="slideimg1" className="carousel slide carousel-fade" data-ride="carousel">
                    <ol className="carousel-indicators dotSlideconcontroll">
                      <li data-target="#slideimg1" data-slide-to="0" className="active dotSlide"></li>
                      <li className='dotSlide' data-target="#slideimg1" data-slide-to="1"></li>
                    </ol>
                    <div className="carousel-inner">
                      <div className="carousel-item active">
                        <img className="d-block w-100" src={s1} alt="First slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={s2} alt="Second slide" />
                      </div>
                    </div>
                  </div>
                </div>
                <div data-dismiss="modal">
                  <span className='d-flex justify-content-center mt-5'>
                    <img src={close} alt="" style={{ cursor: 'pointer' }} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* popupTEXTURE */}
          <div className="modal fade bgModal" id="modalCenterTEX" tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content bgModalContent">
                <div className='tltleHeader'>
                  <div>Texture</div>
                </div>
                <div className="modalBody">
                  <div id="slideimg2" className="carousel slide carousel-fade" data-ride="carousel">
                    <ol className="carousel-indicators dotSlideconcontroll">
                      <li className="active dotSlide" data-target="#slideimg2" data-slide-to="0" ></li>
                      <li className='dotSlide' data-target="#slideimg2" data-slide-to="1"></li>
                      <li className='dotSlide' data-target="#slideimg2" data-slide-to="2"></li>
                      <li className='dotSlide' data-target="#slideimg2" data-slide-to="3"></li>
                    </ol>
                    <div className="carousel-inner">
                      <div className="carousel-item active">
                        <img className="d-block w-100" src={te1} alt="First slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={te2} alt="Second slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={te3} alt="Second slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={te4} alt="Second slide" />
                      </div>
                    </div>
                  </div>
                </div>
                <div data-dismiss="modal">
                  <span className='d-flex justify-content-center mt-5'>
                    <img src={close} alt="" style={{ cursor: 'pointer' }} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* popupPATTERN */}
          <div className="modal fade bgModal" id="modalCenterPAT" tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content bgModalContent">
                <div className='tltleHeader'>
                  <div>Pattern</div>
                </div>
                <div className="modalBody">
                  <div id="slideimg3" className="carousel slide carousel-fade" data-ride="carousel">
                    <ol className="carousel-indicators dotSlideconcontroll">
                      <li className="active dotSlide" data-target="#slideimg3" data-slide-to="0" ></li>
                      <li className='dotSlide' data-target="#slideimg3" data-slide-to="1"></li>
                      <li className='dotSlide' data-target="#slideimg3" data-slide-to="2"></li>
                    </ol>
                    <div className="carousel-inner">
                      <div className="carousel-item active">
                        <img className="d-block w-100" src={pa1} alt="First slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={pa2} alt="Second slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={pa3} alt="Second slide" />
                      </div>
                    </div>
                  </div>
                </div>
                <div data-dismiss="modal">
                  <span className='d-flex justify-content-center mt-5'>
                    <img src={close} alt="" style={{ cursor: 'pointer' }} />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* popupCOLOR */}
          <div className="modal fade bgModal" id="modalCenterCOLOR" tabIndex="-1" role="dialog" aria-labelledby="exampleModalCenterTitle" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content bgModalContent">
                <div className='tltleHeader'>
                  <div>Color</div>
                </div>
                <div className="modalBody">
                  <div id="slideimg4" className="carousel slide carousel-fade" data-ride="carousel">
                    <ol className="carousel-indicators dotSlideconcontroll">
                      <li className="active dotSlide" data-target="#slideimg4" data-slide-to="0" ></li>
                      <li className='dotSlide' data-target="#slideimg4" data-slide-to="1"></li>
                      <li className='dotSlide' data-target="#slideimg4" data-slide-to="2"></li>
                      <li className='dotSlide' data-target="#slideimg4" data-slide-to="3"></li>
                    </ol>
                    <div className="carousel-inner">
                      <div className="carousel-item active">
                        <img className="d-block w-100" src={co1} alt="First slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={co2} alt="Second slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={co3} alt="Second slide" />
                      </div>
                      <div className="carousel-item">
                        <img className="d-block w-100" src={co4} alt="Second slide" />
                      </div>
                    </div>
                  </div>
                </div>
                <div data-dismiss="modal">
                  <span className='d-flex justify-content-center mt-5'>
                    <img src={close} alt="" style={{ cursor: 'pointer' }} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div >
      )}
    </>
  )
}

export default Home