import React from 'react'

const Abaut = () => {
  return (
    <div id="modellar">
        <div className='w-full h-125'>
  <h1 className='mt-5 text-center text-3xl font-bold'>
    Mashhur modellar
  </h1>

  <div className='w-20 h-1 bg-blue-600 mx-auto mt-3 rounded-full'></div>

  <div className='flex justify-center gap-8 mt-10'>

    <div className="w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 duration-300">
      <img
        className='w-full h-48 object-cover'
        src="https://cdn.avtonovostidnya.ru/wp-content/uploads/2020/07/kia-k5-gt-e1603194665492-1456x771.jpg"
        alt="Sportage"
      />
      <div className='p-5'>
        <h1 className='text-2xl font-bold'>Sportage</h1>
        <h2 className='text-gray-600 mt-2'>
          Zamonaviy dizayn va kuchli imkoniyatlar.
        </h2>
        <button className='mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700'>
          Batafsil
        </button>
      </div>
    </div>

    <div className="w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 duration-300">
      <img
        className='w-full h-48 object-cover'
        src="https://www.ixbt.com/img/n1/news/2024/7/5/41nBCaPZLMNHqZXxrlDr%20copy_large.jpg"
        alt="K5"
      />
      <div className='p-5'>
        <h1 className='text-2xl font-bold'>K5</h1>
        <h2 className='text-gray-600 mt-2'>
          Uslub, qulaylik va yuqori texnologiyalar.
        </h2>
        <button className='mt-10 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700'>
          Batafsil
        </button>
      </div>
    </div>

    <div className="w-80 bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 duration-300">
      <img
        className='w-full h-48 object-cover'
        src="https://i.ytimg.com/vi/GRKaemuhqbo/maxresdefault.jpg"
        alt="Seltos"
      />
      <div className='p-5'>
        <h1 className='text-2xl font-bold'>Seltos</h1>
        <h2 className='text-gray-600 mt-2'>
          Kompakt, ammo keng imkoniyatlar.
        </h2>
        <button className='mt-10 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700'>
          Batafsil
        </button>
      </div>
    </div>

  </div>
  </div>
    </div>
  )
}

export default Abaut

