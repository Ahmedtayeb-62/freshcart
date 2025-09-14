"use client"

import Slider from "react-slick"

export function MainSlider() {
  return (
    <>
      <div className="grid-cols-12 grid mb-4">
        <div className="lg:col-span-8 col-span-12 mb-10 lg:mb-0">
          <Slider className="lg:w-full w-full md:w-8/12 md:mx-auto" dots={true} arrows={false}>
            <img
              className="h-[350px] lg:w-full w-full md:w-8/12 md:mx-auto object-cover object-center"
              src="/slider-image-2.jpeg"
              alt="Grocery Banner 1"
            />
            <img
              className="h-[350px] lg:w-full w-full md:w-8/12 md:mx-auto object-cover object-center"
              src="/slider-image-3.jpeg"
              alt="Grocery Banner 2"
            />
          </Slider>
        </div>
        <div className="lg:col-span-4 col-span-12">
          <img
            className="h-[175px] lg:w-full w-full md:w-8/12 md:mx-auto object-cover object-center"
            src="/grocery-banner-2.jpeg"
            alt="Side Banner 1"
          />
          <img
            className="h-[175px] lg:w-full w-full md:w-8/12 md:mx-auto object-cover object-center"
            src="/grocery-banner.png"
            alt="Side Banner 2"
          />
        </div>
      </div>
    </>
  )
}
