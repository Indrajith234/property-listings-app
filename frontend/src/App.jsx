import React, { useEffect, useState } from 'react';
import { fetchProperties, createProperty } from './api';
import PropertyCard from './components/PropertyCard';
import PropertyModal from './components/PropertyModal';
import AddPropertyForm from './components/AddPropertyForm';

export default function App() {
  const [properties, setProperties] = useState([]);
  const [q, setQ] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const params = {};
      if (q) params.q = q;
      if (typeFilter) params.type = typeFilter;
      const data = await fetchProperties(params);
      setProperties(data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch properties');
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  const timeout = setTimeout(() => load(), 400); // auto search after typing delay
  return () => clearTimeout(timeout);
}, [q, typeFilter]);


  const handleAdd = async (formData) => {
    try {
      await createProperty(formData);
      await load();
      alert('Property added');
    } catch (err) {
      console.error(err);
      alert('Failed to add property');
    }
  };

  const types = Array.from(new Set(properties.map(p => p.type))).filter(Boolean);

  return (
    <div className='min-h-screen bg-gray-50'>
      <header className='bg-white shadow'>
        <div className='max-w-6xl mx-auto px-4 py-6 flex items-center justify-between'>
          <h1 className='text-2xl font-bold text-indigo-600'>Dream Homes</h1>
          <nav className='space-x-4 text-gray-600'>
            <button className='px-3 py-1 rounded-md hover:bg-gray-100'>Home</button>
            <button className='px-3 py-1 rounded-md hover:bg-gray-100'>About</button>
          </nav>
        </div>
      </header>

      <main className='max-w-6xl mx-auto px-4 py-8'>
        <section className='mb-6 grid md:grid-cols-3 gap-6'>
          <div className='md:col-span-2'>
            <div className='flex items-center gap-3 mb-4'>
              <input value={q} onChange={e => setQ(e.target.value)} placeholder='Search by name or location' className='flex-1 p-3 border rounded-md' />
              <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className='p-3 border rounded-md'>
                <option value=''>All types</option>
                {types.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className='grid sm:grid-cols-2 gap-6'>
              {loading ? <p>Loading...</p> : properties.length === 0 ? <p>No properties</p> : properties.map(p => (
                <PropertyCard key={p.id} property={p} onView={() => setSelected(p)} />
              ))}
            </div>
          </div>

          <aside className='bg-white p-4 rounded-md shadow'>
            <h2 className='text-lg font-semibold mb-3'>Add Property</h2>
            <AddPropertyForm onSubmit={handleAdd} />
          </aside>
        </section>
      </main>

      {selected && <PropertyModal property={selected} onClose={() => setSelected(null)} />}

      <footer className='bg-white mt-12 border-t'>
        <div className='max-w-6xl mx-auto px-4 py-6 text-center text-sm text-gray-500'>© {new Date().getFullYear()} Dream Homes</div>
      </footer>
    </div>
  );
}
