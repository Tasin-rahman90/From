import React, { useState } from 'react'
import BGimg from '../assets/Desktop - 3.png'
import img from '../assets/image (2).png'
import apple from '../assets/image 1.png'
import gmail from '../assets/gmail.png'
import image from '../assets/image 3.png'

const From = () => {




    return (
        <>



        
            <div
                className="min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-16 relative"
                style={{ backgroundImage: `url(${BGimg})`, fontFamily: "'Manrope', sans-serif" }}
            >
               
                
                <div className="absolute inset-0 bg-black/30" />

                <div className="relative w-full max-w-sm bg-[#FAF6EF] mx-auto rounded-3xl px-9 py-11 border border-[#E3D9C6] shadow-[0_30px_60px_-15px_rgba(16,16,18,0.5)]">


                    <p className="text-center text-[10px] tracking-[0.25em] uppercase text-[#B08D57] font-semibold mb-5">
                        Secure Access
                    </p>


                    <img className="mx-auto h-9 w-auto" src={img} alt="Logo" />


                    <h2
                        className="text-[#101012] text-center pt-4 text-[28px] leading-none"
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
                    >
                        Welcome Back
                    </h2>
                    <p className="text-[13px] text-[#5C5750] text-center pt-2">
                        Please enter your details to sign in.
                    </p>


                    <div className="flex items-center justify-center gap-3 mt-7">
                        <button className="flex-1 flex items-center justify-center bg-white border border-[#E3D9C6] hover:border-[#B08D57] hover:shadow-[0_4px_14px_-4px_rgba(176,141,87,0.4)] transition-all duration-300 rounded-full py-2.5">
                            <img className="h-4.5 w-4.5" src={apple} alt="Sign in with Apple" />
                        </button>
                        <button className="flex-1 flex items-center justify-center bg-white border border-[#E3D9C6] hover:border-[#B08D57] hover:shadow-[0_4px_14px_-4px_rgba(176,141,87,0.4)] transition-all duration-300 rounded-full py-2.5">
                            <img className="h-4.5 w-4.5" src={gmail} alt="Sign in with Google" />
                        </button>
                        <button className="flex-1 flex items-center justify-center bg-white border border-[#E3D9C6] hover:border-[#B08D57] hover:shadow-[0_4px_14px_-4px_rgba(176,141,87,0.4)] transition-all duration-300 rounded-full py-2.5">
                            <img className="h-4.5 w-4.5" src={image} alt="Sign in with other" />
                        </button>
                    </div>


                    <div className="flex items-center gap-3 mt-7">
                        <span className="h-px flex-1 bg-[#E3D9C6]" />
                        <span className="h-1.5 w-1.5 rotate-45 bg-[#B08D57]" />
                        <span className="h-px flex-1 bg-[#E3D9C6]" />
                    </div>


                    <form className="mt-7 space-y-5">
                        <div className="group">
                            <label className="block text-[10px] tracking-[0.15em] uppercase text-[#5C5750] font-semibold mb-2">
                                E-Mail Address
                            </label>
                            <input
                                className="w-full bg-transparent border-b border-[#E3D9C6] pb-2 text-sm text-[#101012] placeholder:text-[#B7AF9E] outline-none focus:border-[#B08D57] transition-colors duration-300"
                                placeholder="you@example.com"
                                type="email"
                            />
                        </div>

                        <div className="group">
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-[10px] tracking-[0.15em] uppercase text-[#5C5750] font-semibold">
                                    Password
                                </label>
                                <a href="#" className="text-[11px] text-[#B08D57] hover:text-[#101012] transition-colors">
                                    Forgot?
                                </a>
                            </div>
                            <input
                                className="w-full bg-transparent border-b border-[#E3D9C6] pb-2 text-sm text-[#101012] placeholder:text-[#B7AF9E] outline-none focus:border-[#B08D57] transition-colors duration-300"
                                placeholder="••••••••"
                                type="password"
                            />
                        </div>

                        <button
                       
                        
                            type="submit"
                            className="signin-btn w-full mt-4 py-3 rounded-full text-[#FAF6EF] bg-[#101012] font-semibold text-sm tracking-wide relative overflow-hidden"
                        >
                            Sign In
                        </button>
                    </form>


                    <p className="text-center text-[13px] text-[#5C5750] mt-7">
                        Don't have an account?{' '}
                        <a href="#" className="text-[#101012] font-semibold border-b border-[#B08D57] hover:text-[#B08D57] transition-colors">
                            Sign up
                        </a>
                    </p>
                </div>


                <style>{`
                .signin-btn {
                    background-image: linear-gradient(
                        120deg,
                        #101012 0%,
                        #101012 40%,
                        #B08D57 50%,
                        #101012 60%,
                        #101012 100%
                    );
                    background-size: 250% 100%;
                    background-position: 100% 0;
                    transition: background-position 0.6s ease;
                }
                .signin-btn:hover {
                    background-position: 0 0;
                }
            `}</style>
            </div>
        </>
    )
}

export default From