import React from 'react';

// Success popup after booking submit
const BookingSuccess = ({ booking, onClose }) => {
    if (!booking) return null;
    return (
        <div className="modal d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} onClick={onClose}>
            <div className="modal-dialog modal-dialog-centered" onClick={e => e.stopPropagation()}>
                <div className="modal-content text-center p-4">
                    <i className='bx bxs-check-circle text-success' style={{ fontSize: '64px' }}></i>
                    <h3 className="section-title mt-2">Booking Successful!</h3>
                    <p className="mb-1"><b>{booking.fullName}</b>, your booking is received.</p>
                    <p className="mb-1">Package: <b>{booking.title}</b></p>
                    <p className="mb-1">Journey Date: <b>{booking.journeyDate}</b></p>
                    <p className="mb-3">Status: <span className="badge bg-warning text-dark">{booking.bookingStatus}</span></p>
                    <button className="btn btn-primary mx-auto px-5" onClick={onClose}>OK</button>
                </div>
            </div>
        </div>
    );
};

export default BookingSuccess;
