import React from 'react';
export default function PropertyCard({ property, onView }) {
  return (
    <div className='bg-white rounded-lg shadow overflow-hidden'>
      <img src={property.imageUrl || 'https://via.placeholder.com/800x450'} alt={property.name} className='w-full h-44 object-cover' />
      <div className='p-4'>
        <h3 className='font-semibold text-lg'>{property.name}</h3>
        <p className='text-sm text-gray-500'>{property.type} · {property.location}</p>
        <div className='mt-2 flex items-center justify-between'>
          <div className='text-indigo-600 font-bold'>₹ {Number(property.price).toLocaleString()}</div>
          <button onClick={onView} className='px-3 py-1 bg-indigo-600 text-white rounded-md'>View</button>
        </div>
      </div>
    </div>
  );
}
