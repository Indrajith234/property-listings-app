import React from 'react';
export default function PropertyModal({ property, onClose }) {
  if (!property) return null;
  return (
    <div className='fixed inset-0 bg-black/40 flex items-center justify-center z-50' onClick={onClose}>
      <div className='bg-white w-[90%] max-w-3xl rounded-md overflow-hidden' onClick={e => e.stopPropagation()}>
        <div className='relative'>
          <img src={property.imageUrl || 'https://via.placeholder.com/1200x600'} alt={property.name} className='w-full h-64 object-cover' />
          <button onClick={onClose} className='absolute top-3 right-3 bg-white/80 rounded-full p-1'>✕</button>
        </div>
        <div className='p-4'>
          <h2 className='text-2xl font-semibold'>{property.name}</h2>
          <p className='text-sm text-gray-500'>{property.type} · {property.location}</p>
          <p className='mt-2 font-bold text-indigo-600'>₹ {Number(property.price).toLocaleString()}</p>
          <p className='mt-3 text-gray-700'>{property.description}</p>

          {property.latitude && property.longitude && (
            <div className='mt-4'>
              <iframe title='map' width='100%' height='250' frameBorder='0' src={`https://www.google.com/maps?q=${property.latitude},${property.longitude}&z=15&output=embed`} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
