import { API_URL } from '../../api';
import axios from 'axios';
import moment from 'moment';
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import useAuth from '../../Hooks/useAuth';
import { countries } from '../../countries';
import BookingSuccess from '../BookingSuccess/BookingSuccess';
import './BookingForm.css'

const BookingForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    // Get Firebase Authentication
    const { user } = useAuth();
    // Get All Title of packages for dropdown
    const [packageTitles, setPackageTitles] = useState([]);
    const [successBooking, setSuccessBooking] = useState(null);
    useEffect(() => {
        axios.get(`${API_URL}/titles`)
            .then(result => {
                setPackageTitles(result.data);
            })
    }, [])

    // To Get Today Tomorrow date used Moment JS
    const today = moment().format('YYYY-MM-DD');
    const tomorrow = moment().add(1, 'days').format('YYYY-MM-DD');
    const deadline = moment().add(6, 'months').format('YYYY-MM-DD');

    const onSubmit = (data) => {
        const tourPackageID = data.packageID;
        // Age package details ene tarpor booking save hobe
        axios.get(`${API_URL}/packages/${tourPackageID}`)
            .then(result => {
                const singlePackage = result.data || {};
                data['packageID'] = tourPackageID;
                data['title'] = singlePackage.title;
                data['duration'] = singlePackage.days + ' Days ' + singlePackage.nights + ' Nights';
                data['price'] = singlePackage.price;
                data['finalPrice'] = singlePackage.price;
                data['places'] = singlePackage.places;
                data['bookingDate'] = today;
                data['bookingStatus'] = 'pending';
                return axios.post(`${API_URL}/booking`, data);
            })
            .then(result => {
                setSuccessBooking(data);
                reset();
            })
            .catch(e => { alert('Booking Failed, try again please') })
    }
    return (
        <div className="booking-section p-3 p-md-5">
            <h3 className="text-center section-title">Booked/Submit Your Query</h3>
            <h6 className="text-center pb-3"><b>Hero Travel</b> is your one stop destination for the best budget holiday tours.</h6>
            <div className="container">
                <div className="row">
                    <div className="col-12 col-md-8 mx-auto">
                        <form className="d-flex flex-column gap-2" onSubmit={handleSubmit(onSubmit)}>
                            <div>
                                <label className="form-label">Select Package</label>
                                <select className="form-select" {...register("packageID", { required: true })}>
                                    <option value="">Select Package</option>
                                    {
                                        packageTitles?.map((pd, index) => {
                                            return <option key={index} value={pd?._id}>{pd?.title}</option>
                                        })
                                    }
                                </select>
                                {errors.packageID && <span className="errorInput text-danger fw-bold">Package is required</span>}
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
                    </div>
                </div>
            </div>
            <BookingSuccess booking={successBooking} onClose={() => setSuccessBooking(null)} />
        </div>
    );
};

export default BookingForm;
