"use client";
import { useState } from "react";


const BookEvent = () => {
    const [email,setEmail]=useState("");
    const [submitted, setSubmitted]=useState(false);
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you can handle the form submission, e.g., send the email to your backend
        console.log("Email submitted:", email);
        setSubmitted(true);
    }
  return (
    <div id="book-event">
        {submitted ? (
            <p className="success-message">Thank you for signing up!</p>
        ) : (
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email Address</label>
                    <input 
                        type="email" 
                        id="email" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        placeholder="Enter Your Email Address" />
                </div>

                <button type="submit" className="button-submit">Submit</button>
            </form>
        )}
    </div>
  )
}

export default BookEvent