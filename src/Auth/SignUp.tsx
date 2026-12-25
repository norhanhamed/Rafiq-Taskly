
import { useState } from 'react'
import { useForm, Watch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    signupSchema,
    type SignupFormValues,
} from './SignUpSchema'
import { Link, useNavigate } from 'react-router'
import EyeOff from '../assets/icons/eye-off.svg?react'
import Eye from '../assets/icons/eye.svg?react'
import LogoComp from '../Components/LogoComp'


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
    const { register, watch, handleSubmit, formState: { errors }, } = useForm<SignupFormValues>({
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

    return (
        <div className="flex flex-col h-screen  bg-[var(--Background-Default-109)]  ">
            <div><LogoComp /></div>
            <div className=" flex items-center justify-center  ">
                <form onSubmit={handleSubmit(onSubmit)}
                    className='max-w-[512px] min-h-0] shadow-[0_24px_48px_0_#041B3C0F] rounded-[8px] p-[48px]  bg-[var(--Background-Default)]'
                >
                    <div className='flex flex-col items-center justify-center gap-2 '>
                        <h1 className="text-heading-h1 text-[var(--Primary-Default)]">
                            Create your workspace
                        </h1>

                        <p className="text-body-medium-2 text-[var(--Palette-Color-012)]">
                            Join the editorial approach to task management.
                        </p>
                    </div>

                    <div className='flex flex-col gap-[24px] pb-4  '>
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className='text-caption text-[var(--Palette-Color-012)] '>
                                Name
                            </label>

                            <input
                                id="name"
                                type="text"
                                placeholder="Enter your name"
                                className='inputStyle '
                                {...register('name')}
                            />

                            <p className="mt-1 text-xs text-slate-500">
                                3-50 characters, letters only
                            </p>

                            {errors.name && (
                                <p className='errorStyle'>
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className='text-caption text-[var(--Palette-Color-012)] '>
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="yourname@company.com"
                                className='inputStyle'
                                {...register('email')}
                            />

                            {errors.email && (
                                <p className='errorStyle'>
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Job Title */}
                        <div>
                            <label htmlFor="jobTitle" className='text-caption text-[var(--Palette-Color-012)] '>
                                Job Title (Optional)
                            </label>

                            <input
                                id="jobTitle"
                                type="text"
                                placeholder=" Job Title (Optional)"
                                className='inputStyle'
                                {...register('jobTitle')}
                            />

                            {errors.jobTitle && (
                                <p className='errorStyle'>
                                    {errors.jobTitle.message}
                                </p>
                            )}
                        </div>

                        <div className='flex items-center gap-4  '>
                            {/* Password */}
                            <div>
                                <label htmlFor="password" className='text-caption text-[var(--Palette-Color-012)] '>
                                    Password
                                </label>

                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="Enter your password"
                                        className='inputStyle'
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
                                    <p className='errorStyle'>
                                        {errors.password.message}
                                    </p>
                                )}

                            </div>

                            {/* Confirm Password */}
                            <div>
                                <label htmlFor="confirmPassword" className='text-caption text-[var(--Palette-Color-012)] '>
                                    Confirm Password
                                </label>

                                <div className="relative">
                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        placeholder="Confirm your password"
                                        className='inputStyle'
                                        {...register('confirmPassword')}
                                    />

                                </div>

                                {errors.confirmPassword && (
                                    <p className='errorStyle'>
                                        {errors.confirmPassword.message}
                                    </p>
                                )}
                            </div>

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

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="cursor-pointer rounded-[8px] w-full h-[48px] bg-linear-to-r from-[#003D9B] to-[#0052CC]  text-label-large text-[var(--Background-Default)] "
                        >
                            {isLoading ? 'Creating account...' : 'Create Account'}
                        </button>

                    </div>

                    <div className="pt-[32px] text-body-medium-2 text-[var(--Palette-Color-012)] flex gap-[3.99px] justify-center items-center ">
                        Already have an account?{' '}
                        <Link to="/login" className="text[var(--Primary-Default)] text-label-meduim">
                            Log in
                        </Link>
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



                </form>

            </div >

        </div >
    )
}


