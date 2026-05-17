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
    <div className="max-w-5xl mx-auto py-20 px-4">
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-[400px] object-cover rounded-lg mb-8"
      />

      <h1 className="text-4xl font-bold mb-4">{property.title}</h1>

      <p className="text-lg text-gray-500 mb-4">{property.location}</p>

      <p className="text-3xl font-bold text-primary mb-8">
        KES {(property.price / 1_000_000).toFixed(1)}M
      </p>

      <div className="grid grid-cols-3 gap-6">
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
    </div>
  )
}