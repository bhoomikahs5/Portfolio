import React from 'react';
import axios from 'axios';
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { useForm } from "react-hook-form";
import toast from 'react-hot-toast';

function Contact() {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm()

    const onSubmit = async (data) => {
        const userInfo = {
            name: data.name,
            email: data.email,
            message: data.message
        }
        try {
            await axios.post("https://getform.io/f/akkpgdla", userInfo);
            toast.success("Message Sent...!");
        }
        catch (error) {
            console.log(error)
            toast.error("Something went wrong...!")
        }
    }
    return (
        <div name="Contact" className="bg-black text-white min-h-screen flex items-center justify-center px-4 py-10">
            <div className="bg-gray-900 shadow-lg rounded-2xl p-8 w-full max-w-3xl">
                {/* Heading */}
                <h1 className="text-3xl font-bold text-center mb-8">Contact Us</h1>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Contact Details */}
                    <div className="space-y-6">
                        {/* Location */}
                        <div className="flex items-start space-x-4">
                            <FaLocationDot className="hover:text-purple-500 text-2xl mt-1" />
                            <div>
                                <p className="font-semibold text-lg">Location</p>
                                <p className="text-gray-50">Bangalore</p>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-start space-x-4">
                            <MdEmail className="hover:text-purple-500 text-2xl mt-1" />
                            <div>
                                <p className="font-semibold text-lg">Email</p>
                                <p className="text-gray-50">bhoomihs89@gmail.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form
                        // action="https://getform.io/f/akkpgdla"
                        // method="POST"
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4">
                        <div>
                            <label className="block font-medium mb-1">Name</label>
                            <input
                                {...register("name", { required: true })}
                                id='name'
                                type="text"
                                name='name'
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-100"
                                placeholder="Your Name"
                            />
                            {errors.name && <span>This field is required</span>}
                        </div>
                        <div>
                            <label className="block font-medium mb-1">Email</label>
                            <input
                                {...register("email", { required: true })}
                                id='email'
                                type="email"
                                name='email'
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-100"
                                placeholder="Your Email"
                            />
                            {errors.email && <span>This field is required</span>}
                        </div>
                        <div>
                            <label className="block font-medium mb-1">Message</label>
                            <textarea
                                {...register("message", { required: true })}
                                id='message'
                                rows="4"
                                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-100"
                                placeholder="Your Message"
                                name='message'
                            ></textarea>
                            {errors.message && <span>This field is required</span>}
                        </div>
                        <button
                            type="submit"
                            className="bg-purple-500 hover:bg-purple-600 border border-purple-400 text-xl font-medium px-4 py-2 rounded-xl w-full transition text-gray-900"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Contact;
