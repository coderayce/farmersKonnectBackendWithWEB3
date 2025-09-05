'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Title } from '@mantine/core'
import useIntersectionObserver from '@/hooks/useIntersectionObserver'
import Footer from '@/components/footer'
import { register } from '@/utils/getStarted'
import SoilTesting from './SoilTesting'

export default function Shell() {

    const fadeLeftRef = useIntersectionObserver({ threshold: 0.1 });
    const fadeRightRef = useIntersectionObserver({ threshold: 0.1 });


    return (
        <div className="min-h-screen bg-white flex justify-center flex-col overflow-x-hidden">

            {/* Hero Section */}
            <div className="relative h-[50vh] md:h-[50vh] lg:h-[60vh] w-full mx-auto bg-white">
                <div className="overflow-hidden rounded-b-[50px] lg:rounded-b-[100px] bg-white bg-cover bg-no-repeat w-full h-full">
                    <Image
                        src="/images/sunflower-field2.jpg"
                        fill
                        className="object-cover transition duration-300 ease-in-out rounded-b-[50px] lg:rounded-b-[100px]"
                        alt="Farmers in field"
                    />
                </div>
                <div className="absolute inset-0 bg-black/40 rounded-b-[50px] lg:rounded-b-[100px]" />
                <div className="absolute bottom-2 left-4 lg:bottom-10 lg:left-20 text-white">
                    <div className="flex flex-col items-left p-[20px]">
                        <div className="flex items-center gap-2 text-sm ">
                            <Link href="/" className="hover:underline">FARMERS' KONNECT | HOME</Link>
                            <span>›</span>
                            <span className="text-green-400 hidden md:flex">CONTRACT FARMING</span>
                        </div>
                        <Title order={1} component="div" className="hidden md:flex"> <span className="text-white ">CONTRACT FARMING</span></Title>
                        <Title order={2} component="div" className="flex md:hidden"> <span className="text-white ">CONTRACT FARMING</span></Title>

                    </div>
                </div>
            </div>


            {/* Main Content */}
            <div className='container mx-auto px-6 flex flex-col justify-center'>
                <div className="flex w-full justify-center my-0 py-0 lg:h-[150px]">
                    <div className="py-4 lg:pt-8 flex flex-col w-[90%] md:w-[80%] lg:flex-row justify-center md:justify-between gap-2">
                        <div className="hidden lg:flex flex-col text-center lg:text-left lg:ml-[100px] ">
                            {/* <Title order={4} className="text-lg font-bold ">WHAT WE OFFER</Title> */}
                            <Title order={1} className="text-3xl font-bold  text-green-900 fade-left lg:py-4" ref={fadeLeftRef}>CONTRACT FARMING</Title>
                        </div>
                        <div className="flex items-right">
                            <p className="text-gray-900 text-bold max-w-xl mx-auto fade-right" ref={fadeRightRef}>
                                CANOLA OIL CONTRACT FARMING
                                At Farmers' Konnect, we’re committed to revolutionizing agriculture by bridging the gap
                                between farmers, inputs, support and markets through our innovative Contract Farming
                                Module.
                                Our approach is designed to ensure that farmers reap the full benefits of their hard
                                work while providing buyers with a consistent supply of premium raw materials.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="my-8">
                    <h2 className="text-2xl font-bold text-green-800 mb-4">Why Do Contract Farming with Us?</h2>
                    <p className="text-gray-700  mb-6">
                        Contract farming offers a win-win solution for all involved. Farmers gain access to
                        guaranteed markets, expert support, and essential resources, while buyers secure a
                        reliable source of high-quality canola. Here’s how Farmers' Konnect makes this a reality:
                    </p>
                    <div className="relative h-96 w-full mb-6">
                        <Image
                            src="/images/sunflower-field.jpg"
                            fill
                            className="object-cover rounded-sm"
                            alt="Canola Field"
                        />
                    </div>
                    <h3 className="text-xl font-bold text-green-700 mb-4">Our Approach</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <div>
                            <h4 className=" font-semibold text-green-600 mb-2">1. Strategic Partnerships</h4>
                            <p className="text-gray-700">
                                We collaborate with top-tier buyers, including processors, exporters, and retailers, to
                                secure long-term contracts that align with our farmers' capabilities and production
                                goals.
                            </p>
                            {/* <div className="relative h-48 w-full mt-4">
                            
                        </div> */}
                        </div>
                        <div>
                            <h4 className=" font-semibold text-green-600 mb-2">2. Empowering Farmers</h4>
                            <p className="text-gray-700">
                                Our commitment to farmers starts with comprehensive training in Good Agricultural
                                Practices (GAP). We provide the knowledge, tools, and continuous support needed to
                                produce canola that meets the highest standards. We also facilitate access to quality
                                inputs—seeds, fertilizers, and pesticides—often on credit, easing the financial burden
                                and ensuring that farmers can focus on what they do best: growing.
                            </p>
                            {/* <div className="relative h-48 w-full mt-4">
                            
                        </div> */}
                        </div>
                        <div>
                            <h4 className=" font-semibold text-green-600 mb-2">3. Clear, Fair Contracts</h4>
                            <p className="text-gray-700">
                                Every farmer enters into a clear, legally binding agreement that outlines
                                expectations, from quality and quantity to price and delivery timelines. These contracts
                                are designed to protect farmers while ensuring that buyers receive exactly what they
                                need.
                            </p>
                            {/* <div className="relative h-48 w-full mt-4">
                            
                        </div> */}
                        </div>
                        <div>
                            <h4 className=" font-semibold text-green-600 mb-2">4. Ongoing Support and Monitoring</h4>
                            <p className="text-gray-700">
                                We don’t just set up the contract and walk away. Farmers' Konnect offers ongoing
                                support throughout the growing season, with regular farm visits, problem-solving, and
                                technical advice. Our team is dedicated to helping farmers succeed.
                            </p>
                            {/* <div className="relative h-48 w-full mt-4">
                            
                        </div> */}
                        </div>
                        <div>
                            <h4 className=" font-semibold text-green-600 mb-2">5. Efficient Logistics and Marketing</h4>
                            <p className="text-gray-700">
                                Once the crop is ready, we take care of the rest. Our logistics team ensures that the
                                harvested canola is collected, packaged, and transported efficiently, minimizing losses
                                and maintaining quality. We also handle the marketing, ensuring that farmers get the
                                best possible return.
                            </p>
                            <div className="relative h-64 w-full mt-4">
                                <Image
                                    src="/images/landpreparation.jpg"
                                    fill
                                    className="object-cover rounded-sm"
                                    alt="Canola Field"
                                />
                            </div>
                        </div>
                    </div>
                    <SoilTesting />
                    <div className="my-6">
                        <h2 className="text-2xl font-bold text-green-800 mb-4">Steps to take to Get Involved:</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div>
                                <h3 className="text-xl font-bold text-green-700 mb-4">For Farmers:</h3>
                                <ul className="list-disc list-inside space-y-3 text-gray-700 ">
                                    <li>
                                        <strong>I. Join Us:</strong> <p onClick={register} className="text-green-600 hover:underline">Sign up</p> and become part of the Farmers' Konnect network.
                                    </li>
                                    <li>
                                        <strong>II. Learn and Grow:</strong> <Link href="/blogs/1" className="text-green-600 hover:underline">Participate</Link> in our training programs and follow GAP protocols.
                                    </li>
                                    <li>
                                        <strong>III. Access Resources:</strong> Use the inputs and tools we provide to maximize your yield.
                                    </li>
                                    <li>
                                        <strong>IV. Harvest and Deliver:</strong> Meet the agreed-upon standards and timelines, and we’ll handle the rest.
                                    </li>
                                </ul>

                            </div>

                            <div>
                                <h3 className="text-xl font-bold text-green-700 mb-4">For Investors:</h3>
                                <ul className="list-disc list-inside space-y-3 text-gray-700 ">
                                    <li>
                                        <strong>I. Partner with Confidence:</strong> You invest in a model that’s proven to deliver returns while making a real difference in communities.
                                    </li>
                                    <li>
                                        <strong>II. Support Growth:</strong> Your investment helps build the infrastructure and support systems needed to scale our operations.
                                    </li>
                                    <li>
                                        <strong>III. Monitor Success:</strong> You Track the performance and impact of your investment through our transparent reporting.
                                    </li>
                                </ul>
                                <p className="text-gray-700 mt-4 ">For more on Investors’ contracts go to <Link href="/investors" className="text-green-600 hover:underline">(investors page)</Link></p>

                            </div>
                        </div>
                    </div>

                    <p className="text-center text-2xl font-bold text-green-900 mt-12 mb-8">
                        At Farmers' Konnect, we’re not just growing crops—we’re growing
                        opportunities. Join us in making a difference.
                    </p>
                </div>
            </div>
            <Footer />
        </div>
    )
}