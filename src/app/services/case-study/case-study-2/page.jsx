import CaseStudies1 from '@/app/components/CaseStudies1'
import CTASection from '@/app/components/CTASection'
import Footer from '@/app/components/Footer'
import Navbar from '@/app/components/Navbar'
import React from 'react'

const page = () => {
  return (
    <>
      <Navbar />
      <CaseStudies1 />
      <div className='md:-mt-40 -mt-10'>
        <CTASection />
      </div>
      <Footer />
    </>
  )
}

export default page