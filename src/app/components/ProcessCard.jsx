import React from 'react'

 const ProcessCard = ({ title, items }) => {
  return (

    <div className="bg-[#514EB6] text-white p-6 rounded-xl w-72 mx-auto">
      <h3 className="font-semibold mb-3">{title}</h3>
      <ul className="text-sm space-y-1">
        {items.map((item, i) => (
          <li key={i}>• {item}</li>
        ))}
      </ul>
    </div>
  );
}
  
export default ProcessCard