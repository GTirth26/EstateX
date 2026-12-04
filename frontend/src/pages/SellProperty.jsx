import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { FiHome, FiCheckCircle, FiUpload, FiMapPin, FiDollarSign } from 'react-icons/fi';

export const SellProperty = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Ahmedabad');
  const [country, setCountry] = useState('India');
  const [type, setType] = useState('Villa');
  const [category, setCategory] = useState('buy');
  const [bedrooms, setBedrooms] = useState('4');
  const [bathrooms, setBathrooms] = useState('4');
  const [area, setArea] = useState('4500');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Handle direct file upload from PC with safe canvas compression for localStorage + API
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setErrorMsg('Image size must be less than 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result;
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const compressed = canvas.toDataURL('image/jpeg', 0.78);
        setImagePreview(compressed);
        setImageUrl(compressed);
      };
      img.onerror = () => {
        setImagePreview(dataUrl);
        setImageUrl(dataUrl);
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !price || !address || !city) {
      setErrorMsg("Please fill in all mandatory fields: Title, Valuation Price, Street Address, and City.");
      return;
    }

    setErrorMsg('');
    setLoading(true);

    const fallbackImg = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200';
    let newProperty = {
      _id: 'custom_' + Date.now(),
      title: title.trim(),
      description: description.trim() || 'Exclusive luxury residence in a prime neighborhood with bespoke architectural finishes.',
      price: Number(price),
      address: address.trim(),
      city: city.trim(),
      country: country.trim() || 'India',
      type,
      category,
      bedrooms: Number(bedrooms) || 3,
      bathrooms: Number(bathrooms) || 2,
      area: Number(area) || 3500,
      images: [
        imageUrl || imagePreview || fallbackImg
      ],
      status: 'AVAILABLE',
      listingDate: new Date().toISOString().split('T')[0],
      availableFrom: new Date().toISOString().split('T')[0],
      closingDate: null,
      buyerName: null,
      sellerName: user?.name || 'Verified Private Seller',
      featured: true,
      luxuryCollection: true,
      agent: {
        name: user?.name || 'EstateX Private Client Advisory',
        email: user?.email || 'concierge@estatex.com',
        phone: '+91 98765 43210'
      }
    };

    try {
      // 1. Try Backend API (sending token when available)
      try {
        const token = localStorage.getItem('estatex_token');
        const headers = {
          'Content-Type': 'application/json',
          ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
          ...(user?.role ? { 'x-user-role': user.role } : {}),
          ...(user?.name ? { 'x-user-name': user.name } : {}),
          ...(user?.email ? { 'x-user-email': user.email } : {})
        };
        const res = await fetch('http://localhost:5000/api/properties', {
          method: 'POST',
          headers,
          body: JSON.stringify(newProperty)
        });
        if (res.ok) {
          const created = await res.json();
          if (created && created._id) {
            newProperty = { ...newProperty, ...created };
          }
        }
      } catch (backendError) {
        console.warn('Backend API offline, persisting property to local client store:', backendError);
      }

      // 2. Guaranteed LocalStorage Persistence (with QuotaExceededError safety fallback)
      let existing = [];
      try {
        const parsed = JSON.parse(localStorage.getItem('estatex_custom_properties') || '[]');
        existing = Array.isArray(parsed) ? parsed : [];
      } catch {
        existing = [];
      }

      const updatedList = [newProperty, ...existing.filter(p => p._id !== newProperty._id)];
      try {
        localStorage.setItem('estatex_custom_properties', JSON.stringify(updatedList));
      } catch (quotaErr) {
        // Retry with lightweight image URL if base64 exceeded storage quota
        const lightProp = { ...newProperty, images: [fallbackImg] };
        localStorage.setItem('estatex_custom_properties', JSON.stringify([lightProp, ...existing.slice(0, 14)]));
      }

      // 3. Trigger global update events so Properties & AdminDashboard sync immediately
      window.dispatchEvent(new Event('estatex_properties_updated'));
      window.dispatchEvent(new Event('storage'));

      setSuccess(true);
      setTimeout(() => {
        navigate('/properties');
      }, 1500);

    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to save property. Please check the values and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafaf9] pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl shadow-slate-200/50">
        
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-xs font-bold tracking-widest uppercase text-[#c5a880]">
            Private Client Portfolio
          </span>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 mt-2">
            List an Exclusive Property
          </h1>
          <p className="text-sm text-slate-500 mt-2 max-w-lg mx-auto">
            Present your residential estate to our global network of verified buyers and sovereign investors.
          </p>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
            {errorMsg}
          </div>
        )}

        {/* Success Alert */}
        {success ? (
          <div className="text-center py-12 space-y-4">
            <FiCheckCircle className="h-14 w-14 text-emerald-600 mx-auto animate-bounce" />
            <h3 className="text-2xl font-serif font-bold text-slate-900">Property Successfully Listed!</h3>
            <p className="text-sm text-slate-600">
              Your property has been added to our active portfolio. Redirecting to listings...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Title & Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Listing Title *
                </label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. The Bodakdev Sky Penthouse" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880] focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Price (INR) *
                </label>
                <input 
                  type="number" 
                  required 
                  placeholder="e.g. 85000000" 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880] focus:border-transparent transition"
                />
              </div>
            </div>

            {/* Type, Category & Area */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Property Type
                </label>
                <select 
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880] cursor-pointer"
                >
                  <option value="Villa">Luxury Villa</option>
                  <option value="Penthouse">Sky Penthouse</option>
                  <option value="Apartment">Designer Apartment</option>
                  <option value="Mansion">Grand Mansion</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Listing Status
                </label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880] cursor-pointer"
                >
                  <option value="buy">For Sale</option>
                  <option value="rent">For Lease / Rent</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Carpet Area (SqFt)
                </label>
                <input 
                  type="number" 
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="e.g. 4500"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880]"
                />
              </div>
            </div>

            {/* Address, City & Country */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Street Address *
                </label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. SG Highway, Bodakdev" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  City *
                </label>
                <input 
                  type="text" 
                  required 
                  placeholder="e.g. Ahmedabad / Mumbai" 
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Country
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. India" 
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880]"
                />
              </div>
            </div>

            {/* Bedrooms & Bathrooms */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Bedrooms
                </label>
                <input 
                  type="number" 
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Bathrooms
                </label>
                <input 
                  type="number" 
                  value={bathrooms}
                  onChange={(e) => setBathrooms(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880]"
                />
              </div>
            </div>

            {/* Image Upload + URL */}
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Property Photography
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="w-full text-xs text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-slate-900 file:text-white hover:file:bg-slate-800 cursor-pointer"
                  />
                </div>
                <div>
                  <input 
                    type="url" 
                    placeholder="Or paste image URL (Unsplash, etc.)" 
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImagePreview(e.target.value);
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880]"
                  />
                </div>
              </div>

              {imagePreview && (
                <div className="mt-3 w-full h-48 rounded-2xl overflow-hidden border border-slate-200">
                  <img src={imagePreview} alt="Property Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Property Description & Features
              </label>
              <textarea 
                rows={4}
                placeholder="Highlight bespoke interior craftsmanship, panoramic views, private pools, smart home systems..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#c5a880] resize-none"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-widest transition cursor-pointer shadow-lg hover:shadow-slate-900/20"
            >
              {loading ? 'Publishing Listing...' : 'Publish Exclusive Property'}
            </button>

          </form>
        )}

      </div>
    </div>
  );
};

export default SellProperty;
