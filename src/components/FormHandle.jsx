import React from "react";
import './landing.css'
import toast, { Toaster } from "react-hot-toast";

export default function FormHandle(){

    const handleform = () => {
        toast.success("Form submitted")
        window.location.href = "./userForms"        
    }


    return (
        <>
            <div className="landing-page-container">
                <div className="hero">
                    <h1>Welcome Back!!</h1>
                    <p>Click the button to proceed:</p>
                    <form action="post" onSubmit={(e) => e.preventDefault()}>

                        <button onClick={handleform}>proceed</button>

                    </form>
                </div>
            </div>
        
        
        </>
    );
}