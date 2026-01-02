// FEATURES SECTION--------------------------------------------
import { FeaturesD } from "../componentsData/FeatureD"

function Features() {
  return (
    <section className="mb-20 px-6 md:px-12">

      <div className="text-center mb-12">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
          Platform Features
        </h3>
        <p className="text-gray-500 mt-2">
          Discover opportunities tailored for you
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FeaturesD.map((items, index) => (
          <FeatureCard items={items} key={index} />
        ))}
      </div>

    </section>
  );
}

export default Features;


function FeatureCard({ items }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
      
      {/* Content */}
      <div>
        <h4 className="text-lg font-semibold text-gray-900 mb-2">
          {items.title}
        </h4>

        <p className="text-sm text-gray-500 leading-relaxed">
          {items.company} <br />
          {items.location} <br />
          {items.experience}
        </p>
      </div>

      {/* Action */}
      <button className="mt-6 w-full py-2 rounded-full bg-blue-950 text-white font-medium hover:bg-blue-900 transition">
        Apply Now
      </button>
    </div>
  );
}
