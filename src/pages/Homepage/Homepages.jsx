import React, { useState } from 'react';
import './Homepage.css';
import { useNavigate } from 'react-router-dom';

const Homepages = () => {
const [activeTab, setActiveTab] = useState('car');
const navigate=useNavigate();

  return (
    <main className="flex-1 flex flex-col items-center w-full">
        {/* Hero & Search Section */}
        <div className="w-full relative bg-slate-900">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0 opacity-60">
            <img 
              alt="Modern silver car parked on an asphalt road at sunset" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVSRn6m3u_jxQa0E0UMu3mYwFlAi0PBXWiM5opjFa5jXuPo2VfTyvTdrwdv0PmEE7AZ2tFOBbJ1nHOeNQbe3U5rNaFIgaiF_xb0YVPMImHZoMpAqJqUIJln9jpFNMUY1_BmfYdgJmptbnMYnj9qTMoRIYGHSNuWs7iP2Rq7_BcoAVXKKTJGD8NGrh8ukCkCadQ9uZI85SmtW9PnlqtJVf7DzRLFTQL7x0VKU1RGeIHqkdbaDk-dheIG2Mra3bQdGl2C-kifEk_KNSp"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-0"></div>
          
          <div className="relative z-10 layout-container flex flex-col items-center justify-center py-16 md:py-24 px-4 w-full max-w-[1200px] mx-auto">
            <div className="text-center mb-10 max-w-3xl">
              <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight mb-4 drop-shadow-lg">
                Find your dream ride today
              </h1>
              <p className="text-slate-200 text-lg md:text-xl font-medium drop-shadow-md">
                Quality checked. Warranty backed. Certified Used Cars at Best Prices.
              </p>
            </div>
            
            {/* Search Card */}
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-[800px] overflow-hidden border border-slate-100">
              {/* Tabs */}
              <div className="flex border-b border-slate-200">
  <button
    onClick={() => setActiveTab('car')}
    className={`cursor-pointer flex-1 py-4 text-center border-b-2 font-bold text-sm md:text-base transition-colors
      ${activeTab === 'car'
        ? 'border-primary bg-primary/5 text-primary'
        : 'border-transparent text-slate-500 hover:text-slate-700'
      }`}
  >
    Buy Car
  </button>

  <button
    onClick={() => setActiveTab('bike')}
    className={`cursor-pointer flex-1 py-4 text-center border-b-2 font-bold text-sm md:text-base transition-colors
      ${activeTab === 'bike'
        ? 'border-primary bg-primary/5 text-primary'
        : 'border-transparent text-slate-500 hover:text-slate-700'
      }`}
  >
    Buy Bike
  </button>
</div>

              
              {/* Search Inputs */}
              <div className="p-6">
                <div className="flex flex-col md:flex-row gap-4 mb-4">
                  <div className="flex-1 relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                    <input 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 text-slate-900 placeholder:text-slate-400" 
                      placeholder={
  activeTab === 'car'
    ? 'Search Car by Make, Model, or Variant'
    : 'Search Bike by Brand or Model'
}
 
                      type="text"
                    />
                  </div>
                  <button className="bg-[#06C192] hover:bg-[#06A882] text-white font-bold py-3 px-8 rounded-lg shadow-lg shadow-[#06C192]/30 transition-all duration-300 cursor-pointer transform active:scale-95 whitespace-nowrap">
                    {activeTab === 'car' ? 'Search Cars' : 'Search Bikes'}
                  </button>
                </div>
                
                {/* Chips / Quick Filters */}
                <div className="flex flex-wrap gap-3 items-center">
<span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-1">
  Quick Filters ({activeTab === 'car' ? 'Cars' : 'Bikes'})
</span>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 hover:border-primary/50 transition-colors group">
                    <span className="text-slate-700 text-sm font-medium">Budget</span>
                    <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-[18px]">expand_more</span>
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 hover:border-primary/50 transition-colors group">
                    <span className="text-slate-700 text-sm font-medium">Make</span>
                    <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-[18px]">expand_more</span>
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 hover:border-primary/50 transition-colors group">
                    <span className="text-slate-700 text-sm font-medium">Year</span>
                    <span className="material-symbols-outlined text-slate-400 group-hover:text-primary text-[18px]">expand_more</span>
                  </button>
                  <button className="ml-auto text-primary text-sm font-bold hover:underline">Advanced Search</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Browse by Body Type */}
        <section className="w-full px-4 py-12">
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-6">Browse by Type</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: 'directions_car', label: 'Hatchback' },
              { icon: 'airport_shuttle', label: 'Sedan' },
              { icon: 'local_shipping', label: 'SUV' },
              { icon: 'stars', label: 'Luxury' },
              { icon: 'two_wheeler', label: 'Bikes' },
              { icon: 'electric_car', label: 'Electric' }
            ].map((category, index) => (
              <a 
                key={index}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-white border border-slate-100 hover:border-primary hover:shadow-lg transition-all group" 
                href="#"
              >
                <span className={`material-symbols-outlined text-4xl text-slate-400 group-hover:text-primary mb-2`}>
                  {category.icon}
                </span>
                <span className="text-sm font-medium text-slate-700 group-hover:text-primary">
                  {category.label}
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Featured Cars Section */}
        <section className="w-full bg-white py-12 border-y border-slate-100">
          <div className=" px-4">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Featured Cars</h2>
                <p className="text-slate-500 mt-1">Handpicked quality cars for you</p>
              </div>
              <h1 className="text-primary font-bold text-sm flex items-center gap-1 hover:underline" 
              onClick={() => navigate('/buycar')}
              >
                View All <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </h1>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "2019 Hyundai Creta",
                  subtitle: "SX 1.6 Petrol • Manual",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp26EkrIoopuUS095sWLaNACEV3FaudJMuo7dY0VnsM_-yaRlkVpB4edLb1MrtLkPlMkBN84I8X25wU2euhusGKffGl1QFwGbq6pGILfiw7fz_0Q0FSgUFWl5NFagfdUCJ-5mvXEsyaLZ4cTz4w8LU9y71cr3q4CMugRBt89Abya1iWNRf7rtgis0okbGeOFnZvpBUw6v7YwQWR5Ehj_c8E72kc5VxTXsSRSA-ktY5E8Fa0n1rMOVJVSqC3QsC7fxjMWNhBFBnqAIf",
                  tag: "Certified",
                  tagColor: "bg-primary",
                  km: "35k km",
                  fuel: "Petrol",
                  owner: "1st Owner",
                  price: "₹ 9.50 Lakh"
                },
                {
                  title: "2021 Maruti Suzuki Swift",
                  subtitle: "ZXI Plus • Automatic",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwoi3MRell_aVEgzhdKffB7trDx5RPLVutfzoTDMO9nqAGSslaLIGsp4wHoon6uAtW3hObOOJBEuC13Jrpj8skHMEcsllqtokkK2MmoYYiG3lO_CKRB0NLaF77P2M1wlN_EiQGyDEcS7e-HGPaPZV3MoJPBVLHT7U8beevvbWwLHeZeWUj94UPcNH2N_J9ZtSA4d8e27DOZxjSa34nCulBrntVzEHCcxIg_8GO3DCD4v6VK-tzYBTENB-ncUhFbcNPCm2t61tP00SX",
                  tag: "Certified",
                  tagColor: "bg-primary",
                  km: "18k km",
                  fuel: "Petrol",
                  owner: "1st Owner",
                  price: "₹ 7.25 Lakh"
                },
                {
                  title: "2020 Honda City",
                  subtitle: "ZX CVT • Automatic",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxn7kiW-VRqD7CKo1YK2lkQ8y8JRU5hPJb5z1jwuJxGxlc8GacKuNct8EM08iRTtoRe7JjVIMXX47yuHbN9CtZRfQwPm8KzA7p6ttjVSQiqIX0-_cRO3NJlNIrwCvfaTGPXblkDcoT5aMsMBqyffc4n_FO1d33i-bjH129WdfkS_nEtHn810sRF_N1u3C6MI5hU3vkrSjx5tpSfeOtbkVkKKt-Jh19Rf3YRolnfZBakEHwEkklZI8PXOie0GCTZDd2rHFYlKtfJax0",
                  tag: "Top Deal",
                  tagColor: "bg-green-600",
                  km: "42k km",
                  fuel: "Petrol",
                  owner: "2nd Owner",
                  price: "₹ 10.80 Lakh"
                },
                {
                  title: "2022 Tata Nexon",
                  subtitle: "XZ Plus • Manual",
                  image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDfjtVRbjsIJGANfkoUhfrPGbLm85n7v5ZPbh7sFWVU9S_pyX1uD3Ail5IL-Iit-T9vPxjBWL7IzPBvFV_sPZHwIsedcjuIcDwS4MEE7gUT9D2RhFMtb84ArvuEaPJolV3gQXraAuFX8lJ-88kb2epy2eL0M5f6prlnFcOp5NlKIArGv5MhOZXXh6zodvJb4eJ1Ak2dlMiR-Ielnft-Q3yUojWO40d7lZmR8JW2KlODY2qrWe-rWx5iG4thDRfGiVunA5bWhHRvGHjG",
                  tag: "Certified",
                  tagColor: "bg-primary",
                  km: "12k km",
                  fuel: "Diesel",
                  owner: "1st Owner",
                  price: "₹ 11.20 Lakh"
                }
              ].map((car, index) => (
                <div key={index} className="group bg-slate-50 rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      alt={car.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                      src={car.image}
                    />
                    <div className={`absolute top-2 left-2 ${car.tagColor} text-white text-xs font-bold px-2 py-1 rounded`}>
                      {car.tag}
                    </div>
                    <button className="absolute top-2 right-2 p-1.5 bg-black/30 text-white rounded-full hover:bg-white hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined text-[20px]">favorite</span>
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-slate-900 truncate">{car.title}</h3>
                    <p className="text-slate-500 text-sm mb-3">{car.subtitle}</p>
                    <div className="flex items-center gap-3 text-xs text-slate-600 mb-4">
                      <span className="flex items-center gap-1 bg-slate-200 px-2 py-1 rounded">
                        <span className="material-symbols-outlined text-[14px]">speed</span>
                        {car.km}
                      </span>
                      <span className="flex items-center gap-1 bg-slate-200 px-2 py-1 rounded">
                        <span className="material-symbols-outlined text-[14px]">local_gas_station</span>
                        {car.fuel}
                      </span>
                      <span className="flex items-center gap-1 bg-slate-200 px-2 py-1 rounded">
                        {car.owner}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                      <div>
                        <p className="text-xs text-slate-400">Price</p>
                        <p className="text-lg font-black text-slate-900">{car.price}</p>
                      </div>
                      <a className="text-primary font-bold text-sm hover:underline" href="#">View Details</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trending Bikes Section */}
        <section className="w-full  px-4 py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Trending Bikes</h2>
              <p className="text-slate-500 mt-1">Ride away with the best two-wheelers</p>
            </div>
            <h1 
            onClick={() => navigate('/buybike')}
            
            className="text-primary font-bold text-sm flex items-center gap-1 hover:underline" >
              View All <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </h1>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Royal Enfield Classic 350",
                subtitle: "2021 • Gunmetal Grey",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBMFwTlO75gDCGwhl5twEgBRBCxFlz0MPO4FfvtX-LXAfv6cRSTpsq7tdiPBOZkBedvdf-l1S8ukGddjtM3FXnJMwe4r-XKqTMRnSCwyEq_doRotnhawOUnWigskjNz4K-trHUA3uqvDZyAv9s4CIan01_wWaPF2zSPqwPgddB1oHPX9UuqPlMJPgnuk1PJUoNtLnEeBB8aaVvzrykElSo1WAvd0h5oQbr1GRxj8OO0_2k8lnSxmTQgj_EOCmhDInf35k-Z6YA1ehvh",
                km: "12k km",
                price: "₹ 1.85 Lakh"
              },
              {
                title: "KTM Duke 200",
                subtitle: "2022 • Orange/Black",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsgswmtUUofjIh3ERWv36wmNS946L5ts-OXTRanx-M-KeR16hQ9ebWDTXTkQ8X55IQ09ReyJuHEkd7BuLHog7aOPPfr6jQ4JlJYMYFWURXR5llaGucNhvrDO88pOvYGmi1IEHAMOZxcK7euaeG-uqlI1Zd7P0ovw2MPIXWwLb0l6Hui5fjmLeyaz5cVbvkwrGcilU8v725Ww48msd90HCk7xIFOn_CXqDq_SdymFbsdwWnO-_o8PS6_fiZNCfiZjNTa_KA7OsrbUts",
                km: "5,400 km",
                price: "₹ 1.60 Lakh"
              },
              {
                title: "TVS Jupiter",
                subtitle: "2020 • Matte Blue",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuth9S1xA4yci8JCV6q7zI_ZhlGXcPLVCSNhwic9Cqg8llZQJ6Lir5xBnAE5u1Gj0-tQhysAtOIUpQC2OAulST5VZ8CgRTfP7WI20ekfJKc5mcFsGlCkOGUxo-j7Zt3uVrrA9tMHtU8uIcZYC7fgZGgBgn186Oa9COBtwZxOUm-G6FCti3PXFNovDmeMz6QduswNIwqMbKXu_yNklljqxRqwNZe-WooNCVQ2ewLTaeHKOP60TuBL5h4xQfx3YiGOwZNidEXxKeNOsL",
                km: "22k km",
                price: "₹ 65,000"
              },
              {
                title: "Bajaj Avenger 220",
                subtitle: "2019 • Cruise Black",
                image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB0Om3mmoYAcYohQjAOFV5bFyIf5pSKZ1BKFON3G3C4MEFpK8uPFz9a27Uc-m6qiWi9lWfTBz7-g0Ix8fdS5zvTIMSUb2d9jBmSYk6gSDTfNoHBGc4AMaToNL_NzuslFGzW4Ay3ptOTlgwmGxDUC5WCaOBVW64BVRMGfAxPfszoy89Tqgkz3_o0S7TIs3mWoco8ivcVoNg_BjsyHq0uY6C2YOWoCARfmCM1WqWRgWgWWL_MZzZA2YjGRYxGIOdMqG4MXBTSlbr7HteU",
                km: "28k km",
                price: "₹ 95,000"
              }
            ].map((bike, index) => (
              <div key={index} className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden bg-gray-100">
                  <img 
                    alt={bike.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={bike.image}
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-bold text-slate-900 truncate">{bike.title}</h3>
                  <p className="text-slate-500 text-sm mb-3">{bike.subtitle}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                    <div className="flex items-center gap-1 text-slate-500 text-xs">
                      <span className="material-symbols-outlined text-sm">speed</span> {bike.km}
                    </div>
                    <p className="text-lg font-black text-slate-900">{bike.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="w-full bg-slate-50 py-16 border-t border-slate-200">
          <div className=" mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Why Motofy India?</h2>
            <p className="text-slate-500 mb-12 max-w-2xl mx-auto">
              We ensure every vehicle meets the highest standards so you can drive with peace of mind.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: "verified_user",
                  title: "140-Point Inspection",
                  description: "Every car passes a rigorous 140-point quality check by our expert engineers."
                },
                {
                  icon: "handshake",
                  title: "12-Month Warranty",
                  description: "Get comprehensive warranty coverage for engine and gearbox for a full year."
                },
                {
                  icon: "published_with_changes",
                  title: "7-Day Return",
                  description: "Don't love the car? Return it within 7 days for a full refund, no questions asked."
                }
              ].map((feature, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="size-16 rounded-full bg-blue-100 flex items-center justify-center text-primary mb-4">
                    <span className="material-symbols-outlined text-4xl">{feature.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-500 text-sm px-6">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter / CTA */}
        <section className="w-full py-16 px-4 bg-[#06C192]">
          <div className=" flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold mb-2 ">Sell your car for the best price</h2>
              <p className=" text-lg">Get an instant offer in minutes. Free doorstep inspection.</p>
            </div>
            <button className="bg-white text-primary font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-slate-50 transition-colors whitespace-nowrap">
              Get Instant Quote
            </button>
          </div>
        </section>
      </main>
  );
};

export default Homepages;