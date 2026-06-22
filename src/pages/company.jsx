import React from 'react'

const Company = () => {
  return (
  <div className='bg-[url("https://careta.my/sites/default/files/styles/watermark/public/2026-01/54784ff9c66b44d0942cf77c01e98472.jpg?itok=ofwi5N1C")] bg-cover bg-center w-full h-150 relative'>
  <div className='absolute inset-0 bg-black/60'></div>
  <div className='relative z-10 flex flex-col justify-center h-full px-20 text-white'>
    <h1 className='text-5xl font-bold mb-4 mt-15'>
      Kia haqida
    </h1>
    <div className='w-24 h-1 bg-blue-500 rounded-full mb-8'></div>
    <p className='max-w-3xl text-2xl leading-8 text-gray-200'>
      Kia — global avtomobil ishlab chiqaruvchi kompaniya bo‘lib,
      xalqaro bozorda sifat, innovatsiya va zamonaviy dizayn bilan
      tan olingan. Biz mijozlarimiz uchun harakatni yanada
      ilhomlantiruvchi qilishga intilamiz. Kompaniyamiz qisqa vaqt
      ichida katta muvaffaqiyatlarga erishib, minglab mijozlar
      ishonchini qozongan.
    </p>
    <button className='mt-8 w-52 py-4 bg-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-700 hover:scale-105 duration-300'>
      Ko'proq ko'rish
    </button>
  </div>
  </div>
  )
}

export default Company
