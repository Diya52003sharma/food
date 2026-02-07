import { CalendarDays, MessageSquare } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar as solidStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as regularStar } from "@fortawesome/free-regular-svg-icons";

import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import {  FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";


import worldMap from '../assets/images/vector-map-world-square-dots-260nw-1937582827.webp'
import banner from '../assets/images/p.jpg'
import canvas from '../assets/images/canvas3.png'
import canvas1 from '../assets/images/canvas1.png'
import img1 from '../assets/images/2aut47ag_north-indian-food_625x300_28_March_25.jpg'
import img2 from '../assets/images/18FD-VEGAN-SIDES-TG-topart-group-clkb-superJumbo.webp'
import vegan from '../assets/images/18FD-VEGAN-SIDES-TG-topart-group-clkb-superJumbo.webp'
import img3 from '../assets/images/b63q62p8_beetroot-veg-kofta_625x300_03_May_23.webp'
import veg from '../assets/images/b63q62p8_beetroot-veg-kofta_625x300_03_May_23.webp'
import img4 from '../assets/images/famous-indian-food-dishes-that-are-delicious-and-must-try-for-tourists.jpg'
import img5 from '../assets/images/famous-indian-food-dishes-that-are-delicious-and-must-try-for-tourists.jpg'
import img6 from '../assets/images/Grilled-Flat-Beans-with-Agrodolce-FT-RECIPE0723-8c80c70e11734e9a8e113a2bfb40153d.jpg'
import img7 from '../assets/images/tk-traditional-indian-foods-to-taste-in-2022-phpEXAXNS.webp'
import img8 from '../assets/images/istockphoto-104704117-612x612.jpg'
import recipe from '../assets/images/Grilled-Flat-Beans-with-Agrodolce-FT-RECIPE0723-8c80c70e11734e9a8e113a2bfb40153d.jpg'
import traditional from '../assets/images/tk-traditional-indian-foods-to-taste-in-2022-phpEXAXNS.webp'
import istock from '../assets/images/istockphoto-104704117-612x612.jpg'
import unhealthy from '../assets/images/unhealthy-fast-food-delivery-menu-featuring-assorted-burgers-cheeseburgers-nuggets-french-fries-soda-high-calorie-low-356045884.webp'
import indian from '../assets/images/feature-image-famous-dishes-of-delhi.jpg'
import indian1 from '../assets/images/2aut47ag_north-indian-food_625x300_28_March_25.jpg'
import health from '../assets/images/article_291139_the-top-10-healthiest-foods-for-kids_-02-4b745e57928c4786a61b47d8ba920058.jpg'
import ella from '../assets/images/pexels-ella-olsson-572949-1640777.jpg'
import chef from '../assets/images/chef.jpeg'
import nds from '../assets/images/nds.webp'
// import star from '../assets/images/star.jpg'
import migration from '../assets/images/__opt__aboutcom__coeus__resources__content_migration__serious_eats__seriouseats.com__images__2016__06__20160612-melon-roundup-recipes-01-0d22b9094f1348fcaa263d64817b2f8e.jpg'
import grill from '../assets/images/Grilled-Flat-Beans-with-Agrodolce-FT-RECIPE0723-8c80c70e11734e9a8e113a2bfb40153d.jpg'
import vegan1 from '../assets/images/18FD-VEGAN-SIDES-TG-topart-group-clkb-superJumbo.webp'
import { useState } from "react";
import { Register } from "./Register";
export default function Main(){
   const [category, setCategory] = useState("all");

  const items = [
    {
      id: 1,
      title: "Burger",
      category: "snacks",
      img: unhealthy,
    },
    {
      id: 2,
      title: "Chicken Seekh Kabab",
      category: "food",
      img: null, // gradient card
    },
    {
      id: 3,
      title: "Mix Veg",
      category: "food",
      img: traditional,
    },
    {
      id: 4,
      title: "Machio",
      category: "food",
      img: veg,
    },
    {
      id: 5,
      title: "Vegetables",
      category: "food",
      img: health,
    },
    {
      id: 6,
      title: "Lenticles",
      category: "food",
      img: vegan1,
    },
    {
      id: 7,
      title: "Pizza",
      category: "snacks",
      img: istock,
    },
    {
      id: 8,
      title: "Salad",
      category: "snacks",
      img: ella,
    },
  ];

  const filteredItems =
    category === "all"
      ? items
      : items.filter(item => item.category === category);
    return(
        <>
        
{/* ================= PART 1 START ================= */}

{/* HERO + NAVBAR */}
<div
  className="bg-cover w-full min-h-screen"
  style={{ backgroundImage: `url(${banner})` }}
>
  {/* NAVBAR */}
  <div className="bg-black bg-opacity-40 flex flex-wrap items-center justify-between px-6 md:px-16 py-4">

    <div className="text-2xl md:text-3xl font-extrabold text-white">
      FOOD COURT
    </div>

    <ul className="flex flex-wrap md:flex-nowrap items-center gap-4 md:gap-8 text-sm md:text-base">

      <Link to="/" className="text-white font-bold">Home</Link>
      <Link to="/menu" className="text-white font-bold">Menu</Link>
      <Link to="/contact" className="text-white font-bold">Contact</Link>
      <Link to="/details" className="text-white font-bold">Details</Link>

      <button className="bg-orange-600 text-white px-3 py-1 rounded-lg">
        Call Us
      </button>

      <Link
        to="/Register"
        className="bg-orange-600 text-white px-3 py-1 rounded-lg"
      >
        Register
      </Link>
    </ul>
  </div>

  {/* HERO TEXT */}
  <div className="grid grid-cols-1 md:grid-cols-2 px-6 md:px-16 py-20">

    <div>
      <p className="text-white font-bold text-3xl md:text-6xl leading-tight">
        Taste of <span className="text-orange-600">Indian Food</span> in
        <br /> an Elegant Atmosphere
      </p>

      <p className="text-white text-xs md:text-sm pt-6 md:w-[80%] text-justify">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Quo dolore molestiae iusto totam a assumenda veniam,
        modi vel cum similique in.
      </p>

      <a href="#menu">
        <button className="mt-10 text-white bg-orange-600 rounded-lg h-[40px] w-[200px]">
          Exploring Our Menu
        </button>
      </a>
    </div>

  </div>
</div>


{/* CATEGORY BOXES */}
<div className="p-6 md:p-20">

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

    {/* BOX 1 */}
    <div className="bg-[#F9E8DC] flex flex-col md:flex-row">
      <div
        className="bg-cover h-28 w-24 m-4"
        style={{ backgroundImage: `url(${canvas})` }}
      ></div>

      <div className="p-4">
        <p className="text-orange-500 text-xl font-bold">Beverages</p>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </div>

    {/* BOX 2 */}
    <div className="bg-[#F9E8DC] flex flex-col md:flex-row">
      <div
        className="bg-cover h-28 w-24 m-4"
        style={{ backgroundImage: `url(${canvas})` }}
      ></div>

      <div className="p-4">
        <p className="text-orange-500 text-xl font-bold">Main Dishes</p>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </div>

    {/* BOX 3 */}
    <div className="bg-[#F9E8DC] flex flex-col md:flex-row">
      <div
        className="bg-cover h-28 w-24 m-4"
        style={{ backgroundImage: `url(${canvas1})` }}
      ></div>

      <div className="p-4">
        <p className="text-orange-500 text-xl font-bold">Snacks</p>
        <p className="text-sm mt-2">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </div>

  </div>


  {/* FEATURE HEADING */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
    <div>
      <p className="text-3xl md:text-5xl font-bold">
        Featured <span className="text-orange-500">Recipe</span>
        <br /> Selections
      </p>
    </div>

    <div className="text-sm flex items-center">
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Magni unde in doloremque placeat.
      </p>
    </div>
  </div>


  {/* IMAGE GRID */}
  <div className="grid grid-cols-2 md:grid-cols-4 mt-6 gap-4">

    {[img1,img2,img3,img4,img5,img6,img7,img8].map((img,i)=>(
      <div
        key={i}
        className="bg-cover h-32 md:h-48"
        style={{ backgroundImage:`url(${img})` }}
      ></div>
    ))}

  </div>

</div>

{/* ================= PART 1 END ================= */}



    



  



   {/* ================= PART 2 START ================= */}

{/* ABOUT SECTION */}
<div className="grid grid-cols-1 md:grid-cols-2 min-h-screen px-6 md:px-16 py-20">

  {/* LEFT TEXT */}
  <div>

    <div className="relative">
      <div className="bg-orange-500 w-10 h-[2px] absolute mt-3"></div>
      <div className="text-black text-md font-semibold absolute pl-14">
        About Us
      </div>
    </div>

    <div className="mt-12 text-3xl md:text-5xl font-bold">
      Exploring the Stories and <br />
      Aromas of <span className="text-orange-500">
        Ruchie Priya Kitchen
      </span>
    </div>

    <p className="text-justify mt-8 text-sm md:text-base">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Omnis exercitationem nemo tempore suscipit ipsa rerum libero.
    </p>

  </div>


  {/* RIGHT IMAGE */}
  <div className="flex justify-center items-center relative mt-12 md:mt-0">

    <div
      className="bg-cover w-[260px] md:w-[530px] h-[260px] md:h-[500px] z-10"
      style={{ backgroundImage: `url(${vegan})` }}
    ></div>

    <div className="hidden md:block absolute ml-[350px] mt-10 h-[400px] w-64 bg-[rgb(170,120,80)]"></div>

  </div>

</div>



{/* NAVIGATE JOURNEY */}
<div className="py-20 text-center px-6">

  <p className="text-3xl md:text-5xl font-bold">
    <span className="text-orange-500">Navigate</span> Your <br />
    Cuisine Journey
  </p>

  <p className="mt-6 text-sm max-w-xl mx-auto">
    Lorem ipsum dolor sit amet consectetur adipisicing elit.
  </p>

</div>


{/* SERVICES CARDS */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 md:px-32">

  {[
    {img:indian,title:"Catering Services"},
    {img:indian1,title:"Dine In & Take Away"},
    {img:recipe,title:"Veg & Non-Veg"}
  ].map((card,i)=>(
    <div key={i} className="text-center space-y-4">

      <div
        className="bg-cover bg-center rounded-md h-[200px]"
        style={{backgroundImage:`url(${card.img})`}}
      ></div>

      <div className="bg-gray-300 h-11 flex items-center justify-center">
        <p className="text-xl font-semibold">{card.title}</p>
      </div>

      <p className="text-sm text-gray-600 px-4">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </p>

    </div>
  ))}

</div>



{/* MENU HEADER */}
<div className="py-20 text-center" id="menu">

  <p className="text-sm">OUR MENU</p>

  <p className="text-3xl md:text-4xl font-bold mt-4">
    Where Flavor <span className="text-orange-500">Meet Innovation</span>
  </p>

  <p className="text-sm mt-4 max-w-3xl mx-auto px-4">
    Lorem ipsum dolor sit amet consectetur adipisicing elit.
  </p>

</div>



{/* FILTER BUTTONS */}
<div className="flex flex-wrap justify-center gap-4">

  {["all","food","snacks"].map(type=>(
    <div
      key={type}
      onClick={()=>setCategory(type)}
      className={`cursor-pointer px-4 py-1 rounded border-2 text-sm
      ${category===type
      ? "bg-orange-600 text-white border-orange-600"
      : "border-orange-500 text-orange-500"}`}
    >
      {type === "all" ? "View All" : type.charAt(0).toUpperCase()+type.slice(1)}
    </div>
  ))}

</div>



{/* MENU CARDS */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 px-6 md:px-24 mt-10">

{filteredItems.map(item=>(
  <div key={item.id} className="border border-orange-400">

    {item.img ? (
      <div
        className="bg-cover h-[180px]"
        style={{backgroundImage:`url(${item.img})`}}
      ></div>
    ) : (
      <div className="bg-gradient-to-t from-orange-400 to-blue-300 h-[180px] flex items-center justify-center text-white font-bold">
        {item.title}
      </div>
    )}

    <div className="p-3">
      <p className="text-orange-500 font-bold">{item.title}</p>
      <p className="text-xs text-gray-500">
        Lorem ipsum dolor sit amet consectetur.
      </p>
    </div>

  </div>
))}

</div>

{/* ================= PART 2 END ================= */}



     
  

   {/* ================= PART 3 START ================= */}

{/* WHY CHOOSE US */}
<div className="bg-orange-100 py-16 px-6 md:px-20">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

    {/* LEFT */}
    <div>
      <div className="flex items-center gap-2">
        <div className="bg-orange-500 h-[1px] w-9"></div>
        <p>Why Choose Us</p>
      </div>

      <p className="text-3xl md:text-5xl font-bold mt-6">
        Discover Why Ruchi's Kitchen Is the
        <span className="text-orange-500"> Preferred Culinary</span>
        Destination
      </p>

      <div
        className="bg-cover h-[260px] md:h-[300px] mt-10"
        style={{ backgroundImage:`url(${chef})` }}
      ></div>
    </div>

    {/* RIGHT */}
    <div>

      <div
        className="bg-contain bg-no-repeat h-[250px] md:h-[330px]"
        style={{ backgroundImage:`url(${nds})` }}
      ></div>

      <p className="text-sm text-gray-600 mt-6">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
        Ex voluptates dolores soluta cupiditate iusto modi.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">

        <div>
          <p className="text-orange-500 font-bold">BEST FOOD EVER</p>
          <p className="text-sm text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div>
          <p className="text-orange-500 font-bold">EXCEPTIONAL DINING</p>
          <p className="text-sm text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

      </div>

    </div>

  </div>
</div>



{/* TESTIMONIALS */}
<section className="py-20 px-6 md:px-20">

  <div className="text-center max-w-3xl mx-auto">
    <p className="text-sm text-gray-600 tracking-widest">
      OUR TESTIMONIALS
    </p>

    <h2 className="text-3xl md:text-4xl font-bold mt-4">
      Exploring <span className="text-orange-600">Ruchi's</span> Kitchen
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-12">

    {/* CARD */}
    {[true,false].map((orange,i)=>(
      <div
        key={i}
        className={`p-6 rounded-xl shadow-lg
        ${orange ? "bg-orange-600 text-white" : "bg-white"}`}
      >
        <p className={`${orange ? "" : "text-gray-600"}`}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="flex justify-between items-center mt-6">

          <span className="font-semibold">Diya Sharma</span>

          <div className="flex text-yellow-400">
            <FontAwesomeIcon icon={solidStar}/>
            <FontAwesomeIcon icon={solidStar}/>
            <FontAwesomeIcon icon={solidStar}/>
            <FontAwesomeIcon icon={solidStar}/>
            <FontAwesomeIcon icon={regularStar}/>
          </div>

        </div>
      </div>
    ))}

  </div>
</section>



{/* BLOG POSTS */}
<section className="py-20 px-6 md:px-20">

  <div className="text-center mb-12">
    <p className="text-xl">OUR POST</p>
    <h2 className="text-3xl md:text-4xl font-bold mt-2">
      Exploring <span className="text-orange-500">Ruchi's</span> Food
    </h2>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

    {[migration,grill,unhealthy].map((img,i)=>(
      <div key={i} className="hover:shadow-xl rounded">

        <div
          className="bg-cover h-52 rounded"
          style={{backgroundImage:`url(${img})`}}
        ></div>

        <div className="p-4">
          <h3 className="text-orange-500 font-semibold">
            Blog Heading
          </h3>

          <p className="text-sm text-gray-600 mt-2">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <div className="flex justify-between mt-4 text-sm text-gray-500">
            <span>Aug 2025</span>
            <span>31 Comments</span>
          </div>
        </div>

      </div>
    ))}

  </div>
</section>



{/* MAP */}
<section className="py-20 px-6 md:px-20 text-center">

  <h2 className="text-3xl md:text-4xl font-bold mb-6">
    Available Many Place
  </h2>

  <div
    className="bg-cover bg-center h-[300px] md:h-[500px] opacity-60"
    style={{backgroundImage:`url(${worldMap})`}}
  ></div>

</section>



{/* SUBSCRIBE */}
<div className="flex justify-center px-6">

  <div className="bg-[#F7C9B5] w-full md:w-[500px] rounded-3xl p-8 text-center shadow-lg">

    <h1 className="text-2xl md:text-3xl font-bold">
      Subscribe For Our
      <span className="text-orange-600"> Exclusive </span>
      Info
    </h1>

    <div className="flex flex-col md:flex-row mt-6 gap-3">
      <input
        type="text"
        placeholder="Enter email"
        className="flex-1 p-2 border rounded"
      />

      <button className="bg-orange-500 text-white px-6 py-2 rounded">
        Subscribe
      </button>
    </div>

  </div>

</div>



{/* FOOTER */}
<div className="bg-orange-600 mt-20 py-16 px-6 md:px-16 text-white">

  <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

    <div>
      <h2 className="text-2xl font-bold">Sofood</h2>
      <p className="text-sm mt-4">
        Authentic dishes from various regions bringing real flavors.
      </p>
    </div>

    <div>
      <h3 className="font-semibold">Help Center</h3>
      <ul className="mt-4 space-y-2 text-sm">
        <li>Support</li>
        <li>Terms</li>
        <li>Privacy</li>
      </ul>
    </div>

    <div>
      <h3 className="font-semibold">Contact</h3>
      <ul className="mt-4 space-y-2 text-sm">
        <li>Street Address</li>
        <li>+91 000000000</li>
        <li>Email</li>
      </ul>
    </div>

    <div>
      <h3 className="font-semibold">Hours</h3>
      <ul className="mt-4 space-y-2 text-sm">
        <li>Mon-Fri 9AM-9PM</li>
        <li>Sat 10AM-8PM</li>
      </ul>
    </div>

  </div>

  <p className="text-center mt-10 text-sm">
    2025 Sofood. All Rights Reserved.
  </p>

</div>

{/* ================= PART 3 END ================= */}
     
       </>

    )
}