import g1 from '../assets/gallery/g.png'
import g2 from '../assets/gallery/g1.png'
import g3 from '../assets/gallery/g3.png'

function Gallery() {
  const images = [g1, g2, g3]

  return (
    <div className="w-full flex justify-center">
      <div className="w-[70%] py-24">
        <h1 className="text-5xl font-bold text-green-600">
          GALLERY
        </h1>

        <p className="text-gray-500 mt-4">
          Take a look at our food, drinks, and cozy atmosphere.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {images.map((image, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-lg group"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="w-full h-72 object-cover transition duration-300 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery