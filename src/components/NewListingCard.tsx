'use client'; // Ensure client-side rendering


import { useEffect, useState } from "react";
import Link from "next/link";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image"; // Use Next.js Image for optimized loading
import { formatNumberWithCommas } from "@/utils/priceformat";
import { Modal } from "@mantine/core";
import EnquiryModal from "./EnquiryModal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import fontawesome from "@/(icons)/fontawesome";
import { handleWhatsApp } from "@/utils/handleWhatsapp";


export default function NewListingCard({ data }: any) {
    const slides = data?.images;
    const [opened, setOpened] = useState(false);
    const [isSmallScreen, setIsSmallScreen] = useState(false);

    useEffect(() => {
        // Check screen size on mount and resize
        const checkScreenSize = () => {
            setIsSmallScreen(window.innerWidth <= 800); // Adjust to `640px` for small screens
        };
        checkScreenSize(); // Run on mount

        // Add event listener to handle window resize
        window.addEventListener("resize", checkScreenSize);

        // Cleanup event listener
        return () => window.removeEventListener("resize", checkScreenSize);
    }, []);


    const settings = {
        infinite: true,
        dots: false,
        arrows: false,
        autoplay: true, // Disable autoplay
        fade: false,     // Disable fade
        rtl: true,
        pauseOnHover: true,
        autoplaySpeed: 5000,
        mobileFirst: true,
    };

    return (
        <>
            <div className=" mx-auto lg:p-4">
                {/* <!-- Main Card Container --> */}
                <div className="flex flex-col md:flex-row dev-card lg:mb-2">
                    {/* <!-- Image Section --> */}
                    <div className="relative md:w-1/2 dev-img overflow-hidden bg-cover bg-no-repeat">
                        {isSmallScreen ?
                            (
                                <Image
                                    src={slides[0].src}
                                    alt={`Image `}
                                    width={400}
                                    height={300}
                                    style={{ objectFit: 'cover', margin: 0 }}
                                    className="transition duration-300 ease-in-out hover:scale-110"
                                />
                            )
                            : (
                                <Slider {...settings}>
                                    {slides.map((slide: any, index: number) => (
                                        <div key={index} className="image-slide2 slide overflow-hidden bg-cover bg-no-repeat">
                                            <Image priority={index === 0}
                                                src={slide.src}
                                                alt={`Image ${index + 1}`}
                                                width={600} // Adjust as needed
                                                height={300} // Adjust as needed

                                                style={{ objectFit: 'cover' }}
                                                className="transition duration-300 ease-in-out hover:scale-110"
                                            />
                                        </div>
                                    ))}
                                </Slider>
                            )}

                        <div className="absolute top-4 left-0 bg-[#16A34A] text-white font-bold px-3 py-1 ">
                            NOW LETTING
                        </div>
                    </div>

                    {/* <!-- Information Section --> */}
                    <div className="md:w-1/2 p-6 flex flex-col justify-between">
                        <div>
                            <h3 className="text-xl font-bold mb-2">{data?.title} | {data.propertyType}</h3>
                            <div className="mb-4">
                                <div className="flex items-center mb-1">
                                    <div className="w-[50px] h-[20px] mr-2 flex justify-center items-center align-middle">
                                        <Image
                                            src="https://static.wixstatic.com/media/1bb245_e078343b722e4c63a91e1e24c2da1a79~mv2.png/v1/fill/w_45,h_45,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/sqm.png"
                                            alt="Type Icon"
                                            width={25}
                                            height={20}
                                            className="w-full"
                                        />
                                    </div>
                                    <span className="font-semibold uppercase">Size: </span> <span className="ml-2">{data.acres} Acres</span>
                                </div>
                                <div className="flex items-center mb-1">
                                    <div className="w-[50px] mr-2 flex justify-center items-center">
                                        <Image
                                            src="https://static.wixstatic.com/media/1bb245_4dd010baf34e46dd99b3a4cd7f0e3cd9~mv2.png/v1/fill/w_28,h_28,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/price.png"
                                            alt="Price Icon"
                                            width={25}
                                            height={0}
                                            className="w-[50%]"
                                        />
                                    </div>

                                    <span className="font-semibold">PRICE: </span> <span className="ml-2">From Ksh. {formatNumberWithCommas(data?.price)}</span>
                                </div>
                                <div className="flex items-center mb-1">
                                    <div className="w-[50px] mr-2 flex justify-center items-center">
                                        <Image
                                            src="https://static.wixstatic.com/media/1bb245_f1d160ad1cf941e98400fae16a853eb5~mv2.png/v1/fill/w_21,h_21,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/LOCATION.png"
                                            alt="Location Icon"
                                            width={25}
                                            height={0}
                                            className="w-[50%]"
                                        />
                                    </div>
                                    <span className="font-semibold">LOCATION: </span> <span className="ml-2">{data.location.name}</span>
                                </div>
                            </div>
                            <p className="text-gray-700">
                                {data.moreInfo}
                            </p>
                        </div>
                        {/* 
                        <!-- Buttons Section --> */}
                        <div className="flex lg:hidden justify-center items-center w-full mt-2">
                            {/* <button onClick={() => setOpened(true)} className=" justify-center  px-6 py-2 border border-green-800 font-semibold w-[200px] hover:bg-green-800 hover:text-white transition-colors">
                                ENQUIRE
                            </button> */}
                            <div className="flex items-center gap-1"  >

                                <button onClick={handleWhatsApp} className="flex items-center justify-center bg-[#25D366] hover:bg-[#1ea952] text-white px-2 py-1.5 rounded-lg transition-colors duration-300 shadow-sm aspect-square" aria-label="Contact on WhatsApp">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-6 h-6 fill-white"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
                                </button>
                                <a href="tel:+254703363464" className=" h-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 px-4 py-2 rounded-lg text-sm font-bold transition-all hover:scale-105 shadow-md flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor"></path></svg>+254703363464
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
                <div className="hidden lg:flex gap-4 ">
                    {/* <button onClick={() => setOpened(true)} className="flex justify-center px-6 py-2 border border-green-800 font-semibold w-[200px] hover:bg-green-800 hover:text-white transition-colors">
                        ENQUIRE
                    </button> */}
                    <div className="flex items-center gap-1"  >

                        <button onClick={handleWhatsApp} className="flex items-center justify-center bg-[#25D366] hover:bg-[#1ea952] text-white px-2 py-1.5 rounded-lg transition-colors duration-300 shadow-sm aspect-square" aria-label="Contact on WhatsApp">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-6 h-6 fill-white"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
                        </button>
                        <a href="tel:+254703363464" className=" h-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 px-4 py-2 rounded-lg text-sm font-bold transition-all hover:scale-105 shadow-md flex items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor"></path></svg>+254703363464
                        </a>
                    </div>
                    {/* <button className="px-6 py-2 border border-black font-semibold  hover:bg-black hover:text-white transition-colors">
                        VIEW LISTING
                    </button> */}
                </div>
                <Modal
                    withCloseButton={true}
                    opened={opened} // Filter Modal state
                    onClose={() => setOpened(false)} // Close Filter Modal
                    title="Enquire about this listing"
                >
                    <EnquiryModal data={data} setOpened={setOpened} />
                </Modal>
            </div>


        </>
    )
}