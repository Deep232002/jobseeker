
import { categories } from '../componentsData/CategoryD'


function Categories() {
  return (
    <section className="mb-20 px-6 md:px-12">
      
      
      <div className="text-center mb-10">
        <h3 className="text-2xl md:text-3xl font-bold text-gray-800">
          Browse Job Categories
        </h3>
        <p className="text-gray-500 mt-2">
          Explore opportunities by category
        </p>
      </div>

  
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((items) => (
          <Category items={items} key={items.code} />
        ))}
      </div>

    </section>
  );
}
export default Categories;


function Category({ items }) {
  return (
    <button className="group bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center gap-4 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      
      <div className="w-16 h-16 flex items-center justify-center bg-blue-100 rounded-full group-hover:bg-blue-950 transition">
        <img
          src={items.img}
          alt={items.Cname}
          className="h-8"
        />
      </div>

      <h4 className="font-semibold text-gray-800 group-hover:text-blue-950 transition">
        {items.Cname}
      </h4>
    </button>
  );
}
