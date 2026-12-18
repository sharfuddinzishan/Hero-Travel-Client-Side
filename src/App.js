import './App.css';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './component/Header/Header';
import Account from './component/Account/Account';
import Home from './component/Home/Home';
import Packages from './component/Packages/Packages';
import AddTourPackage from './component/AddTourPackage/AddPackage';
import PackageBooking from './component/PackageBooking/PackageBooking';
import Footer from './component/Footer/Footer';
import AuthProvider from './context/AuthProvider';
import PrivateRoute from './PrivateRoute/PrivateRoute';
import AdminRoute from './PrivateRoute/AdminRoute';
import Dashboard from './component/Admin/Dashboard/Dashboard';
import NotFound from './component/NotFound/NotFound';
import MyTours from './component/My Tours/MyTours';
import BookingForm from './component/BookingForm/BookingForm';
import TourDetails from './component/TourDetails/TourDetails';
import TourUpdates from './component/TourUpdates/TourUpdates';
import BookingList from './component/Admin/BookingList/BookingList';
import BookingUpdate from './component/Admin/BookingUpdate/BookingUpdate';
import UpdatePackage from './component/Admin/UpdatePackage/UpdatePackage';
import PackageList from './component/Admin/PackageList/PackageList';
import Contact from './component/Contact/Contact';
import AboutUs from './component/AboutUS/AboutUs';

// Page change hole scroll top e jabe
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Header></Header>
          <Routes>
            <Route path="/" element={<Home></Home>} />
            <Route path="/home" element={<Home></Home>} />
            <Route path="/account" element={<Account></Account>} />
            <Route path="/login" element={<Account defaultLogin></Account>} />
            <Route path="/register" element={<Account></Account>} />
            <Route path="/contact" element={<Contact></Contact>} />
            <Route path="/about" element={<AboutUs></AboutUs>} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/:tourPackageID" element={<PrivateRoute><PackageBooking /></PrivateRoute>} />
            <Route path="/booking" element={<PrivateRoute><BookingForm /></PrivateRoute>} />
            {/* USER PART */}
            <Route path="/user/tours" element={<PrivateRoute><MyTours /></PrivateRoute>} />
            <Route path="/user/tours/:TourBookingID" element={<PrivateRoute><TourDetails /></PrivateRoute>} />
            <Route path="/user/tours/update/:TourBookingID" element={<PrivateRoute><TourUpdates /></PrivateRoute>} />
            {/* Admin Part  */}
            <Route path="/dashboard" element={<AdminRoute><Dashboard /></AdminRoute>} />
            <Route path="/admin/tours" element={<AdminRoute><BookingList /></AdminRoute>} />
            <Route path="/admin/add/tourpackage" element={<AdminRoute><AddTourPackage /></AdminRoute>} />
            <Route path="/admin/packages" element={<AdminRoute><PackageList /></AdminRoute>} />
            <Route path="/admin/packages/update/:PackageID" element={<AdminRoute><UpdatePackage /></AdminRoute>} />
            <Route path="/admin/tours/update/:TourBookingID" element={<AdminRoute><BookingUpdate /></AdminRoute>} />
            <Route path="*" element={<NotFound></NotFound>} />
          </Routes>
          <Footer></Footer>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
