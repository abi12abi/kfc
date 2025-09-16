import React, { useEffect, useState } from 'react'
import './nav.css'
import {useParams} from 'react-router-dom'

const Edit = () => {
    const { id } = useParams();
    const [editproduct, setEditproduct] = useState({
        title: "",
        img: "",
        price: "",
        des: ""
    })

    useEffect(() => {
        fetch(`http://localhost:5000/getfood/${id}`)
            .then((res) => res.json())
            .then((data) => setEditproduct(data));
    })

    const handleUpdate = (event) => {
        event.preventDefault()
        const form = event.target
        const title = form.title.value
        const img = form.img.value
        const price = form.price.value
        const des = form.des.value
        // const quantity = 1

        const obj = {
            title,
            img,
            price,
            des
        }

        fetch(`http://localhost:5000/updatefood/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(obj),
        })

            .then((res) => res.json())
            .then((data) => {
                alert("food added successfully");
                window.location.href = "/dashboard";
            });
    };
    return (
        <>
            <form className='form' onSubmit={handleUpdate}>
                <label value="title">Title:</label>
                <input type='text' name='title' id='title' defaultValue={editproduct.title}></input><br></br>


                <label value='img'>Img:</label>
                <input type='text' name='img' id='img' defaultValue={editproduct.img}></input><br></br>


                <label value='des'>Des:</label>
                <input type='text' name='des' id='des' defaultValue={editproduct.des}></input><br></br>


                <label value='price'>Price:</label>
                <input type='text' name='price' id='price' defaultValue={editproduct.price}></input><br></br>


                <button className='but'>Submit</button>
            </form>
        </>
    )
}

export default Edit
