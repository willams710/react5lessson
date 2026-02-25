function About() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">About Me</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-lg text-gray-700">
              I'm a passionate full-stack developer with expertise in modern web technologies. 
              I love creating beautiful, functional, and user-friendly applications.
            </p>
            <p className="text-lg text-gray-700">
              With experience in React, JavaScript, and various backend technologies, 
              I strive to deliver high-quality solutions that solve real-world problems.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-gray-900">Skills</h2>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                React & JavaScript
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                HTML & CSS
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Node.js & Express
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Database Design
              </li>
              <li className="flex items-center text-gray-700">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                Responsive Design
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About