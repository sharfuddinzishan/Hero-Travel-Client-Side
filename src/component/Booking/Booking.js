import { API_URL } from '../../api';
import axios from 'axios';
import moment from 'moment';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';
import { countries } from '../../countries';
import BookingSuccess from '../BookingSuccess/BookingSuccess';
import './Booking.css';

const Booking = (props) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const { user } = useAuth();
    const [successBooking, setSuccessBooking] = useState(null);

    const {
        _id: packageID,
        title,
        days,
        nights,
        price,
        places,
    } = props.singlePackage || {}
    const duration = days + ' Days ' + nights + ' Nights';

    const today = moment().format('YYYY-MM-DD');
    const tomorrow = moment().add(1, 'days').format('YYYY-MM-DD');
    const deadline = moment().add(6, 'months').format('YYYY-MM-DD');

    const onSubmit = (data) => {
        data['packageID'] = packageID;
        data['title'] = title;
        data['duration'] = duration;
        data['price'] = price;
        data['finalPrice'] = price;
        data['places'] = places;
        data['bookingDate'] = today;
        data['bookingStatus'] = 'pending';
        axios.post(`${API_URL}/booking`, data)
            .then(result => {
                setSuccessBooking(data);
                reset();
            })
            .catch(e => { alert('Booking Failed, try again please') })
    };

    return (
        <div className="booking-section">
            <h6><b>Hero Travel</b> is your one stop destination for the best budget holiday tours.</h6>
            <form className="d-flex flex-column gap-2" onSubmit={handleSubmit(onSubmit)}>
                <div>
                    <label className="form-label">Package</label>
                    <input className="form-control" defaultValue={title} readOnly />
                </div>
            <div>
                <label className="form-label">Your Country</label>
                <select className="form-select" defaultValue="Bangladesh" {...register("userCountry", { required: true })}>
                    {countries.map(country => <option key={country.name} value={country.name}>{country.name} ({country.code})</option>)}
                </select>
                {errors.userCountry && <span className="errorInput text-danger fw-bold">Country is required</span>}
            </div>
            <div>
                <label className="form-label">Date Of Journey</label>
                <input className="form-control" type="date" defaultValue={tomorrow} min={today} max={deadline}
                    {...register("journeyDate", { required: true })} />
                {errors.journeyDate && <span className="errorInput text-danger fw-bold">Journey date is required</span>}
            </div>
            <div className="row g-2">
                <div className="col-12 col-sm-6">
                    <label className="form-label">Adults (Above 12 Years)</label>
                    <input className="form-control" type="number" min="1" placeholder="Number Of Adults"
                        {...register("adults", { required: true, min: 1 })} />
                    {errors.adults && <span className="errorInput text-danger fw-bold">Minimum 1 Adults</span>}
                </div>
                <div className="col-12 col-sm-6">
                    <label className="form-label">Children (5 to 12 Years)</label>
                    <input className="form-control" type="number" min="0" defaultValue="0" placeholder="Children"
                        {...register("children", { min: 0 })} />
                </div>
            </div>
            <div>
                <label className="form-label">Full Name</label>
                <input className="form-control" defaultValue={user?.displayName || ''} placeholder="Full Name"
                    {...register("fullName", { required: true, minLength: 3 })} />
                {errors.fullName && <span className="errorInput text-danger fw-bold">Full name is required</span>}
            </div>
            <div>
                <label className="form-label">Email</label>
                <input className="form-control" defaultValue={user?.email || ''} readOnly={!!user?.email} type="email" placeholder="Your Email"
                    {...register("email", { required: true })} />
                {errors.email && <span className="errorInput text-danger fw-bold">Valid email is required</span>}
            </div>
            <div>
                <label className="form-label">Contact Number</label>
                <input className="form-control" type="tel" placeholder="Contact Number Must"
                    {...register("contactNo", { required: true, minLength: 6 })} />
                {errors.contactNo && <span className="errorInput text-danger fw-bold">Contact number is required</span>}
            </div>
            <div>
                <label className="form-label">Message (Optional)</label>
                <textarea className="form-control" rows="4" placeholder="Message For US"
                    {...register("message")} />
            </div>

                <input className="btn btn-primary d-block mx-auto px-5" type="submit" value="Book Now" />
            </form>
            <BookingSuccess booking={successBooking} onClose={() => setSuccessBooking(null)} />
        </div>
    );
};

export default Booking;
