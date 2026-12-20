import { useState } from "react";
import LogoComp from "../../Components/LogoComp";
import EyeOff from '../../assets/icons/eye-off.svg?react'
import Eye from '../../assets/icons/eye.svg?react'
import LeftIcon from "../../assets/icons/LeftIcon.svg?react"
import { ResetSchema, type ResetPassValues } from "./ResetSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";




export default function ResetPassword() {

    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()



    //URLSearchParams
    const hashParams = new URLSearchParams(window.location.hash.substring(1));

    console.log('URL Hash Params:', [...hashParams.keys()]);
    console.log('Recovery Type:', hashParams.get('type'));

    const recoveryToken = hashParams.get('access_token');

    console.log('Recovery Token Exists:', !!recoveryToken);


    // zodResolver
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<ResetPassValues>({
        resolver: zodResolver(ResetSchema),
    })

    // resetPassword API function
    async function resetPassword(data: ResetPassValues, recoveryToken: string) {
        const response = await fetch(
            `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/user`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
                    Authorization: `Bearer ${recoveryToken}`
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


    // onSubmit
    const onSubmit = async (data: ResetPassValues) => {
        setIsLoading(true)

        try {
            const result = await resetPassword(data, recoveryToken!)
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

      
<div className="flex min-h-screen flex-col bg-[var(--Background-Default-109)]">
    <div>
        <LogoComp />
    </div>

    <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 md:px-8">
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex w-full max-w-[448px] flex-col gap-6 rounded-[2px] border border-[var(--Palette-Color-006)] bg-[var(--Background-Default)] p-5 sm:p-8 md:p-10"
        >
            <div className="flex flex-col text-center md:text-start">
                <h2 className="text-heading-h2 text-[var(--Primary-Default)]">
                    Create a New Password
                </h2>

                <p className="pt-4 text-body-medium-2 text-[var(--Palette-Color-001)] sm:pt-[26px]">
                    Create a new, strong password to secure your workstation access.
                </p>
            </div>

            <div className="flex flex-col gap-6 pt-4 sm:pt-[38px]">

                {/* Password */}
                <div className="flex flex-col">
                    <label htmlFor="password" className="labelStyle">
                        New Password
                    </label>

                    <div className="inputStyle flex justify-between">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            className="w-full border-none outline-none"
                            id="password"
                            {...register('password')}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? (
                                <EyeOff className="h-[15px] w-[22px] text-[var(--Palette-Color-007)]" />
                            ) : (
                                <Eye className="h-[15px] w-[22px] text-[var(--Palette-Color-007)]" />
                            )}
                        </button>
                    </div>

                    {errors.password && (
                        <p className="errorStyle">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                {/* Confirm Password */}
                <div className="flex flex-col">
                    <label htmlFor="confirmPassword" className="labelStyle">
                        Confirm Password
                    </label>

                    <div className="inputStyle flex justify-between">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            id="confirmPassword"
                            className="w-full border-none outline-none"
                            {...register('confirmPassword')}
                        />
                    </div>

                    {errors.confirmPassword && (
                        <p className="errorStyle">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>

                {/* Password Requirements */}
                <div className="flex flex-col gap-[7.5px] rounded-[8px] bg-[var(--Palette-Color-017)] p-4">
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

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full cursor-pointer rounded-[2px] bg-linear-to-r from-[#003D9B] to-[#0052CC] py-[15.5px] text-label-large text-[var(--Background-Default)]"
                >
                    {isLoading ? 'Updating...' : 'Update Password'}
                </button>

                {/* Back to Login */}
                <div>
                    <Link
                        to="/login"
                        className="flex items-center justify-center gap-[8px] text-[var(--Primary-Default)]"
                    >
                        <LeftIcon />
                        <span className="text-body-medium">
                            Back to Log in
                        </span>
                    </Link>
                </div>

            </div>
        </form>
    </div>
</div>



    </>
}