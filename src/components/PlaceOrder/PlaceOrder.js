import React from 'react';
import { useForm } from "react-hook-form"
import './PlaceOrder.css'
import { clearTheCart, getStoredCart } from '../../utilities/fakedb';

const PlaceOrder = () => {
    const { register, handleSubmit, reset } = useForm()
    const onSubmit = (data) => {
        const saveCart = getStoredCart();
        console.log(saveCart)
        data.order = saveCart;
        fetch('http://localhost:5000/places-orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(orders => {
                if (orders.insertedId) {
                    alert("Orders place successfully");
                    clearTheCart();
                    reset();
                }
            })
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <input {...register("firstName", { required: true, maxLength: 20 })} placeholder='first Name' />
            <input {...register("lastName", { pattern: /^[A-Za-z]+$/i })} placeholder='Last Name' />
            <input {...register("address", { required: true })} placeholder='Address' />
            <input {...register("email", { required: true })} placeholder='email' />
            <input type="number" {...register("phone", { required: true })} placeholder='Phone Number' />
            <input type="submit" />
        </form>
    );
};

export default PlaceOrder;