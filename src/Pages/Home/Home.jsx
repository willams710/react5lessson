 function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
     

      {/* Main Content */}
      <main className="p-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Cupiditate adipisci reiciendis facilis sequi aliquid voluptatum magnam amet dignissimos, mollitia, esse id molestias. Dolor praesentium quis temporibus at nihil veritatis assumenda et. Est tenetur sequi reprehenderit amet, sapiente aliquid fuga repudiandae, magni veritatis odio dignissimos ex nihil cum incidunt quaerat delectus officia nobis facere corrupti ratione, doloremque corporis quae minus suscipit. Ratione facilis provident vitae suscipit nisi aut architecto numquam, optio autem eveniet! Molestias tempore quasi cumque ducimus quia voluptatem non, deserunt aspernatur architecto impedit id a neque, quaerat velit reprehenderit doloremque ea omnis tenetur. Esse corporis ullam iusto aut magni?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Feature 1</h2>
              <p className="text-gray-600">Additional information about feature one.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Feature 2</h2>
              <p className="text-gray-600">Additional information about feature two.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">Feature 3</h2>
              <p className="text-gray-600">Additional information about feature three.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg transition">
              Primary Button
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition">
              Success Button
            </button>
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg transition">
              Danger Button
            </button>
            <button className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition">
              Secondary Button
            </button>
          </div>
        </div>
      </main>

    
    </div>
  )
}

export default Home
