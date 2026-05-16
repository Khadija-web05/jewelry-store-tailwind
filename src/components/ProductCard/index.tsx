// Reusable product card — dark mode aware

interface ProductCardProps {
  image: string
  alt: string
  name: string
  price: string
  onBuy: () => void
}

function ProductCard({ image, alt, name, price, onBuy }: ProductCardProps) {
  return (
    <div className="flex flex-col w-60 min-h-[430px] bg-white dark:bg-gray-800 border border-[#d8b6bd] dark:border-gray-700 rounded-xl p-4 text-center hover:border-[#8b3a4a] dark:hover:border-rose-500 hover:shadow-lg transition-all duration-200">
      <img
        src={image}
        alt={alt}
        className="w-full h-52 object-cover rounded-lg mb-3"
        onError={e => { (e.target as HTMLImageElement).src = 'https://placehold.co/240x208/f8e8ec/8b3a4a?text=💎' }}
      />
      <h3 className="text-[#5c2d36] dark:text-rose-300 text-base font-semibold mb-1">{name}</h3>
      <p className="text-[#8b3a4a] dark:text-[#c89b3c] font-bold text-sm mb-3">{price}</p>
      <button
        onClick={onBuy}
        className="mt-auto bg-[#8b3a4a] text-white px-4 py-2.5 rounded-lg cursor-pointer hover:bg-[#c89b3c] transition-colors duration-200 font-semibold text-sm"
      >
        Buy Now
      </button>
    </div>
  )
}

export default ProductCard
