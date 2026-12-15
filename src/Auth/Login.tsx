
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    loginSchema,
    type LoginFormValues,
} from './LoginSchema'
import { Link, useNavigate } from 'react-router'
import EyeOff from '../assets/icons/eye-off.svg?react'
import Eye from '../assets/icons/eye.svg?react'
import Cookies from '../Utils/cookies'
import LogoComp from '../Components/LogoComp'

// API login Function
async function login(data: LoginFormValues) {
    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/token?grant_type=password`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            },
            body: JSON.stringify({
                email: data.email,
                password: data.password,
            }),
        }
    )

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.msg)
    }

    Cookies.set('access_token', result.access_token, result.expires_in)
    Cookies.set('refresh_token', result.refresh_token, 60 * 60 * 24 * 30)

    console.log('Saved access token:', Cookies.get('access_token'))
    console.log('Saved refresh token:', Cookies.get('refresh_token'))

    console.log(result)

    return result
}

export default function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')
    const navigate = useNavigate()

    // zodResolver
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    })

    // onSubmit
    const onSubmit = async (data: LoginFormValues) => {
        setIsLoading(true)
        setSuccessMessage('')

        try {
            const result = await login(data)
            console.log('Login successful:', result)
            setSuccessMessage('Login successful!')
            navigate('/Projects')
        } catch (error) {
            console.error('Login error:', error)
        } finally {
            setIsLoading(false)
        }
    }

    const inputStyle =
        'w-full rounded-[2px] border border-slate-200 bg-[var(--Palette-Color-002)] py-[14px] px-[16px] text-sm outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600'

    const labelStyle =
        'mb-2 block text-caption text-[var(--Palette-Color-012)]'

    const errorStyle = 'mt-1 text-xs text-red-500'

    return (
        <>
            <div className='flex flex-col min-h-screen  bg-[var(--Background-Default-109)] '>
                <div> <LogoComp /></div>
                <div className="flex  items-center justify-center bg-slate-50 px-4 py-10">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">
                        <h1 className="mb-2 text-center text-heading-h1 text-[var(--Primary-Default)]">
                            Welcome Back
                        </h1>

                        <p className="mb-6 text-center text-body-medium-2 text-[var(--Palette-Color-012)]">
                            Please enter your details to access your workspace
                        </p>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                            {/* Email */}
                            <div>
                                <label htmlFor="email" className={labelStyle}>
                                    Email
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className={inputStyle}
                                    {...register('email')}
                                />

                                {errors.email && (
                                    <p className={errorStyle}>
                                        {errors.email.message}
                                    </p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label htmlFor="password" className={labelStyle}>
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        className={inputStyle}
                                        {...register('password')}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-700"
                                    >
                                        {showPassword ? (
                                            <EyeOff className="w-5 h-5 text-gray-500" />
                                        ) : (
                                            <Eye className="w-5 h-5 text-gray-500" />
                                        )}
                                    </button>
                                </div>

                                {errors.password && (
                                    <p className={errorStyle}>
                                        {errors.password.message}
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center justify-between text-sm">
                                {/* Remember Me */}
                                <label className="flex cursor-pointer items-center gap-2 text-body-medium text-[var(--Palette-Color-001)]">
                                    <input
                                        type="checkbox"
                                        className="h-4 w-4 accent-blue-700"
                                    />
                                    Remember me
                                </label>

                                {/* Forgot Password */}
                                <Link
                                    to="/ForgetPassword"
                                    className="text-body-medium3 text-[var(--Primary-Default)] hover:underline"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            {/* Success server message */}
                            {successMessage && (
                                <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">
                                    {successMessage}
                                </p>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full cursor-pointer rounded-md bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isLoading ? 'logging...' : 'Login'}
                            </button>

                            <div className="border-t border-t-[1px] border-[var(--Palette-Color-040)] pt-[32px] text-center text-body-medium-2 text-[var(--Palette-Color-012)]">
                                Don't have an account?
                                <Link
                                    to="/sign-up"
                                    className="text-label-meduim text-[var(--Primary-Default)]"
                                >
                                    {' '}
                                    Sign Up
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

        </>
    )
}
