"use client";
import { Button, Group, Modal, Portal, Text, Transition } from '@mantine/core';
import AppointmentModal from './AppointmentModal';
import { useEffect, useState } from 'react';
import { formatNumberWithCommas } from '@/utils/priceformat';
import { useWindowScroll } from '@mantine/hooks';
import { handleWhatsApp } from '@/utils/handleWhatsapp';
import { register } from '@/utils/getStarted';

export default function CTA() {

    const [scroll, scrollTo] = useWindowScroll();
    const [isScrollingDown, setIsScrollingDown] = useState(false);
    const [lastY, setLastY] = useState(0);

    useEffect(() => {
        if (Math.abs(scroll.y - lastY) > 0) {
            setIsScrollingDown(scroll.y > lastY);
            setLastY(scroll.y);
        }
    }, [scroll.y, lastY]);

    return (
        <div className="flex">
            <Portal>
                <Transition
                    mounted={isScrollingDown}
                    transition="slide-up"
                    duration={300}
                    timingFunction="ease"
                >
                    {(styles) => (
                        <div className="fixed top-0 left-0 right-0 z-50 transition-transform duration-300 translate-y-0" style={styles} >
                            <div className="bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-lg py-2"  >
                                <div className="container mx-auto px-4"  ><div className="flex items-center justify-between gap-4"  >
                                    <div className="flex items-center gap-4"  >
                                        <div className="hidden sm:block"  >
                                            <div className="text-gray-600 font-semibold"  >Become an investor</div>

                                        </div>
                                        <div className="flex items-center gap-2 bg-yellow-100 px-3 py-1.5 rounded-lg"  >
                                            <span className="text-yellow-800 font-medium text-sm">Get in contract with us</span>

                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3"  >

                                        <button
                                            onClick={register}
                                            className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 px-4 py-2 rounded-lg text-sm font-bold transition-all hover:scale-105 shadow-md flex items-center gap-2"
                                        >
                                            Get Started
                                            <span className="text-gray-900/70">→</span>
                                        </button>
                                        <a href="tel:+254703363464" className="hidden md:flex bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all hover:scale-105 shadow-md items-center gap-2"><svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" fill="currentColor"></path></svg>+254703363464</a>
                                    </div>
                                </div>
                                </div>
                            </div>
                        </div>
                    )}

                </Transition>

            </Portal>
            <div className="fixed bottom-0 left-0 right-0 md:hidden bg-gray-100 border-t border-gray-150 shadow-lg pb-1 z-[100000]"  >
                <div className="flex items-center justify-between px-3 py-2 max-w-7xl mx-auto"  >
                    <div className="flex flex-col mr-2"  >
                        <span className="text-[#16A34A] font-bold text-xs pb-1 uppercase">Wish to get into contract with us?</span>
                        <span className="text-black font-bold text-xs leading-tight">CALL NOW FOR</span>
                        <span className="text-black font-bold text-xs leading-tight uppercase">OFFLINE enquiries</span>
                    </div>
                    <div className="flex items-center gap-1.5"  >
                        <a href="tel:+254703363464" className="flex items-center bg-[#16A34A] hover:bg-[#166534] text-white px-2 py-1.5 rounded text-lg font-bold transition-colors duration-300 shadow-sm whitespace-nowrap rounded-lg group">
                            <div className="relative animate-bounce"  ><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" className="lucide lucide-phone w-4 h-4 mr-1.5 text-white"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full animate-ping"  ></div>
                            </div>+254703363464</a>
                        <button onClick={handleWhatsApp} className="flex items-center justify-center bg-[#25D366] hover:bg-[#1ea952] text-white px-2 py-1.5 rounded-lg transition-colors duration-300 shadow-sm aspect-square" aria-label="Contact on WhatsApp">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" className="w-6 h-6 fill-white"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"></path></svg>
                        </button>
                    </div>
                </div>
            </div>

        </div>

    );
}

export function DevCTA({ currentDevelopment }: any) {
    const [opened, setOpened] = useState(false);

    return (
        <div className="flex">
            <div className="bg-gray-100 p-6  hidden lg:flex items-center justify-between w-full ">
                {/* Left Section: Property Details */}
                <div className="flex items-start space-x-8">
                    <div>
                        <Text size="xs" className="text-gray-500">&lt; {currentDevelopment?.location?.name}</Text>
                        <Text size="xl" style={{ fontWeight: 700 }} className="text-gray-900">
                            {currentDevelopment?.title}
                        </Text>
                    </div>

                    <div className="text-center">
                        <Text size="xs" className="text-gray-500">PRICES FROM</Text>
                        <Text size="lg" style={{ fontWeight: 700 }} className="text-gray-900">
                            Ksh {formatNumberWithCommas(currentDevelopment?.price)}
                        </Text>
                    </div>

                    {/* <div className="text-center">
                        <Text size="xs" className="text-gray-500">AREA FROM (SQFT)</Text>
                        <Text size="lg" style={{ fontWeight: 700 }} className="text-gray-900">747</Text>
                    </div> */}

                    <div className="text-center">
                        <Text size="xs" className="text-gray-500">AVAILABLE UNITS</Text>
                        <div className="flex items-center gap-2">
                            <Text size="lg" style={{ fontWeight: 700 }} className="text-yellow-600"> {currentDevelopment?.bedrooms}  </Text>

                        </div>

                    </div>
                </div>

                {/* Right Section: Action Buttons */}
                <Group gap="md">
                    <a href="tel:+254703363464">
                        <Button variant="outline" color="dark">
                            SALES VOICE CALL
                        </Button>
                    </a>

                    <Button variant="filled" color="dark" onClick={() => setOpened(true)}>
                        BOOK APPOINTMENT
                    </Button>
                    <Modal
                        withCloseButton={true}
                        opened={opened} // Filter Modal state
                        onClose={() => setOpened(false)} // Close Filter Modal
                        title="Get in touch"
                    >
                        <AppointmentModal setOpened={setOpened} />
                    </Modal>
                </Group>
            </div>
            <div className="fixed bottom-0 z-[998] w-[100vw] bg-white p-2">
                <div className=" flex lg:hidden px-2 justify-between top-[80vh]   ">
                    <a href="tel:+254703363464" className="text-center bg-white w-[48%] py-4 rounded-sm cursor-pointer border-[1px] border-[#232323] uppercase"> sales Voice Call</a>

                    <button className="bg-[#232323] w-[48%] py-4 rounded-sm cursor-pointer text-white uppercase" onClick={() => setOpened(true)}>    Book apointment</button>
                </div>
            </div>
        </div>

    );
}