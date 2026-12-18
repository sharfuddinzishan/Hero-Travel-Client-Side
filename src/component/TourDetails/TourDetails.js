import { API_URL } from '../../api';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './TourDetails.css'

const TourDetails = () => {
    const { TourBookingID } = useParams();
    // State for specific tour details 
    const [Tour, setTour] = useState({});
    useEffect(() => {
        axios.get(`${API_URL}/user/tour?bookingid=${TourBookingID}`)
            .then(result => {
                setTour(result.data);
            })
            .catch(e => { })
    }, [TourBookingID]);
    const {
        title,
        places,
        duration,
        adults,
        children,
        price,
        // bookingDate,
        // journeyDate,
    } = Tour || {}
    return (
        <div className="container p-3 p-md-5">
            <div className="row">
                <div className="col-12 col-md-5">
                    <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                        <div className="carousel-inner">
                            <div className="carousel-item active">
                                <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=60&auto=format&fit=crop" loading="lazy" className="d-block w-100 img-fluid tour-carousel-img" alt="Tour" />
                            </div>
                            <div className="carousel-item">
                                <img src="https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&q=60&auto=format&fit=crop" loading="lazy" className="d-block w-100 img-fluid tour-carousel-img" alt="Tour" />
                            </div>
                            <div className="carousel-item">
                                <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=60&auto=format&fit=crop" loading="lazy" className="d-block w-100 img-fluid tour-carousel-img" alt="Tour" />
                            </div>
                        </div>
                        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
                            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Previous</span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
                            <span className="carousel-control-next-icon" aria-hidden="true"></span>
                            <span className="visually-hidden">Next</span>
                        </button>
                    </div>
                </div>
                <div className="col-12 col-md-7">
                    <table className="table table-sm table-responsive">
                        <tbody className="package-info">
                            <tr>
                                <th scope="row">Package</th>
                                <td className="fs-3"><strong>{title}</strong></td>
                            </tr>
                            <tr>
                                <th scope="row">Duration</th>
                                <td>{duration}</td>
                            </tr>
                            <tr>
                                <th scope="row">Places</th>
                                <td>{places}</td>
                            </tr>
                            <tr>
                                <th scope="row">Adults</th>
                                <td>{adults}</td>
                            </tr>
                            <tr>
                                <th scope="row">Children</th>
                                <td>{children || 0}</td>
                            </tr>
                            <tr>
                                <th scope="row">Price (Approx.)</th>
                                <td>USD {price}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default TourDetails;