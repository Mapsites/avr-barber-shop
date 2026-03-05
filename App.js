import React, { useState } from 'react';
import Calendar from './components/Calendar';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import './App.css';

function App() {
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedService, setSelectedService] = useState(null);
    const [showBookingForm, setShowBookingForm] = useState(false);

    const handleServiceSelect = (service) => {
        setSelectedService(service);
        setShowBookingForm(true);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 py-8 text-center">
                    <h1 className="text-4xl font-bold text-gray-900">AVR BARBERSHOP</h1>
                    <p className="text-gray-600 mt-2">Glorieta de la Villa 16, Santa Olalla</p>
                    <p className="text-gray-500 text-sm mt-1">Lunes-Viernes: 10:00-14:00 y 16:00-21:00 | Sábados: 10:00-14:00</p>
                </div>
            </header>
            <main className="max-w-7xl mx-auto px-4 py-8">
                {!showBookingForm ? (
                    <> 
                        <section className="mb-12">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Nuestros Servicios</h2>
                            <Services onServiceSelect={handleServiceSelect} />
                        </section>
                    </>
                ) : (
                    <> 
                        <section className="mb-12">
                            <button onClick={() => setShowBookingForm(false)} className="mb-4 px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400">← Volver a Servicios</button>
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Reservar: {selectedService?.name}</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <Calendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} selectedService={selectedService} selectedTime={selectedTime} setSelectedTime={setSelectedTime} />
                                {selectedDate && selectedTime && (
                                    <BookingForm selectedService={selectedService} selectedDate={selectedDate} selectedTime={selectedTime} />
                                )}
                            </div>
                        </section>
                    </>
                )}
            </main>
            <footer className="bg-gray-900 text-white text-center py-6 mt-12">
                <p>© 2026 AVR Barbershop. Todos los derechos reservados.</p>
            </footer>
        </div>
    );
}

export default App;