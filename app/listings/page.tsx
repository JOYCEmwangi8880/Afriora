import { properties } from '@/lib/properties'
import { PropertyCard } from '@/components/PropertyCard'

export default function ListingsPage() {
  return (
    <div className="max-w-7xl mx-auto py-20 px-4">

      {/* PAGE TITLE */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">
          Homes For Sale
        </h1>

        <p className="text-gray-500">
          Explore available properties
        </p>
      </div>


      {/* FILTER BAR */}
      <div className="bg-white border rounded-lg p-6 mb-12 grid grid-cols-1 md:grid-cols-4 gap-4">

        <input
          type="text"
          placeholder="Location"
          className="border rounded-md px-4 py-2"
        />

        <select className="border rounded-md px-4 py-2">
          <option>Property Type</option>
          <option>House</option>
          <option>Apartment</option>
          <option>Villa</option>
        </select>

        <select className="border rounded-md px-4 py-2">
          <option>Bedrooms</option>
          <option>1+</option>
          <option>2+</option>
          <option>3+</option>
          <option>4+</option>
        </select>

        <button className="bg-primary text-white rounded-md px-4 py-2">
          Search
        </button>

      </div>


      {/* PROPERTIES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            {...property}
          />
        ))}

      </div>

    </div>
  )
}