import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const ProductCreate = () => {
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const navigate = useNavigate()

    const handelSubmit = (e)=>{
        e.preventDefault()
        if(!name || !price){
            toast.error("All fields are required")
            return  
        }
        const product = JSON.parse(localStorage.getItem("products")) || []
        const newProduct = {
            id:Date.now(),
            name,
            price,
        }
        product.push(newProduct)
        localStorage.setItem("products",JSON.stringify(product))
        toast.success("Create Sucessfully!")
        navigate('/')
       
    }

    return (
        <div className="flex justify-center items-center flex-col h-screen">
            <h1 className="text-center text-4xl">Product Create Form</h1>
            <form onSubmit={handelSubmit}
                action=""
                className="grid grid-cols-1 gap-4 w-full max-w-1/2 mx-auto mt-5"
            >
                <input
                    type="text"
                    name=""
                    id=""
                    placeholder="Enter Product Name"
                    className="border border-solid border-gray-900 rounded-md py-4 px-6"
                    value={name}
                    onChange={(e)=> setName(e.target.value)}
                />
                <input
                    type="number"
                    name=""
                    id=""
                    placeholder="Enter Product Price"
                    className="border border-solid border-gray-900 rounded-md py-4 px-6"
                    value={price}
                    onChange={(e)=> setPrice(e.target.value)}
                />
                <button type="submit" className="bg-gray-800 py-3 rounded-md text-white text-2xl">Create</button>
            </form>
        </div>
    );
};

export default ProductCreate;
