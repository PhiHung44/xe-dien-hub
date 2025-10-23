import { Link } from 'react-router-dom';
import { Carousel } from "@material-tailwind/react";
import ElectricCar3D from '../components/ElectricCar3D.jsx';
import React, { useEffect, useState } from "react";
import CountUp from "react-countup";

import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Typography,
  Button,
} from "@material-tailwind/react";

const Home = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      // Nếu backend trả về { success: true, products: [...] }
      if (data.success && data.products) {
        setProducts(data.products);
      } 
      // Nếu backend trả về trực tiếp mảng sản phẩm
      else if (Array.isArray(data)) {
        setProducts(data);
      } 
      else {
        console.error("Dữ liệu không hợp lệ:", data);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };
  fetchProducts();
}, []);

  return (
    <div className="bg-gray-100 w-screen">
      {/* Header */}
      
    <div style={{ background:"F0F0F0", height:"610px"}}>
        <div style={{ marginLeft:'250px',marginTop:'50px',}}>
            <ElectricCar3D/>
        </div>
        <section className="z-5 text-white px-6 pt-12" style={{ top: "-630px",left: "-700px" ,position: "relative", userSelect: 'none' }}>
          <h1 style={{left:"150px", position: "relative"}}className="text-7xl font-bold text-blue-900 text-center mb-6 font-roboto animate-slide-in-left">
            ELECTRIC CAR 3D
          </h1>
          <p className="italic text-blue-900/100 dark:text-sky-900/100 text-xl font-solid mb-6 font-roboto animate-slide-in-left" style={{width: "fit-content", top: "0",left: "700px" ,position: "relative" }}>
              Explore ultra-realistic 3D electric car models<br /> brought to life with cutting-edge technology.<br />
          </p>
          <p className="text-blue-900 dark:text-sky-900 text-xl font-semibold mb-6 font-roboto animate-fadeup delay-200 animate-slide-in-left" style={{ left: "650px", position: "relative" }}>
            Sleek design – Smooth interaction – Eco-friendly innovation.
          </p>
          <p className="italic text-blue-900/100 dark:text-sky-900/100 text-xl font-solid mb-6 font-roboto animate-slide-in-left" style={{width: "fit-content", top: "0",left: "700px" ,position: "relative" }}>
              EStep into a new dimension of electric mobility.<br /> With ELECTRIC CAR 3D, you're not just viewing<br/> a model — you're interacting with the future.<br />
          </p>
          <div className='flex' style={{marginLeft:'450px'}}>
            <div className="flex flex-col items-center justify-center my-8 mr-10" style={{position: "relative", left:'800px', top:'50px'}}>
            <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 drop-shadow-lg">
              +<CountUp end={250000} duration={3} separator="," />
            </h2>
            <p className="mt-2 text-lg text-blue-900/100 dark:text-sky-900/100 font-medium">
              Số lượt tham khảo của khách hàng
            </p>
          </div><div className="flex flex-col items-center justify-center my-8" style={{position: "relative", left:'800px', top:'50px'}}>
            <h2 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-blue-600 drop-shadow-lg">
              +<CountUp end={10000} duration={3} separator="," />
            </h2>
            <p className="mt-2 text-lg text-blue-900/100 dark:text-sky-900/100 font-medium">
              Số lượt đăng kí của khách hàng
            </p>
          </div>
          </div>
          
        </section>
        <Button className='animate-fadeup delay-200 animate-slide-in-left' style={{width: "fit-content", top: "-740px",left: "130px" ,position: "relative", backgroundColor:'#283593' }} size='lg'>THAM KHẢO</Button>
        
    </div>

      {/* Hero section */}
    <div className='ml-20 mr-20' style={{left:'-200px', position: 'relative'}}> 
        <Carousel loop={true} autoplay={true} className="rounded-xl">
        <img
          src="https://images.unsplash.com/photo-1739613564341-da27e66748d6?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="image 1"
          className="h-full w-full object-cover object-center"
          style={{height:'600px', objectFit:'cover'}}
        />
        <img
          src="https://images.unsplash.com/photo-1739613563046-95a8280deb87?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="image 2"
          className="h-full w-full object-cover object-center"
          style={{height:'600px', objectFit:'cover'}}
        />
        <img
          src="https://images.unsplash.com/photo-1739613563879-1162ef278fb9?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="image 3"
          className="h-full w-full object-cover object-center"
          style={{height:'600px', objectFit:'cover'}}
        />
      </Carousel>
    </div>

      {/* Featured products (placeholder) */}
      <div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4" style={{ position: "relative", left: "-200px" }}>
  {products.map((product) => (
    <Link to={`/product/${product._id}`} key={product._id}>
      <div className="relative mt-20 w-65 h-56 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <img
          src={product.images?.[0] || "https://via.placeholder.com/300"}
          alt={product.name}
          className="h-full w-full object-cover"
        />
        {/* chữ đè lên ảnh */}
        <div className="absolute bottom-0 w-full bg-white bg-opacity-40 p-2">
          <p className="text-center text-black font-bold">{product.name}</p>
        </div>
      </div>
    </Link>
  ))}
</div>


      
    </div>
    
  );
};

export default Home;
