import { useState } from "react";
import Sidebar from "./components/Sidebar";
import "./App.css";
import Swal from "sweetalert2";
import Form from "./components/BookingForm";
import Greeting from "./components/Greeting";
import { Route, Routes, useNavigate } from "react-router-dom";
import Menu from "./pages/Menu";
import BookingForm from "./components/BookingForm";
import Contact from "./pages/Contact";



function App() {
  const [collapsed, setCollapsed] = useState(false);
  console.log(collapsed)
  const [booked, setBooked] = useState(false);
  const navigate=useNavigate();
  function handleBokking(){
    Swal.fire({
      title: 'Booking Confirmed!',
      text: 'Your table has been booked successfully.',
      icon: 'success',
      confirmButtonText: 'OK',
    }).then((result)=>{
      if(result.isConfirmed){
        setBooked(false);
      }
    })
  
  }
  function handleContact(){
    Swal.fire({
      title: 'Message Sent!',
      text: 'Your message has been sent successfully.',
      icon: 'success',
      confirmButtonText: 'OK',
    }).then((result)=>{
      if(result.isConfirmed){
       navigate('/')
      }
    })
  }

  return (
    <div className="flex w-screen h-screen bg-cover bg-center " 
        >
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      
      <Routes>
        <Route path="/"  
        element={!booked ? <Greeting onclick={()=>{setBooked(true)}}/> : <BookingForm  handleBokking={()=>{handleBokking()}}/>}/>
        <Route path="/menu" element={<Menu />}/>
        <Route path="/contact" element={<Contact handleContact={()=>{handleContact()}} />}/>
        
        <Route path="*" element={<h1 className="text-white">404 Not Found</h1>}/>

      </Routes>
      
      
     
    </div>
  );
}


export default App;
