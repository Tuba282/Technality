

import React from 'react'

const Fifthsec = ({name,desc,bgcolour}) => {
  return (
    <>
      <div className="md:py-16 px-6 md:px-5">
        <div className="max-w-8xl mx-auto">

          {/* Introduction Section */}
          <div className="flex flex-col lg:flex-row md:py-5 gap-8 ">

            {/* Left - Introduction Label */}
            <div className="flex items-center lg:items-start gap-3 lg:w-1/4">
              <div className={`w-3 h-3 mt-2 rounded-full ${bgcolour}`}></div>
              <p className="text-2xl font-medium text-gray-700">{name}</p>
            </div>

            {/* Right - Main Content */}
            <div className="lg:w-3/4">
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-800 leading-tight">
                {desc}
              </h3>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default Fifthsec
