import React, { useState, useEffect } from 'react';

const CarBookingTest = () => {
  // State for selected date and time
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [bookedSlots, setBookedSlots] = useState({}); // To track booked slots per date
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    agreedToTerms: false
  });

  // Initialize with today's date
  useEffect(() => {
    const today = new Date();
    setSelectedDate(today);
    generateTimeSlots(today);
  }, []);

  // Generate time slots for a given date
  const generateTimeSlots = (date) => {
    const slots = [];
    const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17]; // 9 AM to 5 PM
    const dayOfWeek = date.getDay();
    
    // Mock booked slots - in real app, this would come from API
    const mockBookedForToday = ['11:30 AM'];
    const mockBookedForSaturday = ['9:00 AM', '10:00 AM']; // Saturday example
    
    hours.forEach(hour => {
      const timeString = hour >= 12 
        ? `${hour === 12 ? 12 : hour - 12}:00 ${hour >= 12 ? 'PM' : 'AM'}`
        : `${hour}:00 AM`;
      
      const timeString30 = hour >= 12 
        ? `${hour === 12 ? 12 : hour - 12}:30 ${hour >= 12 ? 'PM' : 'AM'}`
        : `${hour}:30 AM`;
      
      // Check if slot is booked (mocked logic)
      let isBooked = false;
      if (date.toDateString() === new Date().toDateString()) {
        isBooked = mockBookedForToday.includes(timeString) || mockBookedForToday.includes(timeString30);
      }
      if (dayOfWeek === 6) { // Saturday
        isBooked = mockBookedForSaturday.includes(timeString) || mockBookedForSaturday.includes(timeString30);
      }
      
      // Add full hour slot
      slots.push({
        time: timeString,
        available: !isBooked && hour !== 11, // 11:00 AM is selected by default in your UI
        period: hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening'
      });
      
      // Add half hour slot for hours before 5 PM
      if (hour < 17) {
        slots.push({
          time: timeString30,
          available: !isBooked,
          period: hour < 12 ? 'Morning' : hour < 17 ? 'Afternoon' : 'Evening'
        });
      }
    });
    
    setAvailableTimeSlots(slots);
  };

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    // First day of the month
    const firstDay = new Date(year, month, 1);
    // Last day of the month
    const lastDay = new Date(year, month + 1, 0);
    // Day of week for first day (0 = Sunday, 1 = Monday, etc.)
    const firstDayOfWeek = firstDay.getDay();
    // Total days in month
    const daysInMonth = lastDay.getDate();
    
    const days = [];
    
    // Add empty cells for days before first day of month
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isToday = date.toDateString() === today.toDateString();
      const isPast = date < today;
      const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
      const isWeekend = date.getDay() === 0 || date.getDay() === 6; // 0 = Sunday, 6 = Saturday
      
      // Mock: Mark some dates as unavailable (e.g., Sundays)
      const isUnavailable = isPast || isWeekend;
      
      days.push({
        date,
        day,
        isToday,
        isPast,
        isSelected,
        isUnavailable,
        isWeekend
      });
    }
    
    return days;
  };

  // Handle date selection
  const handleDateSelect = (date) => {
    if (date.isPast || date.isUnavailable) return;
    
    setSelectedDate(date.date);
    generateTimeSlots(date.date);
    setSelectedTime(''); // Reset time when date changes
  };

  // Handle time selection
  const handleTimeSelect = (time) => {
    if (!time.available) return;
    setSelectedTime(time.time);
  };

  // Navigate to previous/next month
  const handleMonthChange = (direction) => {
    const newMonth = new Date(currentMonth);
    if (direction === 'prev') {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };

  // Format month and year for display
  const formatMonthYear = (date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime) {
      alert('Please select a date and time for your test drive.');
      return;
    }
    
    if (!formData.agreedToTerms) {
      alert('Please agree to the Terms of Service and Privacy Policy.');
      return;
    }
    
    // Format the selected date
    const formattedDate = selectedDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    console.log('Test Drive Booking Details:', {
      ...formData,
      selectedDate: formattedDate,
      selectedTime,
      vehicle: '2019 Honda City ZX CVT',
      price: '₹ 9.50 Lakh',
      location: 'Mumbai, Andheri West'
    });
    
    // In a real app, you would make an API call here
    alert(`Test drive confirmed for ${formattedDate} at ${selectedTime}. Confirmation will be sent to ${formData.mobileNumber}`);
  };

  // Group time slots by period
  const groupTimeSlotsByPeriod = () => {
    const grouped = {
      Morning: [],
      Afternoon: [],
      Evening: []
    };
    
    availableTimeSlots.forEach(slot => {
      if (grouped[slot.period]) {
        grouped[slot.period].push(slot);
      }
    });
    
    return grouped;
  };

  const calendarDays = generateCalendarDays();
  const groupedTimeSlots = groupTimeSlotsByPeriod();

  return (
    <div className="bg-background-light text-[#111418] font-display overflow-x-hidden w-full">
      <div className="relative flex min-h-screen flex-col">
        {/* Main Content */}
        <main className="flex-1 flex justify-center py-5 px-4 md:px-10">
          <div className="w-full max-w-[1200px] flex flex-col gap-8">
            {/* Page Heading */}
            <div className="flex flex-col gap-2 pt-4">
              <h1 className="text-[#111418] text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Schedule Your Test Drive</h1>
              <p className="text-[#617589] text-base font-normal leading-normal">Experience the ride before you buy. Safe and sanitized vehicles.</p>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Vehicle Summary (Sticky) */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <div className="flex flex-col rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] bg-white overflow-hidden border border-gray-100">
                  <div 
                    className="w-full h-48 bg-center bg-no-repeat bg-cover" 
                    alt="Side profile of a silver Honda City parked on a paved road" 
                    style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBQYg_SD-QWdYY0MQM9YiMAa1ZJvpT0UMuQPrPqtV2Obs2y_imb-UwCiZK5k9L6Ra0SpnUKTh3U_ioRcCID-rMBdOPnMQs2ZeFfskHCC_AZgSDhf_FUKjxZp_OIFuW4pw3lzzOGVqassRhv71_3yVSsfFCS6NiQkmfsLE9VCpCuPY-Pq4BmiKpTKl6WOoJr1s3W4wRzm4Qd6430R2rG8clQpUuIE5_oK6u8PHHvLmtjQN4JSEPWSQvZYiUZSS-7iJYno8JpJcg7_KkI")'}}
                  ></div>
                  <div className="flex flex-col gap-4 p-5">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <p className="text-[#111418] text-xl font-bold leading-tight">2019 Honda City ZX CVT</p>
                      </div>
                      <p className="text-[#617589] text-sm font-normal">Sedan • Automatic</p>
                    </div>
                    <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-2 text-[#617589] text-sm">
                        <span className="material-symbols-outlined text-lg">local_gas_station</span>
                        <span>Petrol</span>
                        <span className="mx-1">•</span>
                        <span className="material-symbols-outlined text-lg">speed</span>
                        <span>24,000 km</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#617589] text-sm">
                        <span className="material-symbols-outlined text-lg">location_on</span>
                        <span>Mumbai, Andheri West</span>
                      </div>
                    </div>
                    <div className="mt-2 pt-4 border-t border-gray-100">
                      <p className="text-primary text-2xl font-bold">₹ 9.50 Lakh</p>
                      {selectedDate && selectedTime && (
                        <div className="mt-2 text-sm text-[#06C192] font-medium">
                          <span className="material-symbols-outlined align-middle text-base mr-1">calendar_month</span>
                          {selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} • {selectedTime}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 text-[#617589] text-xs font-medium">
                    <span className="material-symbols-outlined text-green-600 text-xl">sanitizer</span>
                    <span>Fully Sanitized</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#617589] text-xs font-medium">
                    <span className="material-symbols-outlined text-blue-600 text-xl">verified_user</span>
                    <span>No Obligation</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Booking Form */}
              <div className="lg:col-span-8 flex flex-col gap-8 pb-10">
                {/* Step 1: Select Date */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center size-8 rounded-full bg-[#06C192]/10 text-primary font-bold text-sm">1</div>
                    <h3 className="text-[#111418] text-xl font-bold">Select Date</h3>
                  </div>

                  {/* Calendar Component */}
                  <div className="max-w-md mx-auto lg:mx-0">
                    <div className="flex items-center justify-between mb-4 px-2">
                      <button 
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        onClick={() => handleMonthChange('prev')}
                      >
                        <span className="material-symbols-outlined text-[#111418]">chevron_left</span>
                      </button>
                      <p className="text-[#111418] text-base font-bold">
                        {formatMonthYear(currentMonth)}
                      </p>
                      <button 
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        onClick={() => handleMonthChange('next')}
                      >
                        <span className="material-symbols-outlined text-[#111418]">chevron_right</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-y-2">
                      <div className="text-[#617589] text-xs font-bold text-center py-2">S</div>
                      <div className="text-[#617589] text-xs font-bold text-center py-2">M</div>
                      <div className="text-[#617589] text-xs font-bold text-center py-2">T</div>
                      <div className="text-[#617589] text-xs font-bold text-center py-2">W</div>
                      <div className="text-[#617589] text-xs font-bold text-center py-2">T</div>
                      <div className="text-[#617589] text-xs font-bold text-center py-2">F</div>
                      <div className="text-[#617589] text-xs font-bold text-center py-2">S</div>

                      {/* Calendar Days */}
                      {calendarDays.map((day, index) => (
                        day ? (
                          <button
                            key={index}
                            onClick={() => handleDateSelect(day)}
                            disabled={day.isPast || day.isUnavailable}
                            className={`cursor-pointer h-10 w-full flex items-center justify-center rounded-full text-sm transition-all ${
                              day.isSelected
                                ? 'text-white bg-[#06C192] font-bold shadow-md shadow-blue-500/30'
                                : day.isToday
                                ? 'text-[#06C192] border border-[#06C192] bg-[#06C192]/10 font-medium'
                                : day.isPast || day.isUnavailable
                                ? 'text-gray-400 cursor-not-allowed'
                                : 'text-[#111418] hover:bg-gray-100'
                            }`}
                          >
                            {day.day}
                          </button>
                        ) : (
                          <div key={index}></div>
                        )
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 2: Select Time */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center size-8 rounded-full bg-[#06C192]/10 text-primary font-bold text-sm">2</div>
                    <h3 className="text-[#111418] text-xl font-bold">Select Time Slot</h3>
                  </div>

                  <div className="space-y-4">
                    {Object.entries(groupedTimeSlots).map(([period, slots]) => (
                      slots.length > 0 && (
                        <div key={period}>
                          <p className="text-sm font-medium text-[#617589] mb-3 uppercase tracking-wider">{period}</p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {slots.map((slot, index) => (
                              <button
                                key={index}
                                onClick={() => handleTimeSelect(slot)}
                                disabled={!slot.available}
                                className={`cursor-pointer py-2 px-4 rounded-lg border text-sm font-medium transition-all ${
                                  selectedTime === slot.time
                                    ? 'bg-[#06C192] text-white border-primary shadow-md shadow-blue-500/20'
                                    : !slot.available
                                    ? 'border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed'
                                    : 'border-gray-200 text-[#111418] hover:border-primary hover:text-primary'
                                }`}
                              >
                                {slot.time}
                              </button>
                            ))}
                          </div>
                        </div>
                      )
                    ))}
                  </div>
                </div>

                {/* Step 3: Your Details */}
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex items-center justify-center size-8 rounded-full bg-[#06C192]/10 text-primary font-bold text-sm">3</div>
                    <h3 className="text-[#111418] text-xl font-bold">Your Details</h3>
                  </div>

                  <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-sm font-medium text-[#111418]">Full Name</label>
                      <input 
                        className="flex w-full h-12 items-center justify-center rounded-lg border border-[#d1d5db] bg-white px-4 text-base text-[#111418] placeholder:text-[#9ca3af] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" 
                        placeholder="e.g. Rahul Sharma" 
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-[#111418]">Mobile Number</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                            <span className="text-gray-500 font-medium">+91</span>
                          </div>
                          <input 
                            className="flex w-full h-12 items-center justify-center rounded-lg border border-[#d1d5db] bg-white pl-12 pr-4 text-base text-[#111418] placeholder:text-[#9ca3af] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" 
                            placeholder="98765 43210" 
                            type="tel"
                            name="mobileNumber"
                            value={formData.mobileNumber}
                            onChange={handleInputChange}
                            pattern="[0-9]{10}"
                            required
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-[#111418]">Email Address <span className="text-gray-400 font-normal">(Optional)</span></label>
                        <input 
                          className="flex w-full h-12 items-center justify-center rounded-lg border border-[#d1d5db] bg-white px-4 text-base text-[#111418] placeholder:text-[#9ca3af] focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary" 
                          placeholder="rahul@example.com" 
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-2 pt-2">
                      <input 
                        className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" 
                        id="terms" 
                        type="checkbox"
                        name="agreedToTerms"
                        checked={formData.agreedToTerms}
                        onChange={handleInputChange}
                      />
                      <label className="text-sm text-[#617589]" htmlFor="terms">
                        I agree to the <a className="text-primary hover:underline" href="#">Terms of Service</a> and <a className="text-primary hover:underline" href="#">Privacy Policy</a>. I consent to receive updates about my test drive.
                      </label>
                    </div>
                  </form>
                </div>

                {/* Submit Action */}
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={handleSubmit}
                    disabled={!selectedDate || !selectedTime || !formData.agreedToTerms}
                    className={`w-full text-white font-bold text-lg h-14 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.99] flex items-center justify-center gap-2 ${
                      selectedDate && selectedTime && formData.agreedToTerms
                        ? 'bg-[#06C192] hover:bg-[#06A882] cursor-pointer'
                        : 'bg-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <span>Confirm Test Drive</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                  <p className="text-center text-xs text-[#617589]">
                    You will receive a confirmation SMS and Email shortly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CarBookingTest;