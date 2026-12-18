import { API_URL, smallImage } from '../../api';
import React, { useEffect, useState } from 'react';
import './PackageBooking.css'
import { useLocation, useParams } from 'react-router-dom';
import axios from 'axios';
import Tabs from 'react-bootstrap/Tabs'
import Booking from '../Booking/Booking';
import { Tab } from 'react-bootstrap';

const PackageBooking = () => {
    // Get Query Parameter 
    let query = new URLSearchParams(useLocation().search);
    let queryParams = query.get('page');
    // Set Loader 
    const [loader, setLoader] = useState(false);
    // get packageID from path of url route
    const { tourPackageID } = useParams();
    const [singlePackage, setSinglePackage] = useState({});

    useEffect(() => {
        setLoader(true);
        axios.get(`${API_URL}/packages/${tourPackageID}`)
            .then(result => {
                setSinglePackage(result.data);
                setLoader(false);
            })
            .catch(e => { setLoader(false) })
            .finally(() => { setLoader(false) });
    }, [tourPackageID]);
    const {
        // _id: packageID,
        title,
        days,
        nights,
        price,
        besttime,
        places,
        attraction,
        theme: coverImage,
        overview,
        highlights } = singlePackage || {}

    return (
        <>
            <div className="container-fluid p-3 p-md-5">
                <h2 className="section-title lh-1 fs-1 pb-3 fw-normal text-center text-uppercase">{title}</h2>
                {
                    loader ? <span>Please Wait, Data loaded in processing</span>
                        :
                        <div className="row">
                            <div className="col-12 col-md-5">
                                <div className="table-responsive"><table className="table table-sm">
                                    <tbody className="package-info">
                                        <tr>
                                            <th scope="row">Duration</th>
                                            <td>{days} <b>Days</b> {nights} <b>Nights</b> </td>
                                        </tr>
                                        <tr>
                                            <th scope="row">Attractions</th>
                                            <td>{attraction}</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">Best Time</th>
                                            <td>{besttime}</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">Routes</th>
                                            <td>{places}</td>
                                        </tr>
                                        <tr>
                                            <th scope="row">Price (Approx.)</th>
                                            <td>USD {price}</td>
                                        </tr>
                                    </tbody>
                                </table></div>
                            </div>
                            {
                                queryParams !== 'packagedetails'
                                    ?
                                    (
                                        <div className="col-12 col-md-7">
                                            <h1 className="text-center">Booking Form</h1>
                                            <Booking singlePackage={singlePackage}></Booking>
                                        </div>
                                    )
                                    :
                                    (
                                        <div className="col-12 col-md-5">
                                            <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel">
                                                <div className="carousel-inner">
                                                    <div className="carousel-item active">
                                                        <img src={smallImage(coverImage, 600)} onError={e => { e.currentTarget.src = '/images/about.jpg'; }} loading="lazy" className="d-block w-100 img-fluid tour-carousel-img" alt="Tour" />
                                                    </div>
                                                    <div className="carousel-item">
                                                        <img src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=60&auto=format&fit=crop" loading="lazy" className="d-block w-100 img-fluid tour-carousel-img" alt="Tour" />
                                                    </div>
                                                    <div className="carousel-item">
                                                        <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=600&q=60&auto=format&fit=crop" loading="lazy" className="d-block w-100 img-fluid tour-carousel-img" alt="Tour" />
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
                                    )
                            }
                            {queryParams === 'packagedetails' &&
                                <div className="col-12 mt-3">
                                    <Tabs defaultActiveKey="overview" id="uncontrolled-tab-example" className="mb-3">
                                        <Tab eventKey="overview" title="Overview">
                                            <p className="h6 lh-lg">{overview}</p>
                                        </Tab>
                                        <Tab eventKey="description" title="Highlights">
                                            <p className="h6 lh-lg">{highlights}</p>
                                        </Tab>
                                    </Tabs>
                                </div>
                            }
                        </div>
                }
            </div>
        </>
    );
};

export default PackageBooking;