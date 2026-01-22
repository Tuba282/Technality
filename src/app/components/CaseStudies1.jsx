

import React from 'react'
import Container from './Container'

const CaseStudies1 = () => {
  return (
    <>
      <section className="py-8 sm:py-12 mt-12 sm:mt-14 md:mt-0 lg:mt-0">
        {/* <Container> */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-20 items-center px-4 sm:px-6">

          {/* LEFT IMAGE */}
          <div className="relative flex justify-center lg:justify-start order-1 lg:order-1">
            <div className="relative w-full max-w-[280px] h-[280px] sm:max-w-[320px] sm:h-[320px] md:max-w-[400px] md:h-[400px] lg:max-w-[520px] lg:h-[80%] xl:max-w-[600px] xl:h-[90%] flex items-center justify-center">
              <img
                // src="/images/casestudyimg2.webp"
                src="/images/casestudyimg2.webp"
                alt="Overview"
                className="w-full h-full object-cover"
              />

              {/* setup img - Positioned over background */}
              <div className="absolute left-5  sm:left-5 md:left-8 lg:left-15 xl:left-25 bottom-13 sm:bottom-18 md:bottom-22 lg:bottom-48 xl:bottom-80 z-10 flex flex-col justify-center space-y-2 sm:space-y-3 md:space-y-4">
                {/* Logo Icon */}
                <div className="flex justify-center lg:justify-start">
                  
                  <div>
                    <img
                      // src="/images/casestudyimg3.webp"
                      src="/images/casestudyimg3.webp"
                      alt="logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="relative flex justify-center order-2 lg:order-2">
            <div className="relative w-full max-w-[240px] h-[280px] sm:max-w-[280px] sm:h-[340px] md:max-w-[350px] md:h-[60%] lg:max-w-[480px] lg:h-[70%] xl:max-w-[580px] xl:h-[80%] flex items-center justify-center">
              <img
                // src="/images/casestudyimg1.webp"
                src="/images/casestudyimg1.webp"
                alt="Overview"
                className="w-full h-full object-contain"
              />
            </div>
          </div>


        </div>
        {/* ----------------------new section */}

        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 xl:gap-20 items-center px-4 sm:px-6  py-8 ">
            <div className="">

              {/* About Section */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-4 h-14  bg-[#0D4E74] rounded-3xl"></div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 ms-5">About</h3>
                </div>
                <p className="text-gray-600 text-sm sm:text-lg leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
              </div>

              {/* Problem Statement Section */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-4 h-14 bg-[#0D4E74] rounded-3xl"></div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 ms-5">Problem Statement</h3>
                </div>
                <p className="text-gray-600 text-sm sm:text-lg leading-relaxed mb-6">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>

              </div>
              {/* Solution Section */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-4 h-14 bg-[#0D4E74] rounded-3xl"></div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 ms-5">Solution</h3>
                </div>
                <p className="text-gray-600 text-sm sm:text-lg leading-relaxed mb-8">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
                </p>
              </div>

            </div>

          </div>
          {/* last right CONTENT */}
          <div className="flex justify-end items-start ms-5">
            <div className="mt-0 sm:mt-0 md:mt-0 lg:-mt-98  
                  w-full max-w-[380px] sm:max-w-[380px] md:max-w-[620px] lg:max-w-[500px] xl:max-w-[85vw] ">
              <img
                // src="/images/casestudyimg5.webp"
                src="/images/casestudyimg5.webp"
                alt="Final Preview"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
          {/* Typography Section */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-4 h-14  bg-[#0D4E74] rounded-3xl"></div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">Typography</h3>
            </div>

            <div className="space-y-4">
              <p className="text-sm text-gray-500 tracking-wide">Heading + Body</p>
              <h4 className="text-3xl font-bold text-gray-800">POPPINS</h4>
              <h4 className="text-3xl sm:text-4xl font-normal">THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG</h4>
              <p className="text-lg text-gray-500 tracking-wide">ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
              <p className="text-lg text-gray-500">abcdefghijklmnopqrstuvwxyz</p>
              <p className="text-lg text-gray-600">1234567890!@$%^&*()_+</p>
            </div>
          </div>

          <div className=" mt-15">
            <div className="flex items-center  gap-3 mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800">Colours</h3>
            </div>

            <div className='w-full h-[80%] overflow-hidden mt-12 mb-12'>
              <img
                // src="/images/casestudyimg6.webp"
                src="/images/casestudyimg6.webp"
                alt=""
                className="w-full h-auto object-cover"
              />
            </div>

          </div>

          <div className='w-full h-[80%] overflow-hidden mt-20 '>
            <img
              src="/images/casestudyimg7.webp"
              alt=""
              className="w-full h-auto object-cover"
            />
          </div>



        </Container>
        {/* </Container> */}
      </section >
    </>
  )
}

export default CaseStudies1


















