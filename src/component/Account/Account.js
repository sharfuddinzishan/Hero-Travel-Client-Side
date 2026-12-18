import { useState } from 'react';
import Login from '../Login/Login';
import Register from '../Register/Register';
import Reset from './../Reset/Reset';


function Account({ defaultLogin }) {
    // By Default Tooggle means Registration form appear when user click on Account menu 
    const [toggle, setToggle] = useState(!!defaultLogin);
    // To Get Reset Form of email 
    const [reset, setReset] = useState(false);

    return (
        <div className="bg-info">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8">
                        <div className="col-12 mx-auto pb-0 mb-0">
                            {
                                reset ? <Reset></Reset> :
                                    toggle ?
                                        <Login></Login>
                                        :
                                        <Register></Register>
                            }
                        </div>
                        <div className="col-12 mb-3 ps-3 ps-md-5 pt-0 mt-0 mx-auto">
                            {
                                reset ? '' :
                                    toggle ?
                                        <>
                                            <div className="form-check">
                                                <input key={Math.random()} onChange={() => setToggle(!toggle)} className="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                <label className="form-check-label" htmlFor="flexCheckDefault">
                                                    Want To Create New Account?
                                                </label>
                                            </div>
                                        </>
                                        :
                                        <>
                                            <div className="form-check">
                                                <input key={Math.random()} onChange={() => setToggle(!toggle)} className="form-check-input" type="checkbox" value="" id="flexCheckChecked" />
                                                <label className="form-check-label" htmlFor="flexCheckChecked">
                                                    Have Account Already?
                                                </label>
                                            </div>
                                        </>
                            }
                            <div className="form-check">
                                <input onChange={() => setReset(!reset)} className="form-check-input" type="checkbox" value="" id="flexCheckReset" />
                                <label className="form-check-label" htmlFor="flexCheckReset">
                                    Reset?
                                </label>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <img className="img-fluid pt-5" src="/images/account.png" loading="lazy" alt="Account" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Account;
