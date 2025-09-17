import React from "react";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-16">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold">About Us</h1>
          <p className="mt-4 text-lg text-indigo-100">
            We are passionate about building modern web experiences that empower
            people and businesses worldwide.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-indigo-600">Our Mission</h2>
          <p className="mt-3 text-gray-700">
            Our mission is to create innovative and user-friendly solutions that
            make technology accessible to everyone. We believe in simplifying
            complex problems with modern tools and great design.
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold text-indigo-600">Our Vision</h2>
          <p className="mt-3 text-gray-700">
            Our vision is to become a global leader in digital solutions,
            helping businesses and individuals achieve success through technology
            and creativity.
          </p>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Meet Our Team</h2>
          <p className="mt-2 text-gray-600">
            A group of passionate developers, designers, and creators.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Team Member 1 */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <img
                src="https://via.placeholder.com/150"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                Mukesh Pathak
              </h3>
              <p className="text-gray-500">Founder & CEO</p>
            </div>

            {/* Team Member 2 */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <img
                src="https://via.placeholder.com/150"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-800">
                Srishti Pathak
              </h3>
              <p className="text-gray-500">Lead Developer</p>
            </div>

            {/* Team Member 3 */}
            <div className="bg-gray-50 p-6 rounded-lg shadow-md">
              <img
                src="https://via.placeholder.com/150"
                alt="Team Member"
                className="w-24 h-24 rounded-full mx-auto"
              />
              <h3 className="mt-4 text-lg font-semibold text-gray-800">
               Srishti Pathak
              </h3>
              <p className="text-gray-500">UI/UX Designer</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
