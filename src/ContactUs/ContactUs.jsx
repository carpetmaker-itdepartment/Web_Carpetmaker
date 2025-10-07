import { useEffect, useState } from 'react';
import "../css/ContactUs.css";
import LoadingPage from '../components/LoadingPage';
import axios from 'axios';
import qrcode from "../assets/image/qr-codevoid.png";
// import ContactEmail from './ContactEmail';


function ContactUs() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., fetching data)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // 3 seconds

        // Cleanup the timeout when component unmounts
        return () => clearTimeout(timer);
    }, []);

    const [selectedOption, setSelectedOption] = useState('login');

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };


    // console.log(sendMail)

    // const onSubmit = async (event) => {
    //     event.preventDefault();
    //     const formData = new FormData(event.target);

    //     formData.append("access_key", "0a77e242-7a6c-4299-8c81-5bb289b641e2");

    //     const object = Object.fromEntries(formData);
    //     const json = JSON.stringify(object);

    //     const res = await fetch("https://api.web3forms.com/submit", {
    //         method: "POST",
    //         headers: {
    //             "Content-Type": "application/json",
    //             Accept: "application/json"
    //         },
    //         body: json
    //     }).then((res) => res.json());

    //     if (res.success) {
    //         console.log("Success", res);
    //     }
    // };


    const [email, setEmail] = useState();
    const [name, setName] = useState();
    const [message, setMessage] = useState();
    // const [image, setImage] = useState();

    const sendMail = () => {
        axios
            .get("http://localhost:194/", {
                params: {
                    email,
                    name,
                    message,
                },
            })
            .then(() => {
                console.log("success")
            })
            .catch(() => {
                console.log("fail")
            })
    }

    return (
        <>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div className='contact'>
                    <div className='section-form section'>
                        <div className="block-wrapper">
                            <div className="section-content">
                                <div className='form-topic text-desc text-center'>
                                    <div className="topic-part">
                                        <div className='ccm-custom-style-container ccm-custom-style-formtopicarea-950' style={{ maxWidth: "1150px", margin: "auto" }}>
                                            <h1>CONTACT US</h1>
                                            <p>We are committed to provide the best answer to respond to your requirements.<br /> Please fill out the form below and our team will get in touch shortly to learn about your project.</p>
                                            <p>We eager to jump start a project with you whether it would be for creating high quality bespoke rugs from your imagination or finding carpet mill to produce your new collections.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='section-info section'>
                        <div className='block-wrapper'>
                            <div className='section-content'>
                                <div className="form-detailMap">
                                    <div className='sectionMap'>
                                        <div className='mapleft'>
                                            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15334.811572258996!2d102.6461897!3d16.0809002!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3118836a3dd26349%3A0x4899b48b27570ba8!2sThe%20Carpet%20Maker%20(Thailand)%20co.%2Cltd.!5e0!3m2!1sen!2sth!4v1699328369150!5m2!1sen!2sth" width="100%" height="500" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                                        </div>
                                        <div className='mapright'>
                                            <div className="">
                                                <div className="">
                                                    <div className="">
                                                        <div>
                                                            <a href="https://www.google.co.th/maps/place/The+Carpet+Maker/@16.0809002,102.6461897,15z/data=!4m2!3m1!1s0x0:0x4899b48b27570ba8?sa=X&amp;ved=2ahUKEwjmk8aEwpbdAhVJsI8KHf5iDdQQ_BIwDnoECAoQCw">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="gray" className="bi bi-geo-alt-fill my-4" viewBox="0 0 16 16">
                                                                    <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10m0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6" />
                                                                </svg>
                                                                <p><strong>CARPET MAKER (THAILAND) CO., LTD</strong><br />194 Moo 1, Jangsanit Road, Muang Phia, Ban Phai District, <br /> Khon Kaen 40110, Thailand</p>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="">
                                                <div className="">
                                                    <div className="">
                                                        <div>
                                                            <a href="tel:+6643286173">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="gray" className="bi bi-phone my-4" viewBox="0 0 16 16">
                                                                    <path d="M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z" />
                                                                    <path d="M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2" />
                                                                </svg>
                                                                <p className=' mb-0'>Tel: +66 99 684 2838</p>
                                                                {/* <p className=' mb-0'>+66 65 964 7441</p> */}
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="">
                                                <div className="">
                                                    <div className="">
                                                        <div>
                                                            <a href="mailto:connect@carpetmaker.co.th">
                                                                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="gray" className="bi bi-envelope my-4" viewBox="0 0 16 16">
                                                                    <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1zm13 2.383-4.708 2.825L15 11.105zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z" />
                                                                </svg>
                                                                <p>Email: connect@carpetmaker.co.th</p>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="">
                                                <div className="">
                                                    <div className="">
                                                        <div className='whist'>
                                                            <a href="https://docs.google.com/forms/d/e/1FAIpQLSf-WrA3H2mTSVLxNBUBix52suxwOwPIegs9EXllPJ2yUJOfGw/viewform?usp=dialog" target='_blank'>
                                                                <img src={qrcode} alt="" width={80} height={80} />
                                                                <p>Whistleblower</p>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>


                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <ContactEmail /> */}
                </div>
            )}
        </>
    )
}

export default ContactUs