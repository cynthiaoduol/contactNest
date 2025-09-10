import React, { useState } from "react";
import axios from "axios";

const SignUpForm = () => {
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        if (!formData.first_name.trim()) return "First name is required.";
        if (!formData.last_name.trim()) return "Last name is required.";
        if (!formData.email.trim()) return "Email is required.";
        //Email regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email))
            return "Please enter a valid email address.";
        if (!formData.password) return "Password is required.";
        if (formData.password.length < 6)
            return "Password must be at least 6 characters.";
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        setLoading(true);

        try {
            await axios.post("http://127.0.0.1:8000/api/register/", formData);
            setSuccess(
                `Account created successfully! Please check ${formData.email} to verify your email.`
            );
            setFormData({ first_name: "", last_name: "", email: "", password: "" });
        } catch (err) {
            console.error(err);
            if (err.response) {
                setError(
                    err.response.data?.detail ||
                    "Registration failed. Please check your input and try again."
                );
            } else {
                setError("Unable to connect to the server. Please try again later.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md p-6 bg-white rounded-2xl shadow-md">
                <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    Create an Account
                </h2>

                {success && (
                    <div className="p-3 mb-4 text-green-700 bg-green-100 rounded-xl">
                        {success}
                    </div>
                )}
                {error && (
                    <div className="p-3 mb-4 text-red-700 bg-red-100 rounded-xl">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block mb-1 text-gray-700">First Name</label>
                        <input
                            type="text"
                            name="first_name"
                            value={formData.first_name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-gray-700">Last Name</label>
                        <input
                            type="text"
                            name="last_name"
                            value={formData.last_name}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border rounded-xl focus:ring focus:ring-blue-200 outline-none"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {loading ? "Creating account..." : "Sign Up"}
                    </button>
                </form>

                <p className="text-center text-gray-600 text-sm mt-4">
                    Already have an account?{" "}
                    <a href="/login" className="text-blue-600 hover:underline">
                        Log In
                    </a>
                </p>
            </div>
        </div>
    );
}


export default SignUpForm