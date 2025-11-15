import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const ProductList = () => {
    const [products, setProduct] = useState([])
    const [search, setSearch] = useState("")
    const [user, setUser] = useState(null)


    const saveData = JSON.parse(localStorage.getItem("products")) || []
    const loginUser = JSON.parse(localStorage.getItem("user"))
  
   
    useEffect(() => {
        setProduct(saveData)
    }, [])
    useEffect(() => {
        setUser(loginUser)
    }, [])
    
    const handleDelete = (id) => {
        const newProducts = products.filter((product) => product.id !== id)
        setProduct(newProducts)
        localStorage.setItem("products", JSON.stringify(newProducts))
        toast.success("product delete successfully")
    }

    const filterSearch = products.filter((product) => product.name.toLowerCase().includes(search.toLowerCase()) || product.price.toString().includes(search.toString()))
    localStorage.getItem("user")
   


    return (
        <div>
            <h1 className='text-center text-3xl'>Product List</h1>
            <div className='flex justify-between'>
                <Link to='/product/create/' className='px-6 py-4 inline-block text-white rounded-lg cursor-pointer bg-green-600'>Add New Product</Link>
                <p className='text-lg'>Username is :{user?.username}</p>
                <input
                    type="search"
                    name=""
                    id=""
                    placeholder="Enter Search here.."
                    className="border border-solid border-gray-900 rounded-md py-4 px-6"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />


            </div>

            <table className='w-full mt-10 p-4 border border-solid border-black'>
                <thead className='p-4 border border-solid border-black'>
                    <tr className='p-4 border border-solid border-black'>
                        <th className='p-4 border border-solid border-black'>No</th>
                        <th className='p-4 border border-solid border-black'>Name</th>
                        <th className='p-4 border border-solid border-black'>Price</th>
                        <th className='p-4 border border-solid border-black'>Action</th>
                    </tr>
                </thead>
                <tbody className='p-4 border border-solid border-black'>
                    {

                        filterSearch.length > 0 ? (
                            filterSearch.map((product, index) => {
                                return (
                                    <tr key={index} className='p-4 border border-solid border-black'>
                                        <td className='p-4 border border-solid border-black text-center'>{index + 1}</td>
                                        <td className='p-4 border border-solid border-black text-center'>{product.name}</td>
                                        <td className='p-4 border border-solid border-black text-center'>{product.price}</td>
                                        <td className='p-4 border border-solid border-black text-center'>
                                            <Link to='/product/update/' className='px-6 py-4 inline-block text-white rounded-lg cursor-pointer bg-yellow-500'>Edit</Link>

                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className='px-4 py-2 bg-red-500 text-white rounded-lg'>Delete</button>
                                        </td>
                                    </tr>
                                )
                            })
                        ) : (
                            <tr className='p-4 border border-solid border-black'>
                                <td colSpan={4} className=' p-4 border border-solid border-black text-center'> No product found</td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}

export default ProductList