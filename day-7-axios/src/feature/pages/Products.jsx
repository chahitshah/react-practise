import React, { useEffect, useState } from 'react'
import api from '../services/api.js'
import ProductCard from '../components/ProductCard.jsx';
const Products = () => {

    const [products, setProducts] = useState([]);
    const [loading, setloading] = useState(true);
    const [error, seterror] = useState(null);
    const [page, setPage] = useState(1);

    const limit = 5;

    const skip = (page - 1) * limit;

    useEffect(()=>{

        const fetchProduct = async () =>{

            setloading(true);
                seterror(null);

            try{
        
                const res = await api.get("/products",{
                    params:{
                        limit,
                        skip
                    }
                })
                setProducts(res.data.products)
                console.log(res)
                
            
            }catch(err)
            {
                seterror("failed to load products")
            }finally{
                setloading(false)
            }
        }

        fetchProduct()
    },[page])

    if(loading) return <p>Loading....</p>
    if(error) return <p>{error}</p>
  return (
    <div>
        {
            products.map((items)=>{
                return <ProductCard key={items.id} image={items.thumbnail} title={items.title} price={items.price} description={items.description} category={items.category}/>
            })
        }

        <div class="flex items-center gap-3">
  <button
    onClick={()=>{setPage((prev)=>prev-1)}}
    disabled={page === 1}
    type="button"
    class="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
  >
    Previous
  </button>

  <button
    onClick={()=>{setPage((prev)=>prev+1)}}
    type="button"
    class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
  >
    Next
  </button>
</div>


    </div>
  )
}

export default Products