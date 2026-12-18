import { useState } from "react";
import LogoComp from "../../Components/LogoComp";
import EyeOff from '../../assets/icons/eye-off.svg?react'
import Eye from '../../assets/icons/eye.svg?react'
import LeftIcon from "../../assets/icons/LeftIcon.svg?react"
import { ResetSchema, type ResetPassValues } from "./ResetSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import Cookies from "../../Utils/cookies";
import toast from "react-hot-toast";


// resetPassword API function
async function resetPassword(data: ResetPassValues) {
    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/user`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                Authorization: `Bearer ${access_Token}`
            },
            body: JSON.stringify({
                password: data.password,
            })
        }
    )
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.msg || 'Reset Password Faild')
    }
    return result

}

export default function ResetPassword() {
    const access_Token = Cookies.get('access_token')

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()



    // zodResolver
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<ResetPassValues>({
        resolver: zodResolver(ResetSchema),
    })


    // onSubmit
    const onSubmit = async (data: ResetPassValues) => {
        setIsLoading(true)

        try {
            const result = await resetPassword(data)
            console.log('Reset successful:', result)
            toast.success("Reset successful!")
            navigate('/login')
        } catch (error) {
            console.error('reset error:', error)
            toast.error(
                error instanceof Error ? error.message : 'Something went wrong'
            )
        } finally {
            setIsLoading(false)
        }
    }

    // password requiments indicator
    const password = watch('password') || ''

    const passwordRequirements = [
        {
            label: 'At least 8 characters',
            valid: password.length >= 8,
        },
        {
            label: 'One uppercase, lowercase, and digit',
            valid:
                /[a-z]/.test(password) &&
                /[A-Z]/.test(password) &&
                /[0-9]/.test(password),
        },
        {
            label: 'One special character',
            valid: /[^A-Za-z0-9\s]/.test(password),
        },
    ]
    return <>

        <div className="flex flex-col min-h-screen  bg-[var(--Background-Default-109)]  ">
            <div><LogoComp /></div>
            <div className="flex flex-col p-[61px_16px]  flex items-center justify-center ">
                <form onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col md:w-[35%] gap-[24px]  bg-[var(--Background-Default)] rounded-[2px] border border-[var(--Palette-Color-006)] p-10  " >
                    <div className=" flex flex-col text-center md:text-start ">
                        <h2 className=" text-heading-h2 text-[var(--Primary-Default)]">Create a New Password</h2>
                        <p className="pt-[26px]  text-body-medium-2 text-[var(--Palette-Color-001)]">
                            Create a new, strong password to secure your workstation access.</p>
                    </div>
                    <div className="pt-[38px] flex flex-col gap-6 ">

                        <div className="flex flex-col  ">{/* Password */}
                            <label htmlFor="password" className='labelStyle'>
                                New Password
                            </label>
                            <div className="flex justify-between inputStyle">
                                <input type={showPassword ? 'text' : 'password'}
                                    className="w-full border-none outline-none "

                                    id="pass"
                                    {...register('password')}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ?
                                        <EyeOff className="w-[22px] h-[15px] text-[var(--Palette-Color-007)] " /> :
                                        <Eye className="w-[22px] h-[15px] text-[var(--Palette-Color-007)] " />
                                    }
                                </button>
                            </div>
                            {errors.password &&
                                <p className="errorStyle">
                                    {errors.password.message}
                                </p>
                            }
                        </div>

                        <div className="flex flex-col  ">{/* confirmPassword */}
                            <label htmlFor="password" className='labelStyle'>
                                confirm Password
                            </label>
                            <div className="flex justify-between inputStyle">
                                <input type={showPassword ? 'text' : 'password'}
                                    id="pass"
                                    className="w-full border-none outline-none "
                                    {...register('confirmPassword')}
                                />
                            </div>

                            {errors.confirmPassword &&
                                <p className="errorStyle">
                                    {errors.confirmPassword.message}
                                </p>
                            }

                        </div>
                        {/* passwordRequirements */}
                        <div className="flex flex-col gap-[7.5px] bg-[var(--Palette-Color-017)] rounded-[8px] p-4">
                            {passwordRequirements.map((item, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        checked={item.valid}
                                        readOnly
                                        className="accent-[var(--Palette-Color-020)]"
                                    />

                                    <p className="text-caption2 text-[var(--Palette-Color-001)]">
                                        {item.label}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full cursor-pointer rounded-[2px] pt-[15.5px] pb-[15.5px] text-label-large text-[var(--Background-Default)] bg-linear-to-r from-[#003D9B] to-[#0052CC] "
                        >
                            {isLoading ? 'Updating...' : 'Update Password'}
                        </button>

                        <div>
                            <Link to='/login' className="flex justify-center items-center gap-[8px] text-[var(--Primary-Default)] " >
                                <LeftIcon />
                                <span className=" text-body-medium " >Back to Log in</span>
                            </Link>
                        </div>

                    </div>

                </form>
            </div>
        </div>


    </>
}