import { useEffect, useState } from "react";
import { getMyWishlist,removeFromWishlist,clearWishlist } from "../api/wishlist.api";
import ProductsCard from "../Components/ProductsCard";

export default function WishList() {
  const [favorites, setFavorites] = useState([]);

  const [loading, setLoding] = useState(true);

  const [error, setErorr] = useState(null);
  const [clearing,setClearing]=useState(false)

  useEffect(()=>{
   getMyWishlist()
   .then((res)=>setFavorites(res.data.WishList?.product??[]))
   .catch((e)=> setErorr(e.response ?.data?.massage||e.massage))
   .finally(()=>setLoding(false))
  },[])


  const handelRemove= async(id)=>{

    const previous=favorites
    setFavorites((prev)=>prev.filter((p)=>p._id !== id))
    try{

        await removeFromWishlist(id)
    }catch {
        setFavorites(previous)

    }

  }

  const handelClearWishList=async()=>{
    const prev=favorites
    setClearing(true)
    setFavorites([])
    try{
        await clearWishlist()
    }catch(e){
        setFavorites(prev)
        alert(e.response?.data?.massage ||"there is error ")

    }finally{
        setClearing(false)
    }

  }
if(loading)return <p className="text-center my-6">loading...</p>
if(error)return <p className="text-center"> erorr massage :{error}</p>

if(favorites.length ===0)return <p className="text-center my-6 text-2xl"> your wishlist is empty</p>


  return(
    <>
    <section className="mx-auto max-w-7xl px-4 py-8">
        <h3> WishList ({favorites.length})</h3>

        {favorites.length >0 && (
 <button className="bg-gray-400 text-white py-2 px-3 rounded-md mx-2  hover:bg-gray-500 hover:cursor-pointer" onClick={handelClearWishList}>{clearing ? "clearing..":"clear all"}</button>
        )}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((fav)=>(
                <ProductsCard key={fav._id} product={fav} onRmove={handelRemove}/>
               
            ))}

        </div>
    </section>
    </>
  );
}
