import React, { useEffect, useState } from 'react'
import ban from "../../assets/banner.jpg"
import Container from '../container/Container'
import axios from 'axios'

const Banner = () => {

    const [data, setData] = useState([]);

    // const [data, setData] = useState({
    //     title: "",
    //     price: "",
    //     description: "",
    //     category: "",
    //     image: ""
    // })
    useEffect(() => {

        axios.get("http://localhost:3000/alltodos").then((res) => {
            setData(res.data.data)


        }).catch((err) => {
            console.error("Error fetching data:", err);
        });

    }, [data])
    const handleDelete = (id) => {
        axios.delete(`http://localhost:3000/delete/${id}`)
    }

    return (
        <>
            <section className='py-24 bg-radial-[at_25%_25%] from-white to-zinc-900 to-90% opacity-80'>
                <Container>
                    <div className="">
                        <div className=" grid grid-cols-3   gap-5">


                            {data.map((item) => (


                                <div className="  p-4 border  bg-[#AE85D4] ">

                                    <div className="flex gap-5">
                                        <button className='px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 mt-5'>Edit</button>
                                        <button onClick={() => handleDelete(item._id)} className='px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 mt-5'>Delete</button>
                                    </div>
                                    <h2 className='text-3xl text-[#000] font-primary font-bold mt-5 '>{item.title}</h2>
                                    <p className='text-[20px] text-[#000] font-secondary font-normal mt-5'>{item.category}</p>
                                    <p className='text-[16px] text-[#000] font-secondary font-normal mt-5'>{item.description}</p>
                                    <h2 className='text-2xl text-[#000] font-primary font-bold mt-5 '>${item.price}</h2>
                                    <img className='w-[200px] h-[200px]' src={item.image} alt="" />
                                    <button className='px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 mt-5'>Add to card</button>
                                </div>
                            ))}


                        </div>

                    </div>
                </Container>
            </section>
        </>
    )
}

export default Banner