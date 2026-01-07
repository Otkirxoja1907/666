import { useState } from 'react'
import bg from "./assets/bg.png";
import trck from "./assets/track.svg"
import hour from "./assets/hour.svg"
import col from "./assets/col.png"
import falwers from "./assets/flawers.png"
import lamp from "./assets/lamp.png"
import cup from "./assets/cup.png"
import gril from "./assets/gril.png"
import sof from "./assets/sof.png"
import dining from "./assets/dining.png"
import bedrom from "./assets/bedrom.png"
import living from "./assets/living.png"
import boys from "./assets/boys.png"
import hous from "./assets/hous.png"
import room from "./assets/room.png"
import cat from "./assets/cat.png"
import hse from "./assets/hse.jpg"
import cul from "./assets/cul.jpg"
import luc from "./assets/luc.jpg"



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <header>
          <nav className='flex items-center justify-around pt-6 pb-6'>
            <p className='text-blue-600 text-3xl cursor-pointer'>Furniture</p>
            <ul className='flex gap-8 text-lg'>
              <li className='active:scale-90 transition-[opacity,scale] '><a href="#">Home</a></li>
              <li className='active:scale-90 transition-[opacity,scale] '><a href="#">Services</a></li>
              <li className='active:scale-90 transition-[opacity,scale] '><a href="#">Doctors</a></li>
              <li className='active:scale-90 transition-[opacity,scale] '><a href="#">Products</a></li>
              <li className='active:scale-90 transition-[opacity,scale] '><a href="#">Gallery</a></li>
            </ul>
          </nav>
          <div className="relative cursor-pointer">
            <img className='w-1440 h-160 object-cover' src={bg} alt="Background" />
            <div className='absolute inset-0 bg-blue-200 w-133 h-100 rounded-xl pl-9 pt-9 ml-230 mt-40'>
            <p>New Arrival</p>
            <p className='text-blue-800 text-3xl w-56 pt-5 '>Discover Our New Collection</p>
            <p className='w-105 pt-9 g-9'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
            <button className='bg-blue-500 text-blue-100 w-29 h-10 mt-9 rounded-xl cursor-pointer active:scale-90 transition-[opacity,scale]'>BUY Now</button>
            </div>
            <div className='mini-block, flex gap-60 justify-center pt-7 bg-sky-100 h-30'>
              <div className='flex gap-5'>
                <img className='hover:scale-90 transition-[opacity,scale] w-18 h-18' src={trck} alt="" />
                <div className="text">
                  <p className='text-2xl'>Free Delivery</p>
                  <p className='pt-1'>Lorem ipsum dolor sit amet.</p>
                </div>
              </div>
              <div className='flex gap-5'>
                <img className='hover:scale-90 transition-[opacity,scale] w-18 h-18' src={hour} alt="" />
                <div className="text">
                  <p className='text-2xl'>Support 24/7</p>
                  <p className='pt-1'>Lorem ipsum dolor sit amet.</p>
                </div>
              </div>
              <div className='flex gap-5'>
                <img className='hover:scale-90 transition-[opacity,scale] w-18 h-18' src={col} alt="" />
                <div className="text">
                  <p className='text-2xl'>100% Authentic</p>
                  <p className='pt-1'>Lorem ipsum dolor sit amet.</p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main>
          <div className='block-1'>
            <p className='text-2xl ml-158 mt-12'>Inspiration Collection</p>
            <p className='ml-140 mt-2'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <div className="block-2, flex justify-center gap-20 mt-10">
              <img className='mt-10 hover:scale-90 transition-[opacity,scale]' src={falwers} alt="" />
              <img className='hover:scale-90 transition-[opacity,scale]' src={cup} alt="" />
              <img className='mt-10 hover:scale-90 transition-[opacity,scale]' src={lamp} alt="" />
            </div>
          </div>
          <div className="block-20 flex justify-center gap-100 mt-20 bg-sky-50 h-190 pt-20">
            <div className="text mt-50">
              <p className='text-5xl text-blue-700'>Beautify Your Space</p>
              <p className='w-86 mt-10'>Do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.</p>
              <button className='mt-10 bg-blue-500 text-blue-100 w-29 h-10 mt-9 rounded-xl cursor-pointer active:scale-90 transition-[opacity,scale]'>Learn More</button>
            </div>
           <div className='gril-img, relative mt-10 '>
            <img className='object-cover mt-22' src={sof} alt="" />
            <img className='absolute inset-0 pb-90 pr-19 w-150 h-220' src={gril} alt="" />
           </div>
          </div>
           <div className='block-1'>
            <p className='text-2xl ml-158 mt-12'>Browse The Range</p>
            <p className='ml-140 mt-2'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <div className="block-2, flex justify-center gap-20 mt-10">
              <div className='mini-bloc-1'>
                <img className='hover:scale-90 transition-[opacity,scale]' src={dining} alt="" />
                <p className='text-center mt-5 text-lg'>Dining</p>
              </div>
              <div className='mini-bloc-2'>
                <img className='hover:scale-90 transition-[opacity,scale]' src={living} alt="" />
                <p className='text-center mt-5 text-lg'>Living</p>
                </div>
              <div className='mini-bloc-3'>
                <img className='hover:scale-90 transition-[opacity,scale]' src={bedrom} alt="" />
                <p className='text-center mt-5 text-lg'>Bedroom</p>
              </div>
            </div>
          </div>
          <hr className='mt-30'/>

          <div className='block-2'>
            <p className='text-2xl ml-158 mt-12'>How It Works</p>
            <p className='ml-130 mt-2'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            <div className="block-2, flex justify-center gap-20 mt-10">
              <div className='mini-bloc-1 hover:scale-90 transition-[opacity,scale]'>
                <img className='' src={boys} alt="" />
                <p className='text-center mt-5 text-lg'>Purchase Securely</p>
                <p className='w-80 text-center ml-12'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
              <div className='mini-bloc-2 hover:scale-90 transition-[opacity,scale]'>
                <img className='' src={hous} alt="" />
                <p className='text-center mt-5 text-lg'>Ships From Warehouse</p>
                <p className='w-80 text-center ml-12'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </div>
              <div className='mini-bloc-3 hover:scale-90 transition-[opacity,scale]'>
                <img className='' src={room} alt="" />
                <p className='text-center mt-5 text-lg'>Style Your Room</p>
                <p className='w-80 text-center ml-12'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
              </div>
            </div>
          </div>
          <div className="finla-block, mt-50 bg-sky-100 h-100 pt-5">
            <p className='text-2xl ml-158 mt-12'>Join Our Mailing List</p>
            <p className='ml-140 mt-12 w-91 text-center'>Sign up to receive inspiration, product updates, and special offers from our team.</p>
            <div className="input-button, flex ml-140 border border-2-indigo-600 w-90 h-12z mt-25">
              <input className='h-12 pl-5' type="email" placeholder='example@gmail.com'/>
              <button className='pl-5 border-indigo-600 bg-blue-500 w-45 h-12 text-red-50'>Submit</button>
            </div>
          </div>
        </main>
       <footer>
        <div className="flex justify-center gap-12 bg-blue-950 pt-20 pb-20">
      <div className="final-text">
        <p className='text-red-50 text-xl'>Beauty Care</p>
        <p className="w-85 text-red-50 mt-10">
        Do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
      </p>
      <button className='text-red-50 mt-12 text-xl'>Follow Us</button>
    </div>
    <div>
      <p className='text-red-50 text-xl mb-6'>Instagram Shop</p>
        <div className="final-img flex gap-3">
           <img src={cat} alt="cat" />
           <img src={hse} alt="house" />
           <img src={cul} alt="culture" />
           <img src={luc} alt="luxury" />
        </div>
       </div>
      </div>
    </footer>
    </div>
    </>
  )
}
  
export default App
