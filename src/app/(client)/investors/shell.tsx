'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Title } from '@mantine/core'
import useIntersectionObserver from '@/hooks/useIntersectionObserver'
import Footer from '@/components/footer'

export default function Shell() {

    const fadeLeftRef = useIntersectionObserver({ threshold: 0.1 });
    const fadeRightRef = useIntersectionObserver({ threshold: 0.1 });


    return (
        <div className="min-h-screen bg-white flex justify-center flex-col overflow-x-hidden">

            {/* Hero Section */}
            <div className="relative h-[50vh] md:h-[50vh] lg:h-[60vh] w-full mx-auto bg-white">
                <div className="overflow-hidden rounded-b-[50px] lg:rounded-b-[100px] bg-white bg-cover bg-no-repeat w-full h-full">
                    <Image
                        src="/images/investors.jpeg"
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
                            <span className="text-green-400 uppercase">Investors</span>
                        </div>
                        <Title order={1} component="div" className="hidden md:flex"> <span className="text-white uppercase">Investors</span></Title>
                        <Title order={2} component="div" className="flex md:hidden"> <span className="text-white ">Investors</span></Title>

                    </div>
                </div>
            </div>


            {/* Main Content */}
            <div className='container mx-auto px-6 flex flex-col justify-center'>
                <div className="flex w-full justify-center my-0 py-0 lg:h-[150px]">
                    <div className="py-4 lg:pt-8 flex flex-col w-[90%] md:w-[80%] lg:flex-row justify-center md:justify-between gap-2">
                        <div className="hidden lg:flex flex-col text-center lg:text-left lg:ml-[100px] ">
                            {/* <Title order={4} className="  font-bold ">WHAT WE OFFER</Title> */}
                            <Title order={1} className="text-3xl font-bold  text-green-900 fade-left lg:py-4 uppercase" ref={fadeLeftRef}>Investors</Title>
                        </div>
                        <div className="flex items-right">
                            <p className="text-gray-900 text-bold   max-w-xl mx-auto fade-right" ref={fadeRightRef}>
                                Now is the perfect time to invest in oilseed crops farming—maximize returns while contributing to food security and biofuel development.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="my-8">
                    <h1 className="text-4xl font-bold text-green-900 mb-4 fade-in">Invest in Kenya's Edible Oil Future with Canola, Sunflower & More.</h1>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-8 fade-in-delay">A Profitable, Sustainable, and Effortless Agribusiness Investment Opportunity</h2>

                    <div className="relative  w-full mb-10 rounded-lg overflow-hidden">
                        {/* <img
                            src="https://www.zionmarketresearch.com/content/uploadedimages/global-edible-oils-market-size.png"
                            height="auto"
                            className="object-cover rounded-sm"
                            alt="Canola Field"
                        /> */}
                          <div dangerouslySetInnerHTML={{ __html: `<div style="max-width: 900px;  font-family: 'Segoe UI', sans-serif; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
                            <table style="width: 100%; border-collapse: collapse;">
                                <thead style="background-color: #4CAF50; color: white;">
                                    <tr>
                                        <th style="padding: 12px 16px; text-align: left;">Category</th>
                                        <th style="padding: 12px 16px; text-align: left;">Details</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr style="background-color: #f9f9f9;">
                                        <td style="padding: 12px 16px;">🌍 <strong>Global Market Value (2022)</strong></td>
                                        <td style="padding: 12px 16px;"><strong style="color: #1e88e5;">USD 212.6 Billion</strong></td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px 16px;">📈 <strong>Projected Market (2027)</strong></td>
                                        <td style="padding: 12px 16px;"><strong style="color: #388e3c;">USD 268.9 Billion</strong></td>
                                    </tr>
                                    <tr style="background-color: #f9f9f9;">
                                        <td style="padding: 12px 16px;">📊 <strong>CAGR (2022–2027)</strong></td>
                                        <td style="padding: 12px 16px;"><span style="color: #f57c00;">10.2%</span></td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px 16px;">🇰🇪 <strong>Kenya’s Edible Oil Demand</strong></td>
                                        <td style="padding: 12px 16px;"><strong>900,000 MT/year</strong></td>
                                    </tr>
                                    <tr style="background-color: #f9f9f9;">
                                        <td style="padding: 12px 16px;">🌿 <strong>Current Local Production</strong></td>
                                        <td style="padding: 12px 16px;"><span style="color: #e53935;">80,000 MT</span></td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px 16px;">⚠️ <strong>Annual Deficit</strong></td>
                                        <td style="padding: 12px 16px;"><strong style="color: #d32f2f;">820,000 MT</strong></td>
                                    </tr>
                                    <tr style="background-color: #f9f9f9;">
                                        <td style="padding: 12px 16px;">💰 <strong>Deficit Value</strong></td>
                                        <td style="padding: 12px 16px;"><strong style="color: #2e7d32;">Ksh 100–160 Billion/year</strong> <span style="color: #888;">(10–20% variable)</span></td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px 16px;">🏛️ <strong>Govt Initiative</strong></td>
                                        <td style="padding: 12px 16px;">NCBP will <strong>buy all local production</strong> to reduce import reliance</td>
                                    </tr>
                                    <tr style="background-color: #f9f9f9;">
                                        <td style="padding: 12px 16px;">🌍 <strong>Unused Arable Land (Africa)</strong></td>
                                        <td style="padding: 12px 16px;">Africa holds <strong style="color: #6a1b9a;">65%</strong> of global unused arable land</td>
                                    </tr>
                                    <tr>
                                        <td style="padding: 12px 16px;">🇰🇪 <strong>Kenya’s Share of Africa’s Unused Land</strong></td>
                                        <td style="padding: 12px 16px;"><strong style="color: #00897b;">~13%</strong></td>
                                    </tr>
                                    
                                </tbody>
                            </table>
                        </div>` }} />
                        

                    </div>

                    <h3 className="text-2xl font-bold text-green-800 mb-6">Why Invest in Canola Farming?:</h3>
                    <ul className="list-none space-y-4 mb-10">
                        <li className="flex items-start   text-gray-700">
                            <span className="text-green-600 mr-3 text-2xl">•</span>
                            <p><strong>Untapped Market Potential:</strong> Kenya's surging demand for cooking oil, coupled with reliance on imports, presents a significant opportunity for high-return canola farming.</p>
                        </li>
                        <li className="flex items-start   text-gray-700">
                            <span className="text-green-600 mr-3 text-2xl">•</span>
                            <p><strong>High-Value Crop:</strong> Canola, known for its rich oil content and strong market demand, ensures consistent profitability.</p>
                        </li>
                        <li className="flex items-start   text-gray-700">
                            <span className="text-green-600 mr-3 text-2xl">•</span>
                            <p><strong>Sustainable Practices:</strong> Align your investment with eco-friendly agriculture, contributing to Kenya's environmental sustainability.</p>
                        </li>
                    </ul>

                    {/* <div className="relative h-72 w-full mb-10 rounded-lg overflow-hidden">

                    </div> */}

                    <h3 className="text-2xl font-bold text-green-800 mb-6">How It Works:</h3>
                    <ol className="list-decimal list-inside space-y-4 mb-10   text-gray-700">
                        <li>
                            <strong>Select Your Investment:</strong> Choose from flexible investment plans tailored to your financial goals, starting from one acre.
                        </li>
                        <li>
                            <strong>Expert Management:</strong> Our experienced team manages all farm operations, ensuring optimal yields and sustainable practices.
                        </li>
                        <li>
                            <strong>Guaranteed Market Access:</strong> We secure pre-arranged buyers, guaranteeing a seamless sales process and maximizing returns.
                        </li>
                        <li>
                            <strong>Receive Your Profits:</strong> Enjoy regular profit distributions after each harvest, with clear and transparent reporting.
                        </li>
                    </ol>

                    {/* <div className="relative h-72 w-full mb-10 rounded-lg overflow-hidden">

                    </div> */}

                    <h3 className="text-2xl font-bold text-green-800 mb-6">Why Partner with Farmers Konnect?</h3>
                    <p className="  text-gray-700 mb-6">With us, you can:</p>
                    <ul className="list-none space-y-4 mb-10">
                        <li className="flex items-start   text-gray-700">
                            <span className="text-green-600 mr-3 text-2xl">•</span>
                            <p><strong>Maximize Your ROI:</strong> Benefit from Canola's high oil content and our proven revenue-sharing model.</p>
                        </li>
                        <li className="flex items-start   text-gray-700">
                            <span className="text-green-600 mr-3 text-2xl">•</span>
                            <p><strong>Invest in Sustainability:</strong> Support climate-smart agriculture and contribute to a healthier planet.</p>
                        </li>
                        <li className="flex items-start   text-gray-700">
                            <span className="text-green-600 mr-3 text-2xl">•</span>
                            <p><strong>Effortless Investment:</strong> Enjoy hands-free farming with comprehensive management and regular updates.</p>
                        </li>
                        <li className="flex items-start   text-gray-700">
                            <span className="text-green-600 mr-3 text-2xl">•</span>
                            <p><strong>Drive Positive Impact:</strong> Create jobs, empower local farmers, and contribute to Kenya's food security.</p>
                        </li>
                    </ul>

                    <div className="bg-green-100 p-6 rounded-lg mb-12">
                        <h3 className="text-2xl font-extrabold text-green-900 mb-4 text-center">Take the Next Step Towards a Greener Future!</h3>
                        <ul className="list-none space-y-4 text-center">
                            <li>
                                <p className="text-lg font-bold text-green-800">Become a Canola Investor:</p>
                                <p className="  text-gray-700">Fuel Kenya's edible oil revolution and earn attractive returns.</p>
                            </li>
                            <li>
                                <p className="text-lg font-bold text-green-800">Learn More: <a href="tel:+254703363464" className="text-blue-600 hover:underline">Contact us</a> today to explore investment opportunities.</p>
                            </li>
                        </ul>
                    </div>
                </div>


            </div>
            <Footer />
        </div>
    )
}