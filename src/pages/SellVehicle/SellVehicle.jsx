import React, { useState } from 'react';

const SellVehicle = () => {
  const [vehicleType, setVehicleType] = useState('car');
  const [ownership, setOwnership] = useState('1st');
  const [fuelType, setFuelType] = useState('Petrol');
  const [formData, setFormData] = useState({
    registrationNumber: '',
    year: '',
    make: '',
    model: '',
    variant: '',
    kilometers: '',
    expectedPrice: '',
    fullName: '',
    mobileNumber: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFuelTypeSelect = (type) => {
    setFuelType(type);
  };

  const handleOwnershipSelect = (type) => {
    setOwnership(type);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', {
      vehicleType,
      ...formData,
      fuelType,
      ownership
    });
    alert('Your vehicle details have been submitted. You will receive an instant quote shortly!');
  };

  return (
    <div className="bg-background-light text-slate-900 font-display flex flex-col min-h-screen">
      {/* Main Content Area */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative bg-black/80 py-12 md:py-20 overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            <img 
              className="w-full h-full object-cover" 
              alt="Abstract blurry luxury car background in dark garage" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiJnJQ6ipwW8FDpzaxILgZuoVN0KMlZUTb9jlR_COhtU12AnNsk_JvSrkJO4gM7jt9VsiyGKeyMuie7dHW14413zT4jVaiF4mxIgxeLgkeBwSHQ6HRRfjX6bqRaMMsnyxM6OqR4jdtIzlTcq2NOA9QyI6ShJPfx4D_t9GKciy_sXIY9SKLNhqXIByRRxB0mGHVd7QWAcdrPIFPiwJs4H7GybLB7g1etQZGc5zGO_axkbDzfo0lEfSE5GUSJaiPlh8FZQUD3hHr_6Cq" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background-dark to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4 max-w-2xl">
              Sell your vehicle instantly <span className="text-primary">from home.</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 max-w-xl">
              Get the best price for your car or bike in 3 easy steps. Free inspection, instant payment, and hassle-free paperwork.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
                <span className="text-white text-sm font-medium">Instant Payment</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
                <span className="text-white text-sm font-medium">Free RC Transfer</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                <span className="material-symbols-outlined text-green-400 text-sm">check_circle</span>
                <span className="text-white text-sm font-medium">Best Price Guarantee</span>
              </div>
            </div>
          </div>
        </section>

        {/* Form Layout */}
        <div className=" mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 ">
            {/* Left Column: The Form */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {/* Progress Stepper (Visual) */}
             

              {/* Step 1: Vehicle Type & Registration */}
              <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">category</span>
                    Vehicle Information
                  </h2>
                </div>
                <div className="p-6 flex flex-col gap-6">
                  {/* Type Segmented Control */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">I want to sell my</label>
                    <div className="flex p-1 bg-slate-100 rounded-lg w-full max-w-sm">
                      <label className="flex-1 cursor-pointer">
                        <input 
                          className="peer sr-only" 
                          name="vehicle_type" 
                          type="radio" 
                          value="car"
                          checked={vehicleType === 'car'}
                          onChange={() => setVehicleType('car')}
                        />
                        <div className={`py-2.5 text-center text-sm font-semibold rounded-md transition-all flex items-center justify-center gap-2 ${
                          vehicleType === 'car' 
                            ? 'bg-white text-primary shadow-sm' 
                            : 'text-slate-500'
                        }`}>
                          <span className="material-symbols-outlined text-lg">directions_car</span> Car
                        </div>
                      </label>
                      <label className="flex-1 cursor-pointer">
                        <input 
                          className="peer sr-only" 
                          name="vehicle_type" 
                          type="radio" 
                          value="bike"
                          checked={vehicleType === 'bike'}
                          onChange={() => setVehicleType('bike')}
                        />
                        <div className={`py-2.5 text-center text-sm font-semibold rounded-md transition-all flex items-center justify-center gap-2 ${
                          vehicleType === 'bike' 
                            ? 'bg-white text-primary shadow-sm' 
                            : 'text-slate-500'
                        }`}>
                          <span className="material-symbols-outlined text-lg">two_wheeler</span> Bike
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Reg Number */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Registration Number</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                        <span className="font-bold text-slate-400 text-sm">IND</span>
                      </div>
                      <input 
                        className="bg-white border border-slate-300 text-slate-900 text-lg font-bold rounded-lg focus:ring-primary focus:border-primary block w-full pl-12 p-3 uppercase tracking-wider placeholder:text-slate-400 placeholder:font-normal"
                        placeholder="MH 02 AB 1234"
                        type="text"
                        name="registrationNumber"
                        value={formData.registrationNumber}
                        onChange={handleInputChange}
                      />
                    </div>
                    <p className="mt-1 text-xs text-slate-500">We'll fetch vehicle details automatically if available.</p>
                  </div>

                  {/* Dropdowns Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Manufacturing Year</label>
                      <select 
                        className="w-full rounded-lg border-slate-300 bg-white text-slate-700 focus:ring-primary focus:border-primary py-2.5"
                        name="year"
                        value={formData.year}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Year</option>
                        <option value="2024">2024</option>
                        <option value="2023">2023</option>
                        <option value="2022">2022</option>
                        <option value="2021">2021</option>
                        <option value="2020">2020</option>
                        <option value="2019">2019</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Make</label>
                      <select 
                        className="w-full rounded-lg border-slate-300 bg-white text-slate-700 focus:ring-primary focus:border-primary py-2.5"
                        name="make"
                        value={formData.make}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Brand</option>
                        <option value="Maruti Suzuki">Maruti Suzuki</option>
                        <option value="Hyundai">Hyundai</option>
                        <option value="Tata">Tata</option>
                        <option value="Honda">Honda</option>
                        <option value="Toyota">Toyota</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Model</label>
                      <select 
                        className="w-full rounded-lg border-slate-300 bg-white text-slate-700 focus:ring-primary focus:border-primary py-2.5"
                        name="model"
                        value={formData.model}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Model</option>
                        {/* Models would be populated based on make selection in a real app */}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Variant</label>
                      <select 
                        className="w-full rounded-lg border-slate-300 bg-white text-slate-700 focus:ring-primary focus:border-primary py-2.5"
                        name="variant"
                        value={formData.variant}
                        onChange={handleInputChange}
                      >
                        <option value="">Select Variant</option>
                        {/* Variants would be populated based on model selection in a real app */}
                      </select>
                    </div>
                  </div>

                  {/* Specs Pills */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Fuel Type</label>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          fuelType === 'Petrol' 
                            ? 'border-primary text-primary bg-[#06C192]/5' 
                            : 'bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200'
                        }`}
                        onClick={() => handleFuelTypeSelect('Petrol')}
                      >
                        Petrol
                      </button>
                      <button 
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          fuelType === 'Diesel' 
                            ? 'border-primary text-primary bg-[#06C192]/5' 
                            : 'bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200'
                        }`}
                        onClick={() => handleFuelTypeSelect('Diesel')}
                      >
                        Diesel
                      </button>
                      <button 
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          fuelType === 'CNG' 
                            ? 'border-primary text-primary bg-[#06C192]/5' 
                            : 'bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200'
                        }`}
                        onClick={() => handleFuelTypeSelect('CNG')}
                      >
                        CNG
                      </button>
                      <button 
                        className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
                          fuelType === 'Electric' 
                            ? 'border-primary text-primary bg-[#06C192]/5' 
                            : 'bg-slate-100 text-slate-600 border-transparent hover:bg-slate-200'
                        }`}
                        onClick={() => handleFuelTypeSelect('Electric')}
                      >
                        Electric
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">Ownership</label>
                      <div className="flex rounded-lg shadow-sm">
                        <button 
                          className={`flex-1 py-2 text-sm font-medium border border-slate-300 rounded-l-lg focus:z-10 focus:ring-2 focus:ring-primary transition-colors ${
                            ownership === '1st' 
                              ? 'bg-[#06C192] text-white border-primary' 
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          onClick={() => handleOwnershipSelect('1st')}
                        >
                          1st
                        </button>
                        <button 
                          className={`flex-1 py-2 text-sm font-medium border-t border-b border-r border-slate-300 focus:z-10 focus:ring-2 focus:ring-primary transition-colors ${
                            ownership === '2nd' 
                              ? 'bg-[#06C192] text-white border-primary' 
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          onClick={() => handleOwnershipSelect('2nd')}
                        >
                          2nd
                        </button>
                        <button 
                          className={`flex-1 py-2 text-sm font-medium border-t border-b border-r border-slate-300 rounded-r-lg focus:z-10 focus:ring-2 focus:ring-primary transition-colors ${
                            ownership === '3rd+' 
                              ? 'bg-[#06C192] text-white border-primary' 
                              : 'bg-white text-slate-700 hover:bg-slate-50'
                          }`}
                          onClick={() => handleOwnershipSelect('3rd+')}
                        >
                          3rd+
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Kilometers Driven</label>
                      <div className="relative rounded-md shadow-sm">
                        <input 
                          className="block w-full rounded-lg border-slate-300 bg-white pr-12 focus:border-primary focus:ring-primary sm:text-sm py-2.5"
                          placeholder="e.g. 45000"
                          type="number"
                          name="kilometers"
                          value={formData.kilometers}
                          onChange={handleInputChange}
                        />
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                          <span className="text-slate-500 sm:text-sm">km</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Upload Photos */}
              <div className="bg-surface-light rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">add_a_photo</span>
                    Upload Photos
                  </h2>
                </div>
                <div className="p-6">
                  <div className="border-2 border-dashed border-primary/40 rounded-xl p-8 flex flex-col items-center justify-center bg-[#06C192]/5 hover:bg-[#06C192]/10 transition-colors cursor-pointer group">
                    <div className="bg-white p-3 rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
                      <span className="material-symbols-outlined text-primary text-3xl">cloud_upload</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">Click to upload or drag photos</h3>
                    <p className="text-xs text-slate-500 text-center max-w-xs">
                      Upload at least 4 photos (Front, Back, Left, Right) for better price estimation.
                    </p>
                  </div>
                  <div className="mt-4 grid grid-cols-4 gap-4">
                    {/* Thumbnails placeholders */}
                    <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 text-xs text-slate-400">
                      Front
                    </div>
                    <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 text-xs text-slate-400">
                      Back
                    </div>
                    <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 text-xs text-slate-400">
                      Side
                    </div>
                    <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200 text-xs text-slate-400">
                      Interior
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Contact & Price */}
              <div className="bg-surface-light rounded-xl shadow-lg border border-slate-200 overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">person</span>
                    Your Details
                  </h2>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-1 md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Expected Price (₹)</label>
                    <div className="relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-slate-500 sm:text-sm">₹</span>
                      </div>
                      <input 
                        className="block w-full rounded-lg border-slate-300 bg-white pl-7 py-3 focus:border-primary focus:ring-primary font-bold text-lg"
                        placeholder="0.00"
                        type="text"
                        name="expectedPrice"
                        value={formData.expectedPrice}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input 
                      className="w-full rounded-lg border-slate-300 bg-white py-2.5 focus:border-primary focus:ring-primary"
                      placeholder="Enter your name"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
                    <div className="relative rounded-md shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none border-r border-slate-200 pr-2 my-1">
                        <span className="text-slate-500 sm:text-sm font-medium">+91</span>
                      </div>
                      <input 
                        className="block w-full rounded-lg border-slate-300 bg-white pl-16 py-2.5 focus:border-primary focus:ring-primary"
                        placeholder="98765 43210"
                        type="tel"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="col-span-1 md:col-span-2 pt-4">
                    <button 
                      className="w-full bg-[#06C192] hover:bg-[#06C192]-dark text-white font-bold py-4 rounded-xl text-lg shadow-lg shadow-primary/30 transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                      onClick={handleSubmit}
                    >
                      Get Instant Quote
                      <span className="material-symbols-outlined">arrow_forward</span>
                    </button>
                    <p className="text-center text-xs text-slate-500 mt-4">
                      By submitting, you agree to our Terms & Privacy Policy.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Sidebar & Trust */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              {/* Trust Card */}
              <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 sticky top-24">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Why Sell on WheelDeal?</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="size-10 rounded-full bg-teal-50 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary">payments</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Instant Payment</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Money transferred directly to your bank account within minutes of the deal.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="size-10 rounded-full bg-teal-50 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary">door_front</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Doorstep Inspection</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Our experts come to your location. No need to visit any branch.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="size-10 rounded-full bg-teal-50 flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-primary">description</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">Free Paperwork</h4>
                      <p className="text-xs text-slate-500 mt-1">
                        We handle all RC transfer and legal paperwork for free.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="flex -space-x-2">
                      <img 
                        className="size-8 rounded-full border-2 border-white" 
                        alt="User avatar" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQIgR0vw2FfWsx8kzg90JxA8MJNaTMLxqP-0Vlx0FZvnJ-zEvPdz2sH90bn6KfnEaCe66K8ik2dlVAYgYWJ1rHzcJd7uttz0UFS18cS3HHFORTvUqakb-ytxFZR7z2DTrxNEo9TV9wMrnkiydnBM8tWkpt_DDYXPLSBMP7lDv7rbIC-7ourje4bmUfyD2ZNJbOfEJDq1l8x6YzP8TeoSonfPFqwfyq8CQ3W8kmTIxASngRh3yzP2U4EBA4TRj_LbJMj_hNWZV9SXe8" 
                      />
                      <img 
                        className="size-8 rounded-full border-2 border-white" 
                        alt="User avatar" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmf37VxpjTut3KS9vmaps3SQ-MttTIoCb1JM_qlsZZrYUklaAMxEUss8Yr6zq3PwGZhLosjk2-rSxPyAIiNV-enXtfecu2Qy8a7N0npl55P6G0DvHsRWUR371WavpG_5ubTWiFRdurdaZXA83QQZqg4Q8DU91y_25H2IVuKUUvJo4riPs4ezkjANxgTFl3adO5Bnv8VtRCGcez83YCX3k2PmFPxT4rUBNYOXPOWNsTl6Yus8rm5N94bzKsgJE-jdO6A3haoN9Wf4kr" 
                      />
                      <img 
                        className="size-8 rounded-full border-2 border-white" 
                        alt="User avatar" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsxVlnJMMN3QReOvwrUAmZomkr4casD3geA-OZCXAPYvDcxEmrqQ7ZmqaobYymOqNRdbkflpI_c0P-OPiiKRNRi4RRQk93Kc5aSBsdMZZu6HvFsE7vyuRWH2VDSFsRErs9rO4dI-HvN2UILrS0IdNBgHGHAQMN2DRHmxUH6EHFXLp-uzalzLBojZe-H6F0wXiav_jOUBBm5M8TQOCz7w5JBEj2FteQ3ZYWeF6wNswglFeoRhVETLc00qp7c9IC6utOp6DyH52v1pmm" 
                      />
                    </div>
                    <span className="text-xs font-bold text-slate-600">10k+ Happy Sellers</span>
                  </div>
                  <div className="flex items-center text-yellow-400 text-sm gap-0.5">
                    <span className="material-symbols-outlined text-sm fill-current">star</span>
                    <span className="material-symbols-outlined text-sm fill-current">star</span>
                    <span className="material-symbols-outlined text-sm fill-current">star</span>
                    <span className="material-symbols-outlined text-sm fill-current">star</span>
                    <span className="material-symbols-outlined text-sm fill-current">star_half</span>
                    <span className="text-slate-400 text-xs ml-2 text-black">(4.8/5 Rating)</span>
                  </div>
                </div>
              </div>

              {/* FAQ Teaser */}
              <div className="bg-[#06A882] rounded-xl shadow-lg p-6 text-white text-center">
                <span className="material-symbols-outlined text-4xl mb-2 opacity-80">support_agent</span>
                <h3 className="font-bold text-lg mb-2">Need Help?</h3>
                <p className="text-sm text-blue-100 mb-4">
                  Our experts can help you estimate your car's value over a call.
                </p>
                <button className="bg-white text-blue-600 w-full py-2 rounded-lg font-bold text-sm hover:bg-teal-50 transition-colors">
                  Call 1800-123-4567
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SellVehicle;