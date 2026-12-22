
import { useState, useContext } from 'react'
import { AuthContext } from '../Context/AuthContext'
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

export default function Login() {
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')
    const [serverError, setServerError] = useState('')
    const [rememberMe, setRememberMe] = useState(false)

    const navigate = useNavigate()
    const auth = useContext(AuthContext)

    // API Login Function
    async function login(data: LoginFormValues, rememberMe: boolean) {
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
            throw new Error(result.msg || result.message || 'Login failed')
        }

        // Store tokens based on Remember Me
        if (rememberMe) {
            Cookies.set('access_token', result.access_token, result.expires_in)
            Cookies.set('refresh_token', result.refresh_token, 60 * 60 * 24 * 30)
            Cookies.set('remember_me', 'true', 60 * 60 * 24 * 30)
        } else {
            Cookies.set('access_token', result.access_token)
            Cookies.set('refresh_token', result.refresh_token)
            Cookies.set('remember_me', 'false')
        }

        // Set user in Context
        auth?.setUser({
            email: result.user.email,
            name: result.user.user_metadata.name,
            department: result.user.user_metadata.department || '',
        })

        return result
    }

    // React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    })

    // Submit Function
    const onSubmit = async (data: LoginFormValues) => {
        setIsLoading(true)
        setServerError('')
        setSuccessMessage('')

        try {
            await login(data, rememberMe)

            setSuccessMessage('Login successful!')
            navigate('/Projects')
        } catch (error) {
            console.error('Login error:', error)

            setServerError(
                error instanceof Error ? error.message : 'Something went wrong'
            )
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex flex-col h-screen bg-[var(--Background-Default-109)]">
            <div>
                <LogoComp />
            </div>

            <div className="flex items-center justify-center">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="max-w-[512px] min-h-0 shadow-[0_24px_48px_0_#041B3C0F] rounded-[8px] p-[48px] bg-[var(--Background-Default)]"
                >
                    <div className="flex flex-col items-center justify-center gap-2">
                        <h1 className="text-heading-h1 text-[var(--Primary-Default)]">
                            Welcome Back
                        </h1>

                        <p className="text-body-medium-2 text-[var(--Palette-Color-012)]">
                            Please enter your details to access your workspace
                        </p>
                    </div>

                    <div className="flex flex-col gap-[24px] pb-4">
                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="text-caption text-[var(--Palette-Color-012)]"
                            >
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="yourname@company.com"
                                className="inputStyle"
                                {...register('email')}
                            />

                            {errors.email && (
                                <p className="errorStyle">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="text-caption text-[var(--Palette-Color-012)]"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    className="inputStyle"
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
                                <p className="errorStyle">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Remember Me and Forgot Password */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex cursor-pointer items-center gap-2 text-body-medium text-[var(--Palette-Color-001)]">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="h-4 w-4 accent-blue-700"
                                />
                                Remember me
                            </label>

                            <Link
                                to="/ForgetPassword"
                                className="text-body-medium3 text-[var(--Primary-Default)] hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="cursor-pointer rounded-[8px] w-full h-[48px] bg-linear-to-r from-[#003D9B] to-[#0052CC] text-label-large text-[var(--Background-Default)]"
                        >
                            {isLoading ? 'logging...' : 'Login'}
                        </button>
                    </div>

                    <div className="pt-[32px] text-body-medium-2 text-[var(--Palette-Color-012)] flex gap-[3.99px] justify-center items-center">
                        Don't have an account?
                        <Link
                            to="/sign-up"
                            className="text[var(--Primary-Default)] text-label-meduim"
                        >
                            Sign Up
                        </Link>
                    </div>

                    {/* Error Message */}
                    {serverError && (
                        <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                            {serverError}
                        </p>
                    )}

                    {/* Success Message */}
                    {successMessage && (
                        <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">
                            {successMessage}
                        </p>
                    )}
                </form>
            </div>
        </div>
    )
}
