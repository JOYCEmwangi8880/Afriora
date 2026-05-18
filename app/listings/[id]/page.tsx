import { properties } from '@/lib/properties'

export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const property = properties.find((p) => p.id === Number(id))

  if (!property) {
    return <div className="p-10 text-center">Property not found</div>
  }

  return (
    <div className="max-w-7xl mx-auto py-20 px-4">

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* LEFT SIDE — IMAGES */}
        <div>
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-[500px] object-cover rounded-lg mb-4"
          />

          {/* Thumbnail images */}
          <div className="grid grid-cols-4 gap-3">
            <img src={property.image} className="h-24 w-full object-cover rounded-md"/>
            <img src={property.image} className="h-24 w-full object-cover rounded-md"/>
            <img src={property.image} className="h-24 w-full object-cover rounded-md"/>
            <img src={property.image} className="h-24 w-full object-cover rounded-md"/>
          </div>
        </div>


        {/* RIGHT SIDE — DETAILS */}
        <div>

          <h1 className="text-4xl font-bold mb-3">
            {property.title}
          </h1>

          <p className="text-gray-500 mb-6">
            {property.location}
          </p>

          <p className="text-3xl font-bold text-primary mb-8">
            KES {(property.price / 1_000_000).toFixed(1)}M
          </p>

          {/* PROPERTY STATS */}
          <div className="grid grid-cols-3 gap-6 mb-10 border-b pb-8">
            <div>
              <p className="text-2xl font-bold">{property.bedrooms}</p>
              <p className="text-gray-500">Bedrooms</p>
            </div>

            <div>
              <p className="text-2xl font-bold">{property.bathrooms}</p>
              <p className="text-gray-500">Bathrooms</p>
            </div>

            <div>
              <p className="text-2xl font-bold">{property.sqft}</p>
              <p className="text-gray-500">Sq ft</p>
            </div>
          </div>


          {/* DESCRIPTION */}
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-3">Description</h2>

            <p className="text-gray-600 leading-relaxed">
              This beautiful property located in {property.location} offers
              modern architecture, spacious interiors, and a peaceful
              environment perfect for families or investment.
            </p>
          </div>


          {/* FEATURES */}
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-4">Features</h2>

            <div className="grid grid-cols-2 gap-3 text-gray-700">
              <div>✓ Swimming Pool</div>
              <div>✓ 24/7 Security</div>
              <div>✓ Parking</div>
              <div>✓ Garden</div>
              <div>✓ Backup Generator</div>
              <div>✓ Balcony</div>
            </div>
          </div>


          {/* CONTACT BUTTON */}
          <button className="w-full bg-primary text-white py-4 rounded-lg text-lg font-semibold">
            Schedule Viewing
          </button>

        </div>

      </div>

    </div>
  )
}