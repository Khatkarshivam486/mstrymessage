'use client'
import {toast} from '@/components/ui/toast'
import { verifySchema } from '@/schemas/verifySchema'
import { apiResponse } from '@/types/apiResponse'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios'
import { useParams, useRouter } from 'next/navigation'
import { Controller, useForm } from 'react-hook-form'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import * as z from 'zod'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { Loader2 } from 'lucide-react'

const verifyAccount = () => {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const router = useRouter()
    const params = useParams<{username: string}>()
    const form =  useForm<z.infer<typeof verifySchema>>({
        resolver: zodResolver(verifySchema),
    })

    const onSubmit = async (data: z.infer<typeof verifySchema>) => {
        setIsSubmitting(true)
        try {
            // data sent to api route
            const response = await axios.post(`/api/verify-code`, {
                username: params.username,
                code: data.code
            })

            //toast added
            toast.add({
                title: "Success",
                description: response.data.message
            })

            //redirecting 
            router.replace('/sign-in')
        } catch (error) {
            console.error("Error in signup of user", error)
            const axiosError = error as AxiosError<apiResponse>

            toast.add({
                title: "Signup failed !!",
                description: axiosError.response?.data.message
            })
        }
        setIsSubmitting(false)
    }

    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="w-full max-m-md p-8 space-y-8 bg-white rounded-lg shadow-md">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-5">
              Verify your account
            </h1>
            <p className="mb-4">
              Enter the verification code sent to your email
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Controller
              name="code"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid="{fieldState.invalid}">
                  <FieldLabel htmlFor={field.name}>Verification Code</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    aria-invalid={fieldState.invalid}
                    placeholder="code"
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Button type="submit" disabled={isSubmitting}>
            {
              isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin"/> Please wait 
                </>
              ) : ('Signup')
            }
          </Button>
          </form>
        </div>
      </div>
    );
}

export default verifyAccount