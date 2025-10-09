import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './page/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomeWeWork from './Our-Story/HomeWeWork'
import OurStory from './Our-Story/OurStory'
import Heritage from './Our-Story/Heritage'
import Projects from './Our-Story/Projects'
import HallOfFame from './Our-Story/HallOfFame'
import AboutUs from './Our-Story/AboutUs'
import OurInnovation from './Our-Innovation/OurInnovation'
import Monsilk from './Our-Innovation/Monsilk'
import Alfresco from './Our-Innovation/Alfresco'
import Qvira from './Our-Innovation/Qvira'
import OurCreation from './Our-Creation/OurCreation'
import Techniques from './Our-Creation/Techniques'
import Materials from './Our-Creation/Materials'
import Collections from './Collections/Collections'
import Events from './Events/Events'
import ContactUs from './ContactUs/ContactUs'
import { useEffect, useState } from 'react'
import LoadingPage from './components/LoadingPage'
import Blog from './page/Blog'
import Inspirations from './page/Inspirations'
import NewsEvents from './page/NewsEvents'
import Press from './page/Press'
import Domotex from './BlogNews/Domotex'
import Milano from './BlogNews/Milano'
import Upcycling from './BlogInspirations/Upcycling'
import First from './BlogInspirations/First'
import Summer from './BlogInspirations/Summer'
import Awards from './BlogPress/Awards'
import CarpetXl from './BlogPress/CarpetXl';
import "./assets/fonts/CSPraJad v2.otf";
import ArchitectExpo from './Events/ArchitectExpo'
import Isancreativefestival from './Events/Isancreativefestival'
import Communitysupport from './Events/Communitysupport'
import Educational from './Events/Educational'
import Donation from './Events/Donation'
// import SlideBar from './components/SlideBar'



function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate a loading delay (e.g., fetching data)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // 3 seconds

    // Cleanup the timeout when component unmounts
    return () => clearTimeout(timer);
  }, []);


  return (
    <>
      {isLoading ? (
        <LoadingPage />
      ) : (
        <BrowserRouter>
          <Navbar />
          {/* <SlideBar /> */}
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/OurStory' element={<OurStory />} />
            <Route path='/OurStory/Heritage' element={<Heritage />} />
            <Route path='/OurStory/Projects' element={<Projects />} />
            <Route path='/OurStory/Halloffame' element={<HallOfFame />} />
            <Route path='/OurStory/AboutUs' element={<AboutUs />} />
            <Route path='/OurStory/HomeWeWork' element={<HomeWeWork />} />


            <Route path='/OurInnovation' element={<OurInnovation />} />
            <Route path='/OurInnovation/Monsilk' element={<Monsilk />} />
            <Route path='/OurInnovation/Alfresco' element={<Alfresco />} />
            <Route path='/OurInnovation/Qvira' element={<Qvira />} />

            <Route path='/OurCreation' element={<OurCreation />} />
            <Route path='/OurCreation/Techniques' element={<Techniques />} />
            <Route path='/OurCreation/Materials' element={<Materials />} />

            <Route path='/Collections' element={<Collections />} />

            <Route path='/Events' element={<Events />} />
            <Route path='/Events/ArchitectExpo' element={<ArchitectExpo/>}/>
            <Route path='/Events/Isancreativefestival' element={<Isancreativefestival/>}/>
            <Route path='/Events/Csr&collabration/Communitysupport' element={<Communitysupport/>}/>
            <Route path='/Events/Csr&collabration/Educationalinstitute' element={<Educational/>}/>
            <Route path='/Events/Csr&collabration/Donation' element={<Donation/>}/>


            <Route path='/ContactUs' element={<ContactUs />} />

            <Route path='Blog' element={<Blog />}>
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
            </Route>
          </Routes>
          <Footer />
        </BrowserRouter>
      )}
    </>
  )
}

export default App
