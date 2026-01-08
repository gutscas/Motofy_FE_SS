import React, { useState } from 'react';

const BuyBike = () => {
  const [favorites, setFavorites] = useState([]);
  const [sortBy, setSortBy] = useState('Best Match');
  const [filters, setFilters] = useState({
    priceRange: { min: 45000, max: 180000 },
    brands: ['Honda'],
    kmDriven: '',
    ownership: '1st'
  });

  const toggleFavorite = (bikeId) => {
    if (favorites.includes(bikeId)) {
      setFavorites(favorites.filter(id => id !== bikeId));
    } else {
      setFavorites([...favorites, bikeId]);
    }
  };

  const handleBrandToggle = (brand) => {
    const currentBrands = [...filters.brands];
    if (currentBrands.includes(brand)) {
      setFilters({
        ...filters,
        brands: currentBrands.filter(b => b !== brand)
      });
    } else {
      setFilters({
        ...filters,
        brands: [...currentBrands, brand]
      });
    }
  };

  const bikes = [
    {
      id: 1,
      year: 2021,
      name: "Royal Enfield Classic 350",
      price: 185000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD7h4avKBD_d5WBz6Y1IS2LF90bN2yJZQwNDn4BO9NH4HRBbT4x4nGDdRA41YMrjlORrb7mtijRZNoUC7N3TlXSHBWKtAUDCw7ZTa1d-YwccC7HmySDeP9AjkbJWDgngTCPDBXT0KGKPH1u0AETvrn0drvvJv9M0FAPsN_N3R2pxIAktGY2BT1Vb30qWmjpNZNkaB6UoOaC_X34NthY9_LdYLbFjNEThm3oAa0Soo5fXWVemoawpwPE85jcazpd0Cpr4xMj_19b-J73",
      km: "12k",
      fuel: "Petrol",
      owner: "1st",
      location: "Mumbai",
      certified: true,
      badge: "Certified"
    },
    {
      id: 2,
      year: 2020,
      name: "KTM Duke 200",
      price: 145000,
      originalPrice: 160000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuqVm2EqhSL9eLquLu81_ERKQ8pJufqAYTGf1Mtg5WsqjT6V9MM5VvgsnLFUKxda4A-ATWe53RTKChEJfgKZKZR5nqQhAdP4oPbrsB2-w88sDNl-0DEPPJgGSrtV6QMmqOdiykNcsePygDuM3fGcFIvUZ4wpeHpmQM_fdZG12n_ArSkfc4yf3t62ICC2MxIwrWnSQWIJD1qAq9rh4Gcrud7OwtVMoLWAgBKIV_9qp-Eoe9ZqJPa1K7px0NUrgrQ7xEt4dV9IdS0Jd1",
      km: "18k",
      fuel: "Petrol",
      owner: "2nd",
      location: "Thane",
      certified: false,
      badge: "Great Deal"
    },
    {
      id: 3,
      year: 2019,
      name: "Honda Activa 6G",
      price: 65000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQDeUsYOD3qvi-2WnHo-S8fY9QoNVNntOncim13Z6xC2PU_Df_uJYRPTF3rGRpAfoIOurv9TqOPJLpS7PwSVWYyOFxpAaEJss-yNm-2v21wiuVmE0WwM4jRhIGe8JPAhri84a-9w5T-eqsAs24sAvwUpEbqstU3STDNrRr1p6TWFI7vwImHWqctV3k8mdFmkZCXYSljW0z3g1J1VKs5CDfecex_l9hj6EOM6YmIdRc9Hvox5UUtrWFXg06QkAw7JjgKkcsvqeWBOLc",
      km: "8k",
      fuel: "Petrol",
      owner: "1st",
      location: "Andheri West",
      certified: false
    },
    {
      id: 4,
      year: 2022,
      name: "Bajaj Pulsar NS200",
      price: 125000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-YxC2sZe-u2Wc2YHCUlksIX_af9fB6JPs4MGkF_vrJxZRf8In0nEfiKXvB8HU7GK804v1gD12UQY8de23BpDdflAODTdzzbPZUGT0bPoufiaWD_1p7kvrocL7qRfVW3QNKFfWkus0p-l3q1Qk_RCMJpc76-JsKNhfO-swkroVsrArozK6ffxRMaBf6SqTy-ApitdDqpfdyEYY6LRUhJJDI9-VYVr5q0uu8tL5OMNjyzwpcykrL6SOnjBCCDk_Dc2wO5oX2GbGvD5v",
      km: "5.5k",
      fuel: "Petrol",
      owner: "1st",
      location: "Navi Mumbai",
      certified: false
    },
    {
      id: 5,
      year: 2018,
      name: "TVS Apache RTR 160",
      price: 78000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAJzAAGb0wF0XC44gAf2beOvkOhfm02o0a7Gba9kXzS1vcwhzC_9irKspIcXtlbHtY9ojgNvfGcsn1muQCHFCLxSPdvvfCm4cyVdnSgVgt_4FxYqtt9inAJXH-Zw9pnozQJYL4EHwrZqbt_onT4omLuO8-1fzaumD1k3fbWeamMZvZnpqLoxN7YDytEs0tlkvPHSQdF8ZVo_tAb9b-s9ynelRvhfyLHi8JWiRFjyZa3ugU97UKMNz8-N8ab3-B43ms52GjZFpeUCVx",
      km: "28k",
      fuel: "Petrol",
      owner: "2nd",
      location: "Dadar",
      certified: true,
      badge: "Certified"
    },
    {
      id: 6,
      year: 2020,
      name: "Yamaha R15 V3",
      price: 135000,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCm2Vw3R7WTn12fBZI-hh00bpkD6d0rKOMd3fkAzduwhxDIDpxFBQYsp2MhEe2UqKMmfnLm8TI82iLC7lcU93o6MICQNX6BVaPQYLdMvTRxxXPhouJefxDSSCvqg7arUkvU00gWSv1h8vQUGjJpWhSfS-Ifd-ca7TBVTXq_dw4Cw2RZ8CxtGcb2s28PNYYxedRZxYUKy4EHuzDh-NS00CMcemJWk44sG2455xZ2DwWY3jkOkGLm6PqqZ43IpjMY1jrb122DyTg1UuCb",
      km: "15k",
      fuel: "Petrol",
      owner: "1st",
      location: "Bandra",
      certified: false
    }
  ];

  const handleOwnershipSelect = (ownership) => {
    setFilters({
      ...filters,
      ownership
    });
  };

  const handleKmDrivenSelect = (km) => {
    setFilters({
      ...filters,
      kmDriven: km
    });
  };

  return (
    <div className="bg-background-light text-[#111418] font-display  min-h-screen">
      <div className="r py-5 px-4 md:px-6  w-full">
        <div className="flex flex-col flex-1 w-full">
          {/* Breadcrumb */}
          
          {/* Page Title and Sort */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="flex flex-col gap-2">
              <h1 className="text-[#111418] text-3xl md:text-4xl font-black leading-tight tracking-tight">
                Used Bikes in Mumbai
              </h1>
              <p className="text-[#617589] text-base font-normal">
                145 Verified bikes with warranty and money back guarantee
              </p>
            </div>
            <div className="flex items-center gap-3 min-w-[240px]">
              <span className="text-[#617589] text-sm font-medium whitespace-nowrap">Sort By:</span>
              <div className="relative w-full">
                <select 
                  className="form-select w-full rounded-lg border border-[#dbe0e6] bg-white text-[#111418] py-2.5 pl-3 pr-10 text-sm focus:border-primary focus:ring-primary"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option>Best Match</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest First</option>
                  <option>KM Driven: Low to High</option>
                </select>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar */}
            <aside className="w-full lg:w-[280px] flex-shrink-0 space-y-6">
              <div className="bg-white rounded-xl border border-[#e5e7eb] p-5 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-[#111418]">Filters</h3>
                  <button className="text-primary text-sm font-medium hover:underline">
                    Clear All
                  </button>
                </div>

                {/* Price Range Filter */}
                <div className="mb-8">
                  <p className="text-[#111418] text-sm font-bold mb-4">Price Range</p>
                  <div className="relative h-12">
                    <div className="flex items-center justify-between text-xs text-[#617589] mb-2">
                      <span>₹20k</span>
                      <span>₹5L+</span>
                    </div>
                    <div className="relative w-full h-1.5 bg-[#dbe0e6] rounded-full">
                      <div 
                        className="absolute h-full bg-[#111418] rounded-full"
                        style={{ left: '10%', right: '40%' }}
                      ></div>
                      <div className="absolute left-[10%] top-1/2 -translate-y-1/2 size-4 bg-white border-2 border-[#111418] rounded-full shadow cursor-pointer hover:scale-110 transition-transform"></div>
                      <div className="absolute right-[40%] top-1/2 -translate-y-1/2 size-4 bg-white border-2 border-[#111418] rounded-full shadow cursor-pointer hover:scale-110 transition-transform"></div>
                    </div>
                    <div className="mt-3 text-center">
                      <span className="text-sm font-semibold text-[#111418]">
                        ₹ {filters.priceRange.min.toLocaleString('en-IN')} - ₹ {(filters.priceRange.max/100000).toFixed(1)} Lakh
                      </span>
                    </div>
                  </div>
                </div>

                <hr className="border-[#f0f2f4] my-6" />

                {/* Brand Filter */}
                <div className="mb-6">
                  <p className="text-[#111418] text-sm font-bold mb-3">Brand & Model</p>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        className="form-checkbox size-5 rounded border-[#dbe0e6] text-primary focus:ring-primary"
                        type="checkbox"
                        checked={filters.brands.includes('Royal Enfield')}
                        onChange={() => handleBrandToggle('Royal Enfield')}
                      />
                      <span className="text-[#111418] text-sm group-hover:text-primary transition-colors">
                        Royal Enfield <span className="text-[#617589] text-xs">(45)</span>
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        className="form-checkbox size-5 rounded border-[#dbe0e6] text-primary focus:ring-primary"
                        type="checkbox"
                        checked={filters.brands.includes('Honda')}
                        onChange={() => handleBrandToggle('Honda')}
                      />
                      <span className="text-[#111418] text-sm group-hover:text-primary transition-colors">
                        Honda <span className="text-[#617589] text-xs">(32)</span>
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        className="form-checkbox size-5 rounded border-[#dbe0e6] text-primary focus:ring-primary"
                        type="checkbox"
                        checked={filters.brands.includes('Bajaj')}
                        onChange={() => handleBrandToggle('Bajaj')}
                      />
                      <span className="text-[#111418] text-sm group-hover:text-primary transition-colors">
                        Bajaj <span className="text-[#617589] text-xs">(28)</span>
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        className="form-checkbox size-5 rounded border-[#dbe0e6] text-primary focus:ring-primary"
                        type="checkbox"
                        checked={filters.brands.includes('TVS')}
                        onChange={() => handleBrandToggle('TVS')}
                      />
                      <span className="text-[#111418] text-sm group-hover:text-primary transition-colors">
                        TVS <span className="text-[#617589] text-xs">(15)</span>
                      </span>
                    </label>
                    <button className="text-primary text-sm font-medium mt-1 hover:underline">
                      + Show more
                    </button>
                  </div>
                </div>

                <hr className="border-[#f0f2f4] my-6" />

                {/* KM Driven Filter */}
                <div className="mb-6">
                  <p className="text-[#111418] text-sm font-bold mb-3">KM Driven</p>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        className="form-radio size-4 border-[#dbe0e6] text-primary focus:ring-primary"
                        name="km"
                        type="radio"
                        checked={filters.kmDriven === '0-10000'}
                        onChange={() => handleKmDrivenSelect('0-10000')}
                      />
                      <span className="text-[#111418] text-sm">0 - 10,000 km</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        className="form-radio size-4 border-[#dbe0e6] text-primary focus:ring-primary"
                        name="km"
                        type="radio"
                        checked={filters.kmDriven === '10000-30000'}
                        onChange={() => handleKmDrivenSelect('10000-30000')}
                      />
                      <span className="text-[#111418] text-sm">10,000 - 30,000 km</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer group">
                      <input
                        className="form-radio size-4 border-[#dbe0e6] text-primary focus:ring-primary"
                        name="km"
                        type="radio"
                        checked={filters.kmDriven === '30000+'}
                        onChange={() => handleKmDrivenSelect('30000+')}
                      />
                      <span className="text-[#111418] text-sm">30,000 km +</span>
                    </label>
                  </div>
                </div>

                <hr className="border-[#f0f2f4] my-6" />

                {/* Ownership Filter */}
                <div>
                  <p className="text-[#111418] text-sm font-bold mb-3">Ownership</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      className={`px-3 py-1.5 rounded-full border text-sm font-medium ${filters.ownership === '1st' ? 'border-primary bg-[#06C192]/10 text-primary' : 'border-[#dbe0e6] text-[#617589] hover:border-gray-400'}`}
                      onClick={() => handleOwnershipSelect('1st')}
                    >
                      1st
                    </button>
                    <button
                      className={`px-3 py-1.5 rounded-full border text-sm font-medium ${filters.ownership === '2nd' ? 'border-primary bg-[#06C192]/10 text-primary' : 'border-[#dbe0e6] text-[#617589] hover:border-gray-400'}`}
                      onClick={() => handleOwnershipSelect('2nd')}
                    >
                      2nd
                    </button>
                    <button
                      className={`px-3 py-1.5 rounded-full border text-sm font-medium ${filters.ownership === '3rd+' ? 'border-primary bg-[#06C192]/10 text-primary' : 'border-[#dbe0e6] text-[#617589] hover:border-gray-400'}`}
                      onClick={() => handleOwnershipSelect('3rd+')}
                    >
                      3rd+
                    </button>
                  </div>
                </div>
              </div>
            </aside>

            {/* Bike Listings */}
            <main className="flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {bikes.map((bike) => (
                  <div key={bike.id} className="group bg-white rounded-xl border border-[#e5e7eb] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                    <div className="relative h-48 overflow-hidden">
                      {/* Badge */}
                      {bike.certified && (
                        <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm px-2 py-1 rounded flex items-center gap-1 shadow-sm">
                          <span className="material-symbols-outlined text-green-600 text-[16px]">verified</span>
                          <span className="text-xs font-bold text-[#111418]">{bike.badge}</span>
                        </div>
                      )}
                      {!bike.certified && bike.badge === 'Great Deal' && (
                        <div className="absolute top-3 left-3 z-10 bg-[#06A882] text-white px-2 py-1 rounded shadow-sm text-xs font-bold">
                          {bike.badge}
                        </div>
                      )}

                      {/* Favorite Button */}
                      <button
                        className="absolute top-3 right-3 z-10 bg-white/50 hover:bg-white p-1.5 rounded-full transition-colors"
                        onClick={() => toggleFavorite(bike.id)}
                      >
                        <span className={`material-symbols-outlined text-[20px] ${favorites.includes(bike.id) ? 'text-red-500' : 'text-gray-600'}`}>
                          {favorites.includes(bike.id) ? 'favorite' : 'favorite'}
                        </span>
                      </button>

                      {/* Bike Image */}
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        alt={bike.name}
                        src={bike.image}
                      />
                    </div>

                    <div className="p-4 flex flex-col flex-1">
                      <div className="mb-1 text-[#617589] text-xs font-medium uppercase tracking-wide">
                        {bike.year} Model
                      </div>
                      <h3 className="text-[#111418] text-lg font-bold mb-2 truncate">
                        {bike.name}
                      </h3>

                      <div className="flex items-baseline gap-2 mb-3">
                        <span className="text-primary text-xl font-black">
                          ₹ {(bike.price / 100000).toFixed(2)} Lakh
                        </span>
                        {bike.originalPrice && (
                          <span className="text-[#617589] text-sm line-through decoration-red-500 decoration-2">
                            ₹ {(bike.originalPrice / 100000).toFixed(2)} L
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-sm text-[#617589] mb-4">
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px]">speed</span>
                          {bike.km} km
                        </div>
                        <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined text-[16px]">local_gas_station</span>
                          {bike.fuel}
                        </div>
                        <div className="w-1 h-1 rounded-full bg-gray-300"></div>
                        <span>{bike.owner} Owner</span>
                      </div>

                      <div className="mt-auto pt-3 border-t border-[#f0f2f4] flex flex-col gap-3">
                        <div className="flex items-center gap-1 text-[#617589] text-sm">
                          <span className="material-symbols-outlined text-[16px]">location_on</span>
                          {bike.location}
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <button className="py-2 px-3 rounded-lg border border-[#e5e7eb] text-[#111418] text-sm font-bold hover:bg-gray-50 transition-colors">
                            View Details
                          </button>
                          <a
                            className="flex items-center justify-center py-2 px-3 rounded-lg bg-[#06C192] text-white text-sm font-bold hover:bg-[#06A882] transition-colors"
                            href="#"
                          >
                            Book Test Drive
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Call to Action Card */}
                <div className="col-span-1 sm:col-span-2 xl:col-span-3 bg-[#e8f2fe] rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-blue-100">
                  <div className="flex items-center gap-4">
                    <div className="bg-white p-3 rounded-full shadow-sm text-primary">
                      <span className="material-symbols-outlined !text-3xl">support_agent</span>
                    </div>
                    <div>
                      <h4 className="text-[#111418] text-lg font-bold">
                        Don't see what you're looking for?
                      </h4>
                      <p className="text-[#617589] text-sm">
                        Our experts can help you find the perfect bike within your budget.
                      </p>
                    </div>
                  </div>
                  <button className="bg-[#06C192] hover:bg-[#06A882] text-white font-bold py-2.5 px-6 rounded-lg shadow transition-colors whitespace-nowrap w-full md:w-auto">
                    Request a Call Back
                  </button>
                </div>
              </div>

              {/* Pagination */}
              <div className="flex justify-center mt-10">
                <nav className="flex items-center gap-2">
                  <button className="p-2 rounded-lg border border-[#e5e7eb] text-[#617589] hover:bg-gray-100">
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button className="w-10 h-10 rounded-lg bg-[#06C192] text-white font-bold">1</button>
                  <button className="w-10 h-10 rounded-lg border border-[#e5e7eb] text-[#617589] hover:bg-gray-100 font-medium">
                    2
                  </button>
                  <button className="w-10 h-10 rounded-lg border border-[#e5e7eb] text-[#617589] hover:bg-gray-100 font-medium">
                    3
                  </button>
                  <button className="w-10 h-10 rounded-lg border border-[#e5e7eb] text-[#617589] hover:bg-gray-100 font-medium hidden sm:block">
                    4
                  </button>
                  <span className="text-[#617589] px-2">...</span>
                  <button className="p-2 rounded-lg border border-[#e5e7eb] text-[#617589] hover:bg-gray-100">
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                </nav>
              </div>
            </main>
          </div>
        </div>
      </div>

      {/* Trust Section */}
      {/* <div className="bg-white border-t border-[#e5e7eb] py-10 mt-10">
        <div className=" px-4 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="bg-blue-50 p-4 rounded-full text-primary">
                <span className="material-symbols-outlined !text-4xl">verified_user</span>
              </div>
              <h3 className="text-[#111418] font-bold text-lg">100% Verified Bikes</h3>
              <p className="text-[#617589] text-sm max-w-xs">
                Every bike undergoes a rigorous 120-point quality check by our experts.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="bg-blue-50 p-4 rounded-full text-primary">
                <span className="material-symbols-outlined !text-4xl">currency_rupee</span>
              </div>
              <h3 className="text-[#111418] font-bold text-lg">Money Back Guarantee</h3>
              <p className="text-[#617589] text-sm max-w-xs">
                7-day money back guarantee if you're not satisfied with your purchase.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="bg-blue-50 p-4 rounded-full text-primary">
                <span className="material-symbols-outlined !text-4xl">published_with_changes</span>
              </div>
              <h3 className="text-[#111418] font-bold text-lg">Easy RC Transfer</h3>
              <p className="text-[#617589] text-sm max-w-xs">
                We handle all the paperwork. Get RC transferred to your name hassle-free.
              </p>
            </div>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default BuyBike;