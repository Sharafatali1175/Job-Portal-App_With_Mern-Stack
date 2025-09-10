import React from 'react' 
import Navbar from '../components_lite/Navbar'
import sharafat from './sharafat.jpg'; // Import the local image

const Creator = () => {
  return (
    <div>
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-screen max-w-7xl mx-auto p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center w-full">
          {/* Image */}
          <div className="flex justify-center">
            <img 
              src={sharafat} 
              alt="Sharafat Ali" 
              className="w-60 h-60 sm:w-72 sm:h-72 md:h-80 md:w-80 object-cover rounded-lg shadow-md" 
            />
          </div>
          
          {/* Text Section */}
          <div className="text-center md:text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-4">
              Sharafat Ali 
              <i className="text-gray-500 text-sm sm:text-base md:text-lg"> (Full Stack Developer)</i>
            </h2>
        
            <p className="text-gray-600 mb-2 text-sm sm:text-base leading-relaxed"> 
              Sharafat Ali has completed his <strong>Bachelor degree in Computer Science</strong> 
              from <strong>The Superior University, Lahore</strong>.
              Alongside his studies he completed <strong>six months</strong> of <strong>Web Development</strong> 
              training where he gained <strong>hands-on experience</strong> in modern web technologies.
            </p>

            <p className="text-gray-600 mb-2 text-sm sm:text-base leading-relaxed"> 
              After his training, he worked as a <strong>Frontend Developer Intern</strong> focusing primarily 
              on <strong>React.js</strong> for <strong>six months</strong>. During this period he successfully 
              developed and optimized multiple responsive user interfaces.
            </p>

            <p className="text-gray-600 mb-2 text-sm sm:text-base leading-relaxed">
              Sharafat has a strong command over <strong>JavaScript, HTML, CSS</strong> and <strong>Tailwind CSS</strong> 
              and he is also familiar with <strong>backend technologies</strong> such as 
              <strong> Node.js, Express.js</strong> and <strong>MongoDB</strong>.  
              With his growing expertise he aims to become a <strong>Full-Stack Developer</strong> 
              and contribute to building scalable, user-friendly applications.
            </p>

            <p className="text-gray-600 mb-2 text-sm sm:text-base leading-relaxed">
              <strong>Currently</strong> he is focused on enhancing his <strong>technical</strong> 
              and <strong>professional skills</strong> while preparing himself for more 
              challenging roles in the software industry.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Creator
