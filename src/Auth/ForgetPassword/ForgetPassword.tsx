import { Link } from "react-router";
import LogoComp from "../../Components/LogoComp";
import LeftIcon from '../../assets/icons/LeftIcon.svg?react'
import Correct from "../../assets/icons/Correct.svg?react"
import { useForm } from 'react-hook-form'

import { zodResolver } from '@hookform/resolvers/zod'
import {
    ForgetSchema,
    type ForgetPasswordValues
} from './ForgotSchema.tsx'
import { useState, useEffect } from "react";

// sendResetPasswordEmail API fun
async function sendResetPasswordEmail(data: ForgetPasswordValues) {
    const redirectUrl = `${window.location.origin}/resetPassword`

    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/recover?redirect_to=${(redirectUrl)}`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            },
            body: JSON.stringify({
                email: data.email,
            })
        }
    )

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.msg || result.message || 'Something went wrong')
    }

    return result
}




export default function ForgetPassword() {
    const errorStyle = 'mt-1 text-xs text-red-500'

    const [isLoading, setIsLoading] = useState(false)
    const [isEmailSent, setIsEmailSent] = useState(false)
    const [countdown, setCountdown] = useState(300)  // 5 min
    // Format countdown
    const minutes = Math.floor(countdown / 60)
    const seconds = countdown % 60

    const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    useEffect(() => {
        if (!isEmailSent || countdown === 0) return

        const timer = setInterval(() => {
            setCountdown((prev) => prev - 1)
        }, 1000)

        return () => clearInterval(timer)

    }, [isEmailSent, countdown])

    // zodResolver
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgetPasswordValues>({
        resolver: zodResolver(ForgetSchema),
    })

    // onSubmit
    const onSubmit = async (data: ForgetPasswordValues) => {
        setIsLoading(true)
        try {
            const result = await sendResetPasswordEmail(data);
            setIsEmailSent(true)
            setCountdown(300)

            console.log('Login successful:', result)
        } catch (error) {
            console.error('Reset password error:', error)
        } finally {
            setIsLoading(false)
        }
    }




    return (
        <>
            <div className='flex flex-col min-h-screen bg-[var(--Background-Default-109)] '>
                <div className="max-h-[84px]" > <LogoComp /></div>
                <div className="flex flex-col p-[61px_16px]  flex items-center justify-center ">
                    <form onSubmit={handleSubmit(onSubmit)}
                        className="flex flex-col md:w-[35%] gap-[24px]  bg-[var(--Background-Default)] rounded-[2px] border border-[var(--Palette-Color-006)] p-10  " >
                        <div className=" flex flex-col text-center md:text-start gap-[7px]">
                            <h2 className="text-heading-h1 text-[var(--Primary-Default)] ">Forgot password?</h2>
                            <p className=" text-body-medium-2  text-[var(--Palette-Color-001)] ">No worries, we'll send you reset instructions.</p>
                        </div>
                        <div className=" flex flex-col gap-6 ">
                            <div className=" flex flex-col gap-2 ">
                                <label htmlFor="email" className=" text-[var(--Palette-Color-001)] text-caption " >Email address</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder=" Enter your email"
                                    className=" rounded-[8px] p-[13px_16px] border border-[var(--Palette-Color-006)] bg-[var(--Palette-Color-002)] text-text-body-large text-[var(--Palette-Color-007)] "
                                    {...register('email')}
                                />
                                {errors.email && (
                                    <p className={errorStyle}>
                                        {errors.email.message}
                                    </p>
                                )}

                            </div>

                            <button type="submit"
                                disabled={isLoading}
                                className={` rounded-[4px]  p-[12px] shadow-[0_1px_2px_0_#0000000D] text-label-large text-[var(--Background-Default)]
                                    ${isEmailSent ? 'bg-[var(--Palette-Color-004)]' : 'bg-linear-to-r from-[#003D9B] to-[#0052CC]'}`}>
                                {isLoading
                                    ? 'Sending...'
                                    : isEmailSent
                                        ? 'Resend'
                                        : 'Send Reset Link'
                                }
                            </button>

                        </div>

                        {/* success message while resetpassword */}
                        <div className=" flex flex-col gap-3 rounded-[4px] p-4 bg-[var(--Palette-Color-054]  backdrop-blur-[12px] ">
                            {isEmailSent && (
                                <>
                                    <div className="flex rounded-[4px] gap-[8.6px]  ">
                                        <Correct />
                                        <p className="flex-wrap text-body-small text-[var(--Palette-Color-044)]">
                                            If an account exists with this email, we've sent a password reset link.</p>

                                    </div>
                                    <div className="flex justify-between pt-[12px] border-t-[1px] border-t-[var(--Palette-Color-055)">
                                        <Link to='/sign-up' className="text-caption text-[var(--Palette-Color-056)] " >Didn't receive the email?</Link>

                                        <button
                                            type="button"
                                            disabled={countdown > 0 || isLoading}
                                            onClick={handleSubmit(onSubmit)}
                                            className="text-[var(--Primary-Default)]  border-none"
                                        >
                                            {countdown > 0
                                                ? `Resend in ${formattedTime}`
                                                : 'Resend Email'
                                            }
                                        </button>
                                    </div>
                                </>
                            )}

                            <Link to='/login' className="flex justify-center items-center gap-2 pt-6 text-body-medium text-[var(--Primary-Default)]" >
                                <span> <LeftIcon /> </span> Back to log in
                            </Link>
                        </div>

                    </form>


                </div>

            </div>
        </>
    )
}
