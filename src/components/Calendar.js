import React, { useState } from 'react';

const Calendar = () => {
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState('08:00');

    const handleDateChange = (e) => {
        setSelectedDate(e.target.value);
    };

    const handleTimeChange = (e) => {
        setSelectedTime(e.target.value);
    };

    return (
        <div>
            <h2>Select Date and Time</h2>
            <input 
                type='date' 
                value={selectedDate.toISOString().split('T')[0]} 
                onChange={handleDateChange} 
            />
            <input 
                type='time' 
                value={selectedTime} 
                onChange={handleTimeChange} 
            />
            <div>
                <p>Selected Date: {selectedDate.toLocaleDateString()}</p>
                <p>Selected Time: {selectedTime}</p>
            </div>
        </div>
    );
};

export default Calendar;