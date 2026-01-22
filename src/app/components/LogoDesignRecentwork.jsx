
import React from 'react';

export default function RecentWork({items}) {

  // Split portfolioItems into rows of 3 items each
  const rows = [];
  for (let i = 0; i < items.length; i += 3) {
    rows.push(items.slice(i, i + 3));
  }

  return (
    <div className=" p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">
          Recent Work
        </h1>

        {/* Render rows */}
        {rows.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-start gap-6 mb-6 max-[768px]:grid max-[768px]:grid-cols-1">
            {row.map((item) => (
              <div
                key={item.id}
                className={`${item.color} ${item.width} ${item.height} max-[768px]:w-full rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 flex items-center justify-center cursor-pointer group overflow-hidden`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}