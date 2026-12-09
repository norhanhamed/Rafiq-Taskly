
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    signupSchema,
    type SignupFormValues,
} from './SignUpSchema'
import { Link, useNavigate } from 'react-router'
import EyeOff from '../assets/icons/eye-off.svg?react'
import Eye from '../assets/icons/eye.svg?react'


// API signup Function
async function signup(data: SignupFormValues) {
    const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/auth/v1/signup`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
            },
            body: JSON.stringify({
                email: data.email,
                password: data.password,
                data: {
                    name: data.name,
                    ...(data.jobTitle?.trim()
                        ? { department: data.jobTitle.trim() }
                        : {}),
                },
            }),
        }
    )

    const result = await response.json()
    if (!response.ok) {
        throw new Error(
            result.msg
        )
    }
    return result
}

// Signup Component
export default function Signup() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [serverError, setServerError] = useState('')
    const [successMessage, setSuccessMessage] = useState('')
    const navigate = useNavigate()

    // zodResolver
    const { register, handleSubmit, formState: { errors }, } = useForm<SignupFormValues>({
        resolver: zodResolver(signupSchema),
    })

    // onSubmit
    const onSubmit = async (data: SignupFormValues) => {
        setIsLoading(true)
        setServerError('')
        setSuccessMessage('')

        try {
            const result = await signup(data)
            console.log('Signup successful:', result)

            setSuccessMessage('Account created successfully! Please check your email.')

            setTimeout(() => {
                navigate('/login')
            }, 1000)

        } catch (error) {
            setServerError(error instanceof Error ? error.message : 'Something went wrong')
        } finally {
            setIsLoading(false)
        }
    }

    const inputStyle =
        'w-full rounded-[2px] border border-slate-200 bg-[var(--Palette-Color-002)] py-[14px] px-[16px] text-sm outline-none transition focus:border-blue-600 focus:ring-1 focus:ring-blue-600'

    const labelStyle =
        'mb-2 block text-caption  text-[var(--Palette-Color-012)]'

    const errorStyle = 'mt-1 text-xs text-red-500'

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-lg">

                <h1 className="mb-2 text-center text-heading-h1  text-[var(--Primary-Default)]">
                    Create your workspace
                </h1>

                <p className="mb-6 text-center text-body-medium-2 text-[var(--Palette-Color-012)]">
                    Join the editorial approach to task management.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                    {/* Name */}
                    <div>
                        <label htmlFor="name" className={labelStyle}>
                            Name
                        </label>

                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your name"
                            className={inputStyle}
                            {...register('name')}
                        />

                        <p className="mt-1 text-xs text-slate-500">
                            3-50 characters, letters only
                        </p>

                        {errors.name && (
                            <p className={errorStyle}>
                                {errors.name.message}
                            </p>
                        )}
                    </div>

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

                    {/* Job Title */}
                    <div>
                        <label htmlFor="jobTitle" className={labelStyle}>
                            Job Title (Optional)
                        </label>

                        <input
                            id="jobTitle"
                            type="text"
                            placeholder="Enter your job title"
                            className={inputStyle}
                            {...register('jobTitle')}
                        />

                        {errors.jobTitle && (
                            <p className={errorStyle}>
                                {errors.jobTitle.message}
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
                                )}              </button>
                        </div>

                        {errors.password && (
                            <p className={errorStyle}>
                                {errors.password.message}
                            </p>
                        )}

                        <div className="mt-3 rounded-md bg-indigo-50 p-3 text-xs text-slate-600">
                            <p className="mb-2 font-medium">
                                Password must contain:
                            </p>

                            <ul className="list-inside list-disc space-y-1">
                                <li>At least 8 characters</li>
                                <li>One uppercase, lowercase, and one digit</li>
                                <li>One special character</li>
                            </ul>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="confirmPassword" className={labelStyle}>
                            Confirm Password
                        </label>

                        <div className="relative">
                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder="Confirm your password"
                                className={inputStyle}
                                {...register('confirmPassword')}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowConfirmPassword(!showConfirmPassword)
                                }
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-700"
                            >
                                {showConfirmPassword ?
                                    <EyeOff className="w-5 h-5 text-gray-500" /> :
                                    <Eye className="w-5 h-5 text-gray-500" />}
                            </button>
                        </div>

                        {errors.confirmPassword && (
                            <p className={errorStyle}>
                                {errors.confirmPassword.message}
                            </p>
                        )}
                    </div>

                    {/*  Error server massege */}
                    {serverError && (
                        <p className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                            {serverError}
                        </p>
                    )}

                    {/* Success server massage */}
                    {successMessage && (
                        <p className="rounded-md bg-green-50 p-3 text-sm text-green-700">
                            {successMessage}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="cursor-pointer w-full rounded-md bg-blue-700 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isLoading ? 'Creating account...' : 'Create Account'}
                    </button>

                    <div className="text-center text-body-medium-2 text-[var(--Palette-Color-012)] border-t border-t-[1px] pt-[32px] border-[var(--Palette-Color-040)] ">
                        Already have an account?{' '}
                        <Link to="/login" className="text[var(--Primary-Default)] text-label-meduim">
                            Log in
                        </Link>
                    </div>

                </form>
            </div>
        </div>
    )
}
