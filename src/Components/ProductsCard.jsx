import { getDiscountPercent, getFinalPrice, getMainImage, hasDiscount, isInStock } from "../Utils/Product";

export default function ProductsCard({product,onRmove,addToCart}) {

    const available=isInStock(product)
  return (
    <>
<div className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover: -translate-y-1 hover:shadow-lg">
    {/* img-card */}
    <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img src={getMainImage(product)} alt={product.name} className={` h-full w-full object-cover transition duration-300 group-hover:scale-105 ${available?"":"opacity-50 grayscale"}`}/>
        {hasDiscount(product)&& (<span className=" absolute left-3 top-3 rounded-fullbg-red-500bpx-2 py-1 font-bold text-white">{getDiscountPercent(product)} %</span>)}
    </div>
    <h3>{product.name}</h3>
    {/* price */}
    <div className="mt-auto flex items-baseline gap-2">
        <strong className="text-lg font-bold text-gray-900">${getFinalPrice(product)}</strong>
        {hasDiscount(product) && <del className="text-sm text-gray-400">${product.price}</del>}

    </div>
    {/* action */}
    <div>
        <button disabled={!available} onClick={()=>addToCart?.(product._id)}  className=" mt-2 w-full  rounded-full bg-gray-800 px-2.5 py-1 text-xs font-medium text-white">{!available ? "out of stock":"add to cart"}</button>
        {onRmove && (
       <button onClick={()=>onRmove(product._id)} className=" absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-gray-500 shadow transition hover:bg-red-50 hover:text-red-500">Delete</button>

        )}

    </div>
    </div>        

    </>
  )
}
