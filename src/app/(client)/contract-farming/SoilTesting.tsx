import React from "react";
import Image from 'next/image'

const SoilTesting = () => {
    const soilTestingInfo = {
        id: 1,
        title: "Soil Testing",
        description:
            "Soil testing is a crucial part of modern agriculture and environmental science, providing vital insights into the health and fertility of the soil. Our soil testing services help farmers, researchers, and land managers understand the specific needs of their soil, enabling better decision-making and optimizing crop yield.",
        image: "/images/soiltesting.jpg",
        details: {
            overview:
                "Soil testing is the process of analyzing the composition and quality of soil to evaluate its nutrient content, pH, organic matter, and other key factors that influence plant growth. Accurate soil analysis helps identify nutrient deficiencies or excesses, ensuring that crops receive the right amount of fertilization and care.",
            importance:
                "Soil testing is essential for improving crop production and maintaining long-term soil health. Regular testing helps prevent over-fertilization, which can lead to nutrient imbalances and environmental damage. It also promotes the use of sustainable farming practices by providing data that can inform soil management strategies.",
            benefits: [
                "Optimized fertilizer use, reducing costs and environmental impact.",
                "Enhanced crop growth and yield potential by addressing soil nutrient deficiencies.",
                "Prevention of nutrient runoff and leaching into water bodies, promoting environmental sustainability.",
                "Improved soil structure and fertility for long-term sustainability.",
                "Informed decision-making for crop selection, irrigation, and soil amendments.",
            ],
            testingServices: [
                {
                    service: "Nutrient Analysis",
                    description:
                        "Determines the availability of essential nutrients like nitrogen, phosphorus, potassium, calcium, magnesium, and sulfur in the soil. This helps identify deficiencies or imbalances that may hinder crop growth.",
                },
                {
                    service: "Soil pH Testing",
                    description:
                        "Assesses the acidity or alkalinity of the soil, which influences nutrient availability. Adjustments can be made to optimize the soil pH for specific crops.",
                },
                {
                    service: "Organic Matter Testing",
                    description:
                        "Measures the amount of organic material in the soil, which is essential for soil structure, water retention, and nutrient cycling.",
                },
                {
                    service: "Soil Texture Analysis",
                    description:
                        "Analyzes the proportions of sand, silt, and clay in the soil. Understanding soil texture helps determine water drainage, root penetration, and nutrient retention characteristics.",
                },
                {
                    service: "Contaminant Testing",
                    description:
                        "Tests for potential soil contaminants like heavy metals, pesticides, and other toxins that may impact crop quality and environmental health.",
                },
            ],
            howItWorks:
                "Our soil testing process is simple and efficient. You provide us with soil samples from your land or farm, and our expert team analyzes the samples in state-of-the-art laboratories. Within a short period, you will receive a comprehensive report detailing the soil's nutrient profile, pH levels, and recommendations for improving soil health and crop performance.",
            process: [
                "1. Sample Collection: Collect soil samples from different areas of your land or farm. We provide guidance on the best methods for sample collection.",
                "2. Laboratory Analysis: Send the samples to our accredited lab for testing. We use advanced techniques and equipment to analyze the samples for various soil characteristics.",
                "3. Report Generation: Receive a detailed report with recommendations for fertilization, amendments, and other soil management practices.",
                "4. Consultation: Our experts are available to discuss the results and guide you on how to implement the recommended actions.",
            ],
            idealFor: [
                "Farmers looking to optimize crop yield and soil fertility.",
                "Environmental consultants assessing soil health for land reclamation projects.",
                "Researchers studying soil management practices and their impact on ecosystems.",
                "Agricultural businesses seeking to improve the sustainability of their operations.",
            ],
        },
    };

    return (
        <section className="my-6">

           <h3 className="text-xl font-bold text-green-700 mb-4">  {soilTestingInfo.title}</h3>

            <p className="text-lg leading-relaxed text-gray-600 mb-6">
                {soilTestingInfo.description}
            </p>

            <div className="relative w-full md:w-[500px] h-[700px] mb-6">
                <Image
                    src={soilTestingInfo.image}
                    layout="fill"  // This makes the image fill the parent container
                    className="object-cover rounded-sm"
                    alt="Soil Testing"
                />
            </div>

            <div className="mb-8">
                <h3 className="text-2xl font-medium text-gray-700 mb-4">Meet Our Expert</h3>
                <div className="bg-blue-50 p-4 rounded-lg shadow-md">
                    <p className="text-lg text-gray-700">
                        <strong>Eric Nchaamba</strong>, our experienced agronomist and advisory team member, leads our soil testing program. Eric works closely with farmers to interpret soil test results and develop practical, sustainable recommendations tailored to their specific needs. His dedication and expertise help our clients get the most out of their land.
                    </p>
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-2xl font-medium text-gray-700 mb-4">Overview</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                    {soilTestingInfo.details.overview}
                </p>
            </div>

            <div className="mb-8">
                <h3 className="text-2xl font-medium text-gray-700 mb-4">
                    Importance of Soil Testing
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                    {soilTestingInfo.details.importance}
                </p>
            </div>

            <div className="mb-8">
                <h3 className="text-2xl font-medium text-gray-700 mb-4">Benefits</h3>
                <ul className="list-disc list-inside space-y-2 text-lg text-gray-600">
                    {soilTestingInfo.details.benefits.map((benefit, index) => (
                        <li key={index}>{benefit}</li>
                    ))}
                </ul>
            </div>

            <div className="mb-8">
                <h3 className="text-2xl font-medium text-gray-700 mb-4">
                    Testing Services
                </h3>
                {soilTestingInfo.details.testingServices.map((service, index) => (
                    <div key={index} className="mb-4">
                        <h4 className="text-xl font-semibold text-gray-700">
                            {service.service}
                        </h4>
                        <p className="text-lg text-gray-600">{service.description}</p>
                    </div>
                ))}
            </div>

            <div className="mb-8">
                <h3 className="text-2xl font-medium text-gray-700 mb-4">How It Works</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                    {soilTestingInfo.details.howItWorks}
                </p>
                <ul className="list-decimal list-inside space-y-2 text-lg text-gray-600">
                    {soilTestingInfo.details.process.map((step, index) => (
                        <li key={index}>{step}</li>
                    ))}
                </ul>
            </div>

            <div className="mb-8">
                <h3 className="text-2xl font-medium text-gray-700 mb-4">Ideal For</h3>
                <ul className="list-disc list-inside space-y-2 text-lg text-gray-600">
                    {soilTestingInfo.details.idealFor.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default SoilTesting;
