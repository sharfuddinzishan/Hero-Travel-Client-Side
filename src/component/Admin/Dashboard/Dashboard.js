import { API_URL } from '../../../api';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePackages } from '../../../Hooks/usePackages';

// Admin Dashboard
const Dashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [packages, setPackages] = usePackages();
    const [loader, setLoader] = useState(false);

    // Get All Booking List
    const loadBookings = () => {
        setLoader(true);
        axios.get(`${API_URL}/tours`)
            .then(result => setBookings(result.data))
            .catch(e => { })
            .finally(() => setLoader(false));
    }
    useEffect(loadBookings, []);

    // Approve / Cancel booking
    const handleStatus = (bookingID, action) => {
        if (!window.confirm(`Want To ${action === 'confirm' ? 'Approve' : 'Cancel'} Booking?`)) return;
        axios.put(`${API_URL}/user/tour/${bookingID}?action=${action}`)
            .then(() => loadBookings());
    }

    const handleDeleteBooking = bookingID => {
        if (!window.confirm('Want To Delete Booking?')) return;
        axios.delete(`${API_URL}/user/tour/${bookingID}`)
            .then(() => loadBookings());
    }

    const handleDeletePackage = packageID => {
        if (!window.confirm('Want To Delete Package?')) return;
        axios.delete(`${API_URL}/admin/package/${packageID}`)
            .then(() => setPackages(packages.filter(singlePackage => singlePackage._id !== packageID)));
    }

    const pending = bookings.filter(booking => booking.bookingStatus === 'pending').length;
    const approved = bookings.filter(booking => booking.bookingStatus === 'confirm').length;
    const cancelled = bookings.filter(booking => booking.bookingStatus === 'cancel').length;

    const statusBadge = status => {
        if (status === 'confirm') return <span className="badge bg-success">Approved</span>;
        if (status === 'cancel') return <span className="badge bg-danger">Cancelled</span>;
        return <span className="badge bg-warning text-dark">Pending</span>;
    }

    return (
        <div className="container-fluid p-3 p-md-5">
            <h1 className="text-center section-title pb-3">Admin Dashboard</h1>

            {/* Stats Card */}
            <div className="row g-3 pb-4">
                <div className="col-6 col-md-3"><div className="card text-center p-3"><h3>{bookings.length}</h3><p className="mb-0">Total Bookings</p></div></div>
                <div className="col-6 col-md-3"><div className="card text-center p-3"><h3>{pending}</h3><p className="mb-0">Pending</p></div></div>
                <div className="col-6 col-md-3"><div className="card text-center p-3"><h3>{approved}</h3><p className="mb-0">Approved</p></div></div>
                <div className="col-6 col-md-3"><div className="card text-center p-3"><h3>{packages.length}</h3><p className="mb-0">Packages</p></div></div>
            </div>

            {/* All Bookings */}
            <h3 className="section-title">All Bookings</h3>
            <div className="table-responsive pb-4">
                {loader ? <span>Please Wait, Data loading in processing</span> :
                    bookings.length === 0 ? <p>No booking yet.</p> :
                    <table className="table table-striped table-hover table-sm align-middle">
                        <thead>
                            <tr>
                                <th>#</th><th>Name</th><th>Package</th><th>Journey Date</th>
                                <th>Members</th><th>Contact</th><th>Status</th><th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking, index) => (
                                <tr key={booking._id}>
                                    <th scope="row">{index + 1}</th>
                                    <td>{booking.fullName}<br /><small>{booking.email}</small></td>
                                    <td>{booking.title}</td>
                                    <td>{booking.journeyDate}</td>
                                    <td>{parseInt(booking.adults || 0) + parseInt(booking.children || 0)}</td>
                                    <td>{booking.contactNo}</td>
                                    <td>{statusBadge(booking.bookingStatus)}</td>
                                    <td>
                                        <div className="d-flex flex-wrap gap-1">
                                            <button disabled={booking.bookingStatus === 'confirm'} onClick={() => handleStatus(booking._id, 'confirm')} className="btn btn-sm btn-success">Approve</button>
                                            <button disabled={booking.bookingStatus === 'cancel'} onClick={() => handleStatus(booking._id, 'cancel')} className="btn btn-sm btn-warning">Cancel</button>
                                            <Link to={`/admin/tours/update/${booking._id}`} className="btn btn-sm btn-primary">Update</Link>
                                            <button onClick={() => handleDeleteBooking(booking._id)} className="btn btn-sm btn-danger">Delete</button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>}
            </div>

            {/* Manage Packages */}
            <div className="d-flex flex-wrap justify-content-between align-items-center">
                <h3 className="section-title">Manage Packages</h3>
                <Link to="/admin/add/tourpackage" className="btn btn-primary">Add Package</Link>
            </div>
            <div className="table-responsive">
                <table className="table table-striped table-hover table-sm align-middle">
                    <thead>
                        <tr><th>#</th><th>Title</th><th>Price</th><th>Duration</th><th>Places</th><th>Action</th></tr>
                    </thead>
                    <tbody>
                        {packages.map((singlePackage, index) => (
                            <tr key={singlePackage._id}>
                                <th scope="row">{index + 1}</th>
                                <td>{singlePackage.title}</td>
                                <td>USD {singlePackage.price}</td>
                                <td>{singlePackage.days} Days / {singlePackage.nights} Nights</td>
                                <td>{singlePackage.places}</td>
                                <td>
                                    <div className="d-flex flex-wrap gap-1">
                                        <Link to={`/admin/packages/update/${singlePackage._id}`} className="btn btn-sm btn-primary">Update</Link>
                                        <button onClick={() => handleDeletePackage(singlePackage._id)} className="btn btn-sm btn-danger">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <p className="text-muted pt-2">Cancelled bookings: {cancelled}</p>
        </div>
    );
};

export default Dashboard;
