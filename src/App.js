import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './component/Header/Header';
import Account from './component/Account/Account';
import Home from './component/Home/Home';
import Packages from './component/Packages/Packages';
import AddTourPackage from './component/AddTourPackage/AddPackage';
import PackageBooking from './component/PackageBooking/PackageBooking';
import Footer from './component/Footer/Footer';
import AuthProvider from './context/AuthProvider';
import PrivateRoute from './PrivateRoute/PrivateRoute';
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

function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Header></Header>
          <Routes>
            <Route path="/" element={<Home></Home>} />
            <Route path="/home" element={<Home></Home>} />
            <Route path="/account" element={<Account></Account>} />
            <Route path="/contact" element={<Contact></Contact>} />
            <Route path="/about" element={<AboutUs></AboutUs>} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/packages/:tourPackageID" element={<PackageBooking />} />
            <Route path="/booking" element={<PrivateRoute><BookingForm /></PrivateRoute>} />
            {/* USER PART */}
            <Route path="/user/tours" element={<PrivateRoute><MyTours /></PrivateRoute>} />
            <Route path="/user/tours/:TourBookingID" element={<PrivateRoute><TourDetails /></PrivateRoute>} />
            <Route path="/user/tours/update/:TourBookingID" element={<PrivateRoute><TourUpdates /></PrivateRoute>} />
            {/* Admin Part  */}
            <Route path="/admin/tours" element={<PrivateRoute><BookingList /></PrivateRoute>} />
            <Route path="/admin/add/tourpackage" element={<PrivateRoute><AddTourPackage /></PrivateRoute>} />
            <Route path="/admin/packages" element={<PrivateRoute><PackageList /></PrivateRoute>} />
            <Route path="/admin/packages/update/:PackageID" element={<PrivateRoute><UpdatePackage /></PrivateRoute>} />
            <Route path="/admin/tours/update/:TourBookingID" element={<PrivateRoute><BookingUpdate /></PrivateRoute>} />
            <Route path="*" element={<NotFound></NotFound>} />
          </Routes>
          <Footer></Footer>
        </BrowserRouter>
      </AuthProvider>
    </>
  );
}

export default App;
