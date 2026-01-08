import React from 'react';

const CarViewDetails = () => {
  return (
    <div className="bg-background-light font-display text-[#111418] min-h-screen flex flex-col">
      

      {/* Main Content */}
      <main className="flex-1 w-full  px-4 lg:px-8 py-6">
        

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column: Media & Details */}
          <div className="w-full lg:w-[65%] flex flex-col gap-8">
            {/* Image Gallery */}
            <div className="bg-white rounded-xl p-2 shadow-sm border border-gray-100">
              {/* Main Image */}
              <div className="relative w-full aspect-video rounded-lg overflow-hidden bg-gray-100 mb-2 group">
                <img alt="Silver Hyundai Creta SUV side view parked on concrete" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClKuMRMm_IFCN3lhFSoyYAT36ji-1oku5FP-SDG43Pav6-yRHvxo7NhuZRFls5Ryp_IMhQ_xjJLQNtvOFT9i8VNyUM8NeHonx3t0lppklAMv6g_hTu1DALYE-7kwaEsrYe4bS3qyZdoy2zG5Pz5x1zmu1TLauBd5ZsSIOlizMPw-k4zkiGpIV_uSFZcjHe8mtLRm9odB2tuEjIRNkk30iT6evg9kvwNBUBTgNU7VwxFNpa8fZzOUFDn2SWP3cFFHoVfj7DVAUtWqyN"/>
                <div className="absolute bottom-4 left-4 flex gap-2">
                  <span className="bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">photo_camera</span> 12 Photos
                  </span>
                </div>
              </div>
              {/* Thumbnails */}
              <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
                <button className="relative min-w-[80px] h-[60px] rounded-md overflow-hidden ring-2 ring-primary ring-offset-2">
                  <img className="w-full h-full object-cover" alt="Silver Hyundai Creta SUV side view" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ7DU4WNTOq29gUHLivlUXUVC8VobzMbg08VL6Ndlil5byOann-drspR6C-mXheaFZW31LMu1nWKnWKi34odGBA7-Uw5FfbNii-NrPKGfH1gPtBPUWYmO1X0RArjG-mNt7PY0d4lsFvVwd9i_sW4WOy0AWm5lqQF_N-NT9UG9U6PqxABIqYL0IsW4WsBCsByXJqCVxL9UaYPTHp4uvta6vFsqUV06yUP_XVTfa08IeJ9lhpzrXwqOkUjrmf6ruEreiDFe-nUJwR0Ne"/>
                </button>
                <button className="relative min-w-[80px] h-[60px] rounded-md overflow-hidden opacity-70 hover:opacity-100 transition-opacity">
                  <img className="w-full h-full object-cover" alt="Car luxury interior dashboard view" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYyodgftD4rVimZgK953kagxVQTZJKE7XIEThfHd8aLMJseW81yX35WT1p0djyFBtMGBxvqvMsM6reNnhY4uu14Q8it7r8vmbZb94GyFOKZMANbvFwzbLKE872GaE2cxNwiI_HEe6PfSu9KYGcXP4L83xBRFBbMf95ObX6Zh5TIG44La1gTth33kOk2lS_Hw21QtXALX0xhwQfcY97rSS4o8H7jYGOBV1T_lEKwVXlDpPKX_VSySqfSHYTnT6aY70g8ejmMzIDZ_D3"/>
                </button>
                <button className="relative min-w-[80px] h-[60px] rounded-md overflow-hidden opacity-70 hover:opacity-100 transition-opacity">
                  <img className="w-full h-full object-cover" alt="Car front view sport angle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbCzR0ggR1odfFTEKKd_zji2xL21FErtRq0W4rjv3O4Q5e2ahm6BkydIbfHwd8_cgHLiwDEk1N7wNBOZhk1-yxBn5RZZZwv3Og6OUm9eukX864zo7yQ15mMCxwAC7cr-qFGFCa77k5wNEA8zDR8pofYVQfzI68RklWhg1VPPS5OpcDT1SMdi9GrjHePbr3k0SUe8qDQ91Hwm1Z1MPE6k0u7ForubZYQ89LvqSCGGmNyRIYKoc4XnhHKthh-lZCNvm86CeJqiSIb6xU"/>
                </button>
                <button className="relative min-w-[80px] h-[60px] rounded-md overflow-hidden opacity-70 hover:opacity-100 transition-opacity">
                  <img className="w-full h-full object-cover" alt="Car back seat leather interior" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrWJ3mLIwF2dufXwKSc_maXlwFf9MvSkHzcGyzbujgJc3J2ETHhE6idj7vrhfthUBqYbIifSz0-N1H5fwJe6dJvPAiyyT8LJ4bcyDoh-N7TqkJEjv3J7Icjep-5OwgVLQSIvlNo28BZMCyx227AqkU_oogRZjZ-xDz01_Keirg1mchxXyE-g-leJOBFNLuBgJv3M6ScNmVtFwPVz1ZQ0UpTAwoIsloSEoi_mTsApCSpx_fORM3cLJbSyFFmzlN2jZNgiBcZKqB-yzR"/>
                </button>
                <button className="relative min-w-[80px] h-[60px] rounded-md overflow-hidden opacity-70 hover:opacity-100 transition-opacity">
                  <img className="w-full h-full object-cover" alt="Car engine bay close up" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA29NiXUxFduGFUnQ5oieB8kVRvM5RrObM1CZ-gm5PeuJGXap6QRVlLunwGyA0JIACZP5yXg4FXaJRzwZiumOmf2I10iOL_rqrBe2UZhsjs5hI6TBOK69mwffC2nPyoV3qOKvC59g5ptxEpdkjbW4quYHtAr8AfBEnaWxLNCHKzAKp7pAI4YjhIxWOak6ZAMa0VUjJ8tZmzy3jEKRBhn3j2DDAfADIuzaDxMViGuo7VLOQ1nsJmiWwMlIDyWY1QH5PbUmW_UBoC2TS2"/>
                </button>
              </div>
            </div>

            {/* Quick Overview Grid */}
            <section className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold mb-4">Car Overview</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">calendar_today</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Year</p>
                    <p className="text-base font-semibold">2018</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">speed</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Kilometers</p>
                    <p className="text-base font-semibold">45,000 km</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">local_gas_station</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Fuel</p>
                    <p className="text-base font-semibold">Petrol</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">settings</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Transmission</p>
                    <p className="text-base font-semibold">Automatic</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Owner</p>
                    <p className="text-base font-semibold">1st Owner</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="size-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined">airline_seat_recline_normal</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium">Seats</p>
                    <p className="text-base font-semibold">5 Seater</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Features & Specs */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-100 flex overflow-x-auto">
                <button className="px-6 py-4 text-sm font-semibold text-primary border-b-2 border-primary whitespace-nowrap">Features</button>
                <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap">Specifications</button>
                <button className="px-6 py-4 text-sm font-medium text-gray-500 hover:text-gray-900 whitespace-nowrap">Inspection Report</button>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold mb-4">Top Features</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-8">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Power Steering</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Anti Lock Braking System</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Driver Airbag</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Automatic Climate Control</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Alloy Wheels</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Front Fog Lights</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Touch Screen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-green-500 text-[20px]">check_circle</span>
                    <span className="text-sm">Navigation System</span>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <a className="text-primary font-semibold text-sm flex items-center hover:underline" href="#">
                    View all features <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Similar Cars */}
            <section>
              <h3 className="text-xl font-bold mb-4">Similar Cars in Mumbai</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Card 1 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
                  <div className="h-40 overflow-hidden relative">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="White compact SUV parked" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsagXEPdpWEgtSIgIidoi14IiRw6NeQibLP0K3w1tTjPVjiY6ECstsPOBtS3cdpY6roO2jIIxhwDHriAmjGL_SvfTJIKY5XlygriNOpJWfYuyJ7tX2eWqu3rEQl6WXv0ZqPYBfDPfKbeiAqf1BTpgJVFl-kIDcKbPJOXSn1QFAd-o8QQtJ1DLslJs2Qy6ardjmNcSd_2CrSxFfv8FGUINjepr-7zSIvl50glg5RQJSj1PJxgMcHBL0QFjp821DPd9OtiGLuryTpu0n"/>
                    <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">15 Photos</div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-base truncate">2019 Kia Seltos HTK</h4>
                    <div className="text-gray-500 text-xs mt-1">42k km • Petrol • Manual</div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-lg font-bold">₹ 10.25 Lakh</span>
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
                  <div className="h-40 overflow-hidden relative">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="Dark grey SUV front view" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGnAtxa2htdwnAo2v4dbwjcspEWHUlj0tuq3vaZcbLqddAAJyIyMHb5razBwzFTZwBE1-n0OCoLUISUSYPikXkb2V-jyM6_2Al8qzEs1Pi_KN6sqPLiMIFTy8nIIbTlvaIlBSWy5TyvITJR5vwqldkeafKZoDGODJetJD3jkV8RAhYgxWaa0JuVu3g_xgtn5sxn1byA_Ih8da7w3zHiQLI9WD40e28L6CKJg6Q0fWpcy3YhQwkT2to8oYaEQ03slbnbXOXr04rhvcz"/>
                    <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">8 Photos</div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-base truncate">2020 Tata Nexon XZ+</h4>
                    <div className="text-gray-500 text-xs mt-1">35k km • Petrol • Manual</div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-lg font-bold">₹ 8.50 Lakh</span>
                    </div>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
                  <div className="h-40 overflow-hidden relative">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="Blue hatchback car side view" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCE0xgSVbHeup11sjPN8rWKiJMHRiKD2P62K9P3y6nDvogKcDPyYPiuvv7l-aGHdT0SRUABFAuHTI4TTKdHCJVls6HfRuRU6UvI2K3Ge0Di73r_9gh0fPg-36wHVfYeA_jie14VKzg6YB1a8wb-Q2fzOZuzeGJ6fxCSULnmzbZrj9AK6y-7Db1x44p974zsLtYCfEid_hO3oYl1t2lnEd9-fhegh8b7wCuHZHaW6e1pn2FUpNWJdHvik3vrJHfxxCXY6sRsnpfeMmUv"/>
                    <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">12 Photos</div>
                  </div>
                  <div className="p-3">
                    <h4 className="font-bold text-base truncate">2018 Honda WR-V VX</h4>
                    <div className="text-gray-500 text-xs mt-1">50k km • Diesel • Manual</div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="text-lg font-bold">₹ 7.80 Lakh</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Rail (Buy Card) */}
          <div className="w-full lg:w-[35%] relative">
            <div className="sticky top-24 flex flex-col gap-6">
              {/* Main Buy Card */}
              <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
                <div className="mb-4">
                  <h1 className="text-2xl font-black leading-tight text-[#111418] mb-2">2018 Hyundai Creta 1.6 SX Automatic</h1>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <span className="material-symbols-outlined text-[18px]">location_on</span>
                    Mumbai, Maharashtra
                  </div>
                </div>
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-3xl font-bold text-[#111418]">₹ 9.50 Lakh</span>
                  <span className="text-sm text-gray-500 mb-1 line-through">₹ 9.80 Lakh</span>
                  <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded mb-1 font-semibold">Fixed Price</span>
                </div>
                {/* Trust Badges */}
                <div className="flex gap-2 mb-6">
                  <div className="flex-1 bg-blue-50 rounded p-2 flex flex-col items-center justify-center text-center">
                    <span className="material-symbols-outlined text-primary mb-1">verified_user</span>
                    <span className="text-[10px] uppercase font-bold text-primary tracking-wide">Inspection Pass</span>
                    <span className="text-[10px] text-gray-500">120 Points</span>
                  </div>
                  <div className="flex-1 bg-blue-50 rounded p-2 flex flex-col items-center justify-center text-center">
                    <span className="material-symbols-outlined text-primary mb-1">history</span>
                    <span className="text-[10px] uppercase font-bold text-primary tracking-wide">Clean History</span>
                    <span className="text-[10px] text-gray-500">Non-Accidental</span>
                  </div>
                </div>
                {/* CTAs */}
                <div className="flex flex-col gap-3">
                  <button className="cursor-pointer w-full h-12 bg-[#06C192] hover:bg-[#06A882] text-white rounded-lg font-bold text-base shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">call</span>
                    Contact Seller
                  </button>
                  <button className="cursor-pointer w-full h-12 bg-white border-2 border-primary text-primary hover:bg-blue-50 rounded-lg font-bold text-base transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined">currency_rupee</span>
                    Make an Offer
                  </button>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-400">Reference ID: #AD-8829103 • Listed 2 days ago</p>
                </div>
              </div>

              {/* Seller Widget */}
              <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-sm text-gray-500 uppercase">Sold By</h4>
                  <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">verified</span> Verified Dealer
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
                    <img className="w-full h-full object-cover" alt="Professional car dealer portrait" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV8GzDCdUku0SQ3OgxZZQaSz_Jm7dJ7PwZjRp7OFGsyOjJuicBOSza_LjHZhLuv0Z-WlpOeEjyAGLNmVze-gAEdVf1Q152dKoFFsVSYOoU90eVeyGKtKFj7vAk0z8dbafY8ENeYnVw4XB4XH-WeD9PoVYCcLJ6jiipIFrcqsTsAw2aTc3VarJYqonWpzwJV8UFaywTDfpWaLxLC3Pm1etWs5eDiXcNJpMlvcej_n3yGxxM10xLjFIsY7XjaiyRUJggMV-gMskSWF2p"/>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg leading-tight">Mumbai Motors</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-yellow-500 material-symbols-outlined text-[16px] fill-current">star</span>
                      <span className="font-bold text-sm">4.8</span>
                      <span className="text-gray-400 text-sm">(124 Reviews)</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex gap-2 mb-3">
                    <div className="w-full h-24 bg-gray-200 rounded-lg overflow-hidden relative">
                      <img className="w-full h-full object-cover opacity-80" alt="Map showing dealer location in Mumbai" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQPU_tISg4VFIVxeWXnR6AWxIJNaWBS_i_KRGxmSakzBVi3U1XlM4yIbBhG-lV7sewKyMscV-mBdXtPj8lWDkQff6BYe4oSHR3viHUo-rO3vKr5Bku_ue8w-hZ_HutlvQ_FXLAcHTYC_XyNX8VRxs_2CwvtupfiC33NMxeMJG-TYlOEHKTWw5mD4vq3iXX1ulTmOLrskIv21FIEolwnfpJv4fHW90L4zPV7VcRVhDEYjQSOsVmGAnq5wv3d0F-dlUJWBnxwfZ8uTsU"/>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button className="bg-white text-gray-900 text-xs font-bold px-3 py-2 rounded shadow-md flex items-center gap-1 hover:bg-gray-50">
                          <span className="material-symbols-outlined text-[14px]">directions</span> Get Directions
                        </button>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 flex items-start gap-2">
                    <span className="material-symbols-outlined text-[16px] mt-0.5 flex-shrink-0">store</span>
                    Shop No 4, Link Road, Andheri West, Mumbai, Maharashtra 400053
                  </p>
                </div>
              </div>

              {/* Safety Tip */}
              <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-yellow-600 mt-0.5">shield</span>
                  <div>
                    <h4 className="font-bold text-sm text-yellow-800">Safety Tip</h4>
                    <p className="text-xs text-yellow-700 mt-1 leading-relaxed">
                      Never make any payments before inspecting the vehicle physically. AutoDekho does not facilitate payments.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

   
    </div>
  );
};

export default CarViewDetails;