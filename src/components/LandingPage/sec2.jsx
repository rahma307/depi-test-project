import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import book1 from "../../assets/main-banner1.jpg";
import book2 from "../../assets/main-banner2.jpg";
import book3 from "../../assets/product-item3.jpg";
import book4 from "../../assets/product-item7.jpg";

const books = [
  { title: "Simple way of piece life", author: "Armor Ramsey", price: "$40.00", img: book1 },
  { title: "Great travel at desert", author: "Sanchit Howdy", price: "$38.00", img: book2 },
  { title: "The lady beauty Scarlett", author: "Arthur Doyle", price: "$45.00", img: book3 },
  { title: "Once upon a time", author: "Klien Marry", price: "$35.00", img: book4 },
  { title: "Simple way of piece life", author: "Armor Ramsey", price: "$40.00", img: book1 },
  { title: "Great travel at desert", author: "Sanchit Howdy", price: "$38.00", img: book2 },
];

export default function FeaturedBooks() {
  return (
    <section id="featured-books" className="   flex justify-center "  >
      <div className="max-w-7xl w-full text-center px-6 sm:px-10 " style={{marginTop:'50px'}}>
        {/* العنوان */}
       <div style={{ marginBottom: "4rem" }}>
  <div
    className="uppercase tracking-[0.25em] text-gray-500 text-[13px]"
    style={{ marginBottom: "1.4rem",color:"var( --second-text)" }}
  >
    Some quality items
  </div>

  <div className="flex items-center justify-center gap-8 " style={{paddingLeft:" 20px " , paddingRight:"20px"}}>
    {/* خط على الشمال */}
    <div className="border-t border-gray-300 flex-1"></div>

    {/* العنوان */}
    <h2 className="text-5xl md:text-5xl font-serif  px-8" style={{color:"var(--primary-text)"}}>
      Featured Books
    </h2>

    {/* خط على اليمين */}
    <div className="border-t border-gray-300 flex-1"></div>
  </div>
</div>


        {/* السلايدر */}
        <div className="relative">
          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1}
             grabCursor={true}
            pagination={{
              clickable: true,
              el: ".custom-pagination", // نحدد العنصر اللي هيظهر فيه النقاط
            }}
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 20 },
              768: { slidesPerView: 3, spaceBetween: 25 },
              1024: { slidesPerView: 4, spaceBetween: 30 },
            }}
            className="px-5"
          >
            {books.map((book, idx) => (
              <SwiperSlide key={idx} style={{paddingLeft:"1.2rem" ,paddingRight:"1.2rem"}}>
                <div className="group  text-center transition-transform duration-300 hover:-translate-y-2 ">
                  <figure className="relative overflow-hidden rounded-md shadow-md">
                    <img
                      src={book.img}
                      alt={book.title}
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <button
                      type="button"
                      className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-[#2e2a27] text-white text-sm py-2 px-5 rounded-md opacity-0 group-hover:opacity-100 transition-all duration-500 w-[90%] h-[3rem]"
                    >
                      Add to Cart
                    </button>
                  </figure>
                  <figcaption className="mt-5 space-y-1">
                    <h3 className="text-lg font-medium " style={{color:"var(--primary-text)"}}>{book.title}</h3>
                    <span className="text-sm  " style={{color:"var(--second-text)"}}>{book.author}</span>
                    <div className="text-[#b49b7d] font-semibold text-lg">{book.price}</div>
                  </figcaption>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* النقاط خارج السلايدر */}
          <div className="custom-pagination !mt-12 flex justify-center"></div>
        </div>

        {/* تعديل شكل النقاط */}
        <style>{`
          .custom-pagination .swiper-pagination-bullet {
            background: var(--dots);
            opacity: 0.5;
            width: 10px;
            height: 10px;
            margin: 0 6px;
            transition: all 0.3s ease;
          }
          .custom-pagination .swiper-pagination-bullet-active {
            opacity: 1;
            width: 24px;
            border-radius: 6px;
            background: var(--dot2);
          }
        `}</style>
        
          <div className=" text-right !px-8 !sm:px-14" style={{ marginTop: "30px"  }}>

            <a href="#" className="inline-flex items-center  font-medium hover:!text-[#b49b7d] transition-colors text-lg"  style={{color:"var(--primary-text)"}}>
                 View all products
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" >
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /> 
                     </svg> 
                     </a> 
                     </div> 

      </div>
    </section>
  );
}
