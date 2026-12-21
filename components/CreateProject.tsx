'use client'

import useProject from "@/app/hooks/useProject"
import CreateProjectModal from "./CreateProjectModal"
import { FieldError as RHFFieldError, FieldValues, SubmitHandler, useForm } from "react-hook-form"
import Input from "./Input"
import FieldError from "./FieldError"
import { useContext, useState } from "react"
import Button from "./Button"
import { db } from '@/utils/firebase'
import { userContext } from "@/app/hooks/useUser"
import { toast } from "react-hot-toast"
import { useRouter } from "next/navigation"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"

const CreateProject = () => {
    const {isOpen, onClose, onOpen} = useProject()
    const context = useContext(userContext)
    const [isLoading, setisLoading] = useState(false)
    const router = useRouter()
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FieldValues>({
        defaultValues: {
          title: "",
          description: ""
        },
      });
    const onChange = (open : boolean) => {
        if(open){
            onOpen()
        }
        else{
            onClose()
        }
    }
    const onSubmitHandler: SubmitHandler<FieldValues> = async (values) => {
        const user = context?.user
        if(!user){
            onClose()
            router.push('/login')
            return
        }
        setisLoading(true)
        try{
            await addDoc(collection(db, 'projects'), {
                title: values.title.trim(),
                description: values.description.trim(),
                user_id: user.uid,
                applicants: [],
                created_at: serverTimestamp()
            })

            toast.success(`Project added`)
            reset()
            onClose()
            router.refresh()
        }
        catch(error){
            console.error(error)
            toast.error('Something went wrong')
        }
        finally{
            setisLoading(false)
        }
    }
    return (
        <CreateProjectModal isOpen={isOpen} onChange={onChange} title="Create Project Post">
            <form onSubmit={handleSubmit(onSubmitHandler)} className="flex flex-col gap-y-4" noValidate>
                <div>
                    <label htmlFor="project-title" className="text-sm text-neutral-800">Project Title</label>
                    <Input
                        id="project-title"
                        type="text"
                        disabled={isLoading}
                        aria-invalid={!!errors.title}
                        aria-describedby="project-title-error"
                        {...register('title', {
                            required: 'Title is required',
                            maxLength: { value: 100, message: 'Title must be 100 characters or fewer' },
                            validate: (v: string) => v.trim().length > 0 || 'Title is required',
                        })}
                    />
                    <FieldError id="project-title-error" error={errors.title as RHFFieldError | undefined} />
                </div>

                <div>
                    <label htmlFor="project-description" className="text-sm text-neutral-800">Project Description</label>
                    <textarea
                        id="project-description"
                        disabled={isLoading}
                        rows={5}
                        aria-invalid={!!errors.description}
                        aria-describedby="project-description-error"
                        {...register('description', {
                            required: 'Description is required',
                            maxLength: { value: 2000, message: 'Description must be 2000 characters or fewer' },
                            validate: (v: string) => v.trim().length > 0 || 'Description is required',
                        })}
                        className="flex w-full rounded-md bg-blue-100 border border-transparent p-3 text-sm placeholder:text-neutral-400 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 min-h-[100px]"
                        placeholder="Write an overview of your project, purpose, goal and skills."
                    />
                    <FieldError id="project-description-error" error={errors.description as RHFFieldError | undefined} />
                </div>
                <div className="width-auto flex content-center justify-center ">
                    <Button className="bg-blue-700 text-white w-auto" type="submit" disabled={isLoading}>
                        {isLoading ? 'Creating...' : 'Create Project'}
                    </Button>
                </div>
            </form>
        </CreateProjectModal>
    )
}
export default CreateProject
