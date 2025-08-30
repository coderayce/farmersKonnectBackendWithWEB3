'use client'

import useIntersectionObserver from "@/hooks/useIntersectionObserver";
import { StatBox } from "./StatBox";
import Image from "next/image";
import { Title, Text } from "@mantine/core";
const companyImage = '/images/canolawithoil.webp';
export default function AboutSection() {
  const fadeRightRef = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="about" className=" h-fit p-[20px]  w-full md:w-[80%] mx-auto bg-white ">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <Image
            src={companyImage} // replace with your image path
            alt="Canola oil"
            width={400}
            height={300}
            className="rounded-lg object-cover w-full max-w-md"
          />
        </div>

        {/* Middle Text */}
        <div className="space-y-4">
           <Title order={2} py="md" className=" uppercase">Farmers' Konnect</Title>
       
          <Text size="md" className="text-gray-700 leading-relaxed">
            Farmers' Konnect is a dynamic company specializing in transforming
            Farming through contract Farming for Oil crops as well as providing
            access to available lands for lease. We’re committed to
            revolutionizing agriculture by bridging the gap between farmers and
            markets through our innovative Canola Contract Farming Module.
          </Text>
          <Text size="md" className="text-gray-700 leading-relaxed ">
            Our approach ensures that farmers reap the full benefits of their
            hard work while providing buyers with a consistent supply of premium
            canola oil.
          </Text>
          <a href="tel:+254703363464" className="mt-4 inline-block">
            <button className="px-5 py-2 border border-green-600 text-green-700 font-medium rounded-full hover:bg-green-600 hover:text-white transition fade-right" ref={fadeRightRef}>
              Contact Us →
            </button>
          </a>
        </div>

        {/* Right Stats */}
        <div className="grid grid-cols-2 gap-4 justify-center">
          <StatBox finalValue={113} label="Contracts Done" number={0} bg="bg-[#f5f5f5]" color="text-gray-900" />
          <StatBox finalValue={355} label="Satisfied Clients" number={2} bg="bg-[#10500e]" color="text-white" />
          <StatBox finalValue={718} label="Land Leased" number={3} bg="bg-[#d6f0d5]" color="text-gray-900" />
          <StatBox finalValue={54} label="Available listings" number={4} bg="bg-[#f5f5f5]" color="text-gray-900" />

        </div>
      </div>
    </section>

  );
}
