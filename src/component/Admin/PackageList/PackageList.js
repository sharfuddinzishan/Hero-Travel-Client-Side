import React from 'react';
import axios from 'axios';
import { API_URL } from '../../../api';
import { Link } from 'react-router-dom';
import { usePackages } from '../../../Hooks/usePackages';

const PackageList = () => {
    const [packages, setPackages] = usePackages();
    return (
        <div className="container-fluid p-3 p-md-5">
            <h1 className="text-center">All Tour Packages</h1>
            <div className="row">
                <div className="col-12 table-responsive">
                    <table className="my-tours-table table table-striped table-hover table-sm align-middle">
                        <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Title</th>
                                <th scope="col">Price</th>
                                <th scope="col">Days</th>
                                <th scope="col">Nights</th>
                                <th scope="col">Best Time</th>
                                <th scope="col">Places</th>
                                <th scope="col">Update</th>
                                        <th scope="col">Delete</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                packages?.map((singlePackage, index) => {
                                    const {
                                        _id: packageID,
                                        title,
                                        days,
                                        nights,
                                        price,
                                        besttime,
                                        places,
                                        // attraction,
                                        // theme,
                                        // overview
                                    } = singlePackage || {};
                                    return <tr key={index}>
                                        <th scope="row">{index + 1}</th>
                                        <td><Link to={`/packages/${packageID}?page=packagedetails`}>{title}</Link></td>
                                        <td>{price}</td>
                                        <td>{days}</td>
                                        <td>{nights}</td>
                                        <td>{besttime}</td>
                                        <td>{places}</td>
                                        <td>
                                            <Link to={`/admin/packages/update/${packageID}`}
                                                className="btn btn-sm btn-primary w-100">
                                                Update</Link>
                                        </td>
                                        <td>
                                            <button onClick={() => {
                                                if (!window.confirm('Want To Delete Package?')) return;
                                                axios.delete(`${API_URL}/admin/package/${packageID}`)
                                                    .then(() => setPackages(packages.filter(singlePackage => singlePackage._id !== packageID)));
                                            }} className="btn btn-sm btn-danger w-100">Delete</button>
                                        </td>
                                    </tr>
                                })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default PackageList;