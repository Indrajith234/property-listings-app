import React, { useState } from 'react';
export default function AddPropertyForm({ onSubmit }) {
  const [form, setForm] = useState({ name:'', type:'', price:'', location:'', description:'', imageUrl:'', latitude:'', longitude:'' });
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.type || !form.price || !form.location) return alert('name,type,price,location required');
    const payload = { ...form, price: parseFloat(form.price), latitude: form.latitude ? parseFloat(form.latitude) : null, longitude: form.longitude ? parseFloat(form.longitude) : null };
    await onSubmit(payload);
    setForm({ name:'', type:'', price:'', location:'', description:'', imageUrl:'', latitude:'', longitude:'' });
  };
  return (
    <form onSubmit={submit} className='space-y-3'>
      <input name='name' value={form.name} onChange={handle} placeholder='Name' className='w-full p-2 border rounded-md' />
      <input name='type' value={form.type} onChange={handle} placeholder='Type (Apartment / Villa)' className='w-full p-2 border rounded-md' />
      <input name='price' value={form.price} onChange={handle} placeholder='Price' type='number' className='w-full p-2 border rounded-md' />
      <input name='location' value={form.location} onChange={handle} placeholder='Location' className='w-full p-2 border rounded-md' />
      <input name='imageUrl' value={form.imageUrl} onChange={handle} placeholder='Image URL' className='w-full p-2 border rounded-md' />
      <textarea name='description' value={form.description} onChange={handle} placeholder='Short description' className='w-full p-2 border rounded-md' />
      <div className='grid grid-cols-2 gap-2'>
        <input name='latitude' value={form.latitude} onChange={handle} placeholder='Latitude (optional)' className='p-2 border rounded-md' />
        <input name='longitude' value={form.longitude} onChange={handle} placeholder='Longitude (optional)' className='p-2 border rounded-md' />
      </div>
      <button type='submit' className='w-full bg-indigo-600 text-white p-2 rounded-md'>Add Property</button>
    </form>
  );
}
