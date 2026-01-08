import React from 'react';
import { useNavigate } from 'react-router-dom';

const BuyCar = () => {
  const cars = [
    {
      id: 1,
      title: "2021 Maruti Swift",
      subtitle: "ZXI Plus AMT",
      price: "₹7.45 Lakh",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgL2RKi8Z4KUeCNaX97V6FhsWiTKasmzJqfDbW27k_bE-01EXMscm-2S5nn0_cNqrSeYBPCVlwx0ssEjtM614-F2lkd5hiV4-LEPKOQX3K1r8M5ANkjsH41pjW-yJm2LuLRZdh4EuYoHE7epbUVWEyMxZL1FFLaZb5nQGnWrCDWNyjNpsdiWB2uCP2Fgrnh_2QyZ3z_BZMoDakTOVUWC1PW_ks0exeyqi0OeJJhCTSgqo2GZxNmmf6IJQDYMJdfhPY_uhi_HbeXoDx",
      alt: "Red hatchback car front three quarter view parked on concrete",
      certified: true,
      badge: "CERTIFIED",
      imagesCount: "20 Images",
      mileage: "15,200 km",
      fuelType: "Petrol",
      transmission: "Automatic",
      location: "Indiranagar, Bangalore"
    },
    {
      id: 2,
      title: "2020 Hyundai Creta",
      subtitle: "SX Option Diesel",
      price: "₹14.20 Lakh",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6998my3Rz0cQjxZABE1NLDmikPzWHoYiFdyZ-TRLGMEWEeZHATzbKzsfpVFPajtqptZJcTaJm6fu0eUePeRAhDhCATAmcTrKsHpE1tlay7ltXDzBP1T1mJcS3nas032NnxSxVg9FDQBf6QuwUHAFaogNUq9uqsFl9GBLIjKiFz7iZ3-Jh_QqLjqcAstAG69iavK77eLOhxBVLclOflo16ZzZe5JK7sxb1f8L2Z_0DDJT7yjaeR_hp9qSanhJg3mxhFXiC4vIb2bWK",
      alt: "White SUV parked in an urban environment side view",
      certified: false,
      badge: "JUST ARRIVED",
      badgeColor: "bg-[#06A882]/90",
      mileage: "32,000 km",
      fuelType: "Diesel",
      transmission: "Manual",
      location: "Koramangala, Bangalore"
    },
    {
      id: 3,
      title: "2022 Honda City",
      subtitle: "ZX CVT",
      price: "₹13.80 Lakh",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoGn-gbWby5LV8kct5TMG774TLPgJG4rxURW4DHws-s9vbviVsb_Uc7DyyHpIxq072pCkNqOSoHX49o7-i7KarfGdQYiJXFQq1Y9Jqvu7Uj08IdzMuf5ITNBK-Yy_raWtId8U0oafPSz1sFSvd8PFKhHBFOmfG5x-KpVPpnys1CKWYsEQ_su0mofF8DIi0dZ17loYd9Qx8qcIlKjZOn_O_bgQUhxRAO54QJJYHbOc0gR9zyT_5JPmniR2Z9hLZRGvYpY06PUdPTxgG",
      alt: "Blue sedan car side profile with modern architecture background",
      certified: true,
      badge: "CERTIFIED",
      mileage: "12,500 km",
      fuelType: "Petrol",
      transmission: "Automatic",
      location: "HSR Layout, Bangalore"
    },
    {
      id: 4,
      title: "2021 Mahindra Thar",
      subtitle: "LX 4-Str Hard Top",
      price: "₹16.50 Lakh",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCiIx3uJcPzwtezdvf9plpKjsMOwGETOVmsvQc6lv8-JHiAsEJXVR20M6ot05uUK3YkVsvl8rwiVJBJeoVJLCyiRsGioGZoiKij0sVi5tuI4R0l0OnFVlHvoZ36UcBVIThruXi51dkAXSTKYGW9ExZsfhQqUnbevikHZaJYHQPYJgA5UIW1cm3T6Ry5YF6PlyU-Cj5bdjO4ROp78Gk6A5dpzHb3hPcULnKgcuhfRmBzjJz59TW_EFmjwSFukqwKkLo1X1BULbq-Uyaw",
      alt: "Black SUV front grille closeup with dark background",
      certified: false,
      mileage: "28,000 km",
      fuelType: "Diesel",
      transmission: "Automatic",
      location: "Whitefield, Bangalore"
    },
    {
      id: 5,
      title: "2019 Tata Nexon",
      subtitle: "XZ Plus Dual Tone",
      price: "₹8.90 Lakh",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWzc9jwmRqkW4f1zesi6kH-5Mwj2_jk_WlZDuT4mYeC6_nmPAjPDDn_2z3NSoHSeLZfvDhLISQu5Ic2syCRIP4kRmL5uBt0O-iL87KxGgcsTrtG6_2v64x-mQUhwMlJg-YFW_6BpcjIMqcR0WD6RfvXjzABnJzvg2Wryea8BqfzOk-xMEW-FYN8NlJ5BNp01Q8XX39YRgDFjYaXgbLH_VzYQG83QttVrSOQx956qGS9AA5jv72qLeLFZo1mObxvDmQ2ru0Qnt9ui8m",
      alt: "Compact grey city car parked on the street",
      certified: true,
      badge: "CERTIFIED",
      mileage: "42,000 km",
      fuelType: "Petrol",
      transmission: "Manual",
      location: "JP Nagar, Bangalore"
    },
    {
      id: 6,
      title: "2023 Kia Seltos",
      subtitle: "GTX Plus",
      price: "₹18.90 Lakh",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCV3g_Urv2qtVGyrk0pt5SEIU18kfUIiIdk7ecux_iHMzNq4HRq_ZMXPoh2QdDaUiY6VS5ddcRCude-Cb8TDksbvHHES9tg4Wb7B7GMpEkTDBYampFsLVMI3ovHtK92HVASL9DrcoYiZUnqa2ZdLHQKt5SuugIYeE4uILjubtoE9uiHhxoh2JDbQEFMq-zKPmQfDRgDaAF29PpKhVzjC_4d3zRcFqvKqPDYSC06s0f0ppJyPrQM_Vf2tpxtE1Uspl6KM22LNqoHaJeq",
      alt: "Luxury blue sedan parked in a studio setting",
      certified: false,
      mileage: "5,400 km",
      fuelType: "Petrol",
      transmission: "Automatic",
      location: "Jayanagar, Bangalore"
    }
  ];
  const navigate=useNavigate()

  return (
    <div className="px-4 lg:px-8 w-full flex-1 py-6">
      {/* Breadcrumbs */}
      

      {/* Page Heading */}
      

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white rounded-xl border border-[#f0f2f4] p-5 sticky top-24">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-[#111418]">Filters</h3>
              <button className="text-sm font-medium hover:underline">Reset</button>
            </div>

            {/* Certified Switch */}
            <div className="flex items-center justify-between py-4 border-b border-[#f0f2f4]">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-green-600 filled">verified</span>
                <span className="text-sm font-semibold text-[#111418]">IndiaCars Certified</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input checked className="sr-only peer" type="checkbox"/>
                <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#06C192]"></div>
              </label>
            </div>

            {/* Price Slider - Changed to range input */}
            <div className="py-6 border-b border-[#f0f2f4]">
              <p className="text-sm font-bold text-[#111418] mb-4">Price Range</p>
              <div className="px-2">
                <input 
                  type="range" 
                  min="2" 
                  max="150" 
                  step="1" 
                  className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:shadow [&::-moz-range-thumb]:w-4 [&::-moz-range-thumb]:h-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:shadow"
                />
                <div className="flex justify-between mt-4 text-xs text-[#617589]">
                  <span>₹2 Lakh</span>
                  <span>₹15 Lakh</span>
                </div>
              </div>
            </div>

            {/* Brand Filter */}
            <div className="py-6 border-b border-[#f0f2f4]">
              <p className="text-sm font-bold text-[#111418] mb-3">Make & Model</p>
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox"/>
                  <span className="text-sm text-[#617589] group-hover:text-[#111418]">Maruti Suzuki <span className="text-xs text-gray-400">(450)</span></span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input checked className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox"/>
                  <span className="text-sm text-[#617589] group-hover:text-[#111418]">Hyundai <span className="text-xs text-gray-400">(320)</span></span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox"/>
                  <span className="text-sm text-[#617589] group-hover:text-[#111418]">Tata <span className="text-xs text-gray-400">(180)</span></span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox"/>
                  <span className="text-sm text-[#617589] group-hover:text-[#111418]">Honda <span className="text-xs text-gray-400">(120)</span></span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox"/>
                  <span className="text-sm text-[#617589] group-hover:text-[#111418]">Mahindra <span className="text-xs text-gray-400">(95)</span></span>
                </label>
              </div>
            </div>

            {/* Fuel Type */}
            <div className="py-6 border-b border-[#f0f2f4]">
              <p className="text-sm font-bold text-[#111418] mb-3">Fuel Type</p>
              <div className="flex flex-wrap gap-2">
                <button className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#06C192]/10 text-primary border border-primary/20">Petrol</button>
                <button className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#f0f2f4] text-[#617589] border border-transparent hover:bg-gray-200">Diesel</button>
                <button className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#f0f2f4] text-[#617589] border border-transparent hover:bg-gray-200">CNG</button>
                <button className="px-3 py-1.5 text-xs font-medium rounded-full bg-[#f0f2f4] text-[#617589] border border-transparent hover:bg-gray-200">Electric</button>
              </div>
            </div>

            {/* Transmission */}
            <div className="pt-6">
              <p className="text-sm font-bold text-[#111418] mb-3">Transmission</p>
              <div className="space-y-2">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox"/>
                  <span className="text-sm text-[#617589] group-hover:text-[#111418]">Manual</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input className="rounded border-gray-300 text-primary focus:ring-primary" type="checkbox"/>
                  <span className="text-sm text-[#617589] group-hover:text-[#111418]">Automatic</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        {/* Grid Content */}
        <main className="flex-1">
          {/* Sorting & View Options */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#f0f2f4]">
            <p className="text-sm text-[#617589]">Showing 1 - 9 of 1,240 cars</p>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#617589] hidden sm:inline">Sort by:</span>
              <div className="relative group">
                <button className="flex items-center gap-2 text-sm font-bold text-[#111418] hover:text-primary transition-colors">
                  Recommended
                  <span className="material-symbols-outlined text-[20px]">expand_more</span>
                </button>
              </div>
            </div>
          </div>

          {/* Cars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {cars.map((car) => (
              <div key={car.id} className="group bg-white rounded-xl overflow-hidden border border-[#f0f2f4] hover:shadow-lg transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    alt={car.alt} 
                    src={car.image}
                  />
                  {car.certified && (
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded shadow-sm text-[#111418]">
                      {car.badge || "CERTIFIED"}
                    </div>
                  )}
                  {car.badge && !car.certified && (
                    <div className={`absolute top-3 left-3 ${car.badgeColor || 'bg-blue-600/90'} text-white backdrop-blur text-xs font-bold px-2 py-1 rounded shadow-sm`}>
                      {car.badge}
                    </div>
                  )}
                  <button className="absolute top-3 right-3 size-8 rounded-full bg-white/50 backdrop-blur hover:bg-white flex items-center justify-center transition-colors">
                    <span className="material-symbols-outlined text-white hover:text-red-500 text-[20px]">favorite</span>
                  </button>
                  {car.imagesCount && (
                    <div className="absolute bottom-3 left-3 flex gap-2">
                      <span className="bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                        {car.imagesCount}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-[#111418] truncate">{car.title}</h3>
                      <p className="text-sm text-[#617589]">{car.subtitle}</p>
                    </div>
                    <div className="text-right">
                      <h4 className="text-lg font-black text-primary">{car.price}</h4>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 my-4 text-xs text-[#617589]">
                    <div className="flex items-center gap-1 bg-[#f6f7f8] px-2 py-1 rounded">
                      <span className="material-symbols-outlined text-[14px]">speed</span>
                      {car.mileage}
                    </div>
                    <div className="flex items-center gap-1 bg-[#f6f7f8] px-2 py-1 rounded">
                      <span className="material-symbols-outlined text-[14px]">local_gas_station</span>
                      {car.fuelType}
                    </div>
                    <div className="flex items-center gap-1 bg-[#f6f7f8] px-2 py-1 rounded">
                      <span className="material-symbols-outlined text-[14px]">settings</span>
                      {car.transmission}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-[#617589] mb-4">
                    <span className="material-symbols-outlined text-[16px]">location_on</span>
                    {car.location}
                  </div>
                  <div className="flex gap-2">
                    <button 
                    onClick={()=>navigate('/buycar/view-cardetails')}
                    className="cursor-pointer flex-1 h-9 rounded-lg border border-primary text-primary text-sm font-bold hover:bg-[#06C192]/5 transition-colors">
                      View Details
                    </button>
                    <button 
                    onClick={()=>navigate('/buycar/book-test-drive')}
                    className="cursor-pointer flex-1 h-9 rounded-lg bg-[#06C192] text-white text-sm font-bold hover:bg-[#06A882] transition-colors">
                      Book Test Drive
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-10">
            <nav className="flex items-center gap-2">
              <button className="size-10 flex items-center justify-center rounded-lg border border-[#f0f2f4] text-[#111418] hover:bg-[#f0f2f4]">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="size-10 flex items-center justify-center rounded-lg bg-[#06C192] text-white font-bold">1</button>
              <button className="size-10 flex items-center justify-center rounded-lg border border-[#f0f2f4] text-[#111418] hover:bg-[#f0f2f4]">2</button>
              <button className="size-10 flex items-center justify-center rounded-lg border border-[#f0f2f4] text-[#111418] hover:bg-[#f0f2f4]">3</button>
              <span className="px-2 text-[#617589]">...</span>
              <button className="size-10 flex items-center justify-center rounded-lg border border-[#f0f2f4] text-[#111418] hover:bg-[#f0f2f4]">12</button>
              <button className="size-10 flex items-center justify-center rounded-lg border border-[#f0f2f4] text-[#111418] hover:bg-[#f0f2f4]">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </nav>
          </div>
        </main>
      </div>
    </div>
  );
};

export default BuyCar;