import React from "react";

const Home = () => {
  return (
     <>
     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      
      <section className="pt-40 px-10 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          <div>
            <h1 className="text-6xl text-blue-500 font-extrabold leading-tight">
              Harakat
              <span className="text-blue-500"> </span>
              Ilhomlantiradi
            </h1>

            <p className="text-gray-400 w-150 mt-6 text-lg">
             Kia - zamonaviy texnalogiyalar, yaxshi dizayn va ishonchlilik uyg'unligi. Yaxshi tejribani his eting.
            </p>

            <div className="mt-8 flex gap-4">
              <button className="px-8 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-all">
                Explore Cars
              </button>

              <button className="px-8 py-3 border border-white/20 rounded-xl hover:bg-white hover:text-black transition-all">
                Learn More
              </button>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70"
              alt="car"
              className="rounded-3xl shadow-2xl hover:scale-105 duration-500"
            />
          </div>

        </div>
      </section>
    </div>
     </>
  );
};  

export default Home