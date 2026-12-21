'use client'

import { User } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import {auth} from '@/utils/firebase'
import { onAuthStateChanged } from "firebase/auth";
import { toast } from "react-hot-toast";

type UserContextType = {
    user: User | null
    loading: boolean
}

export const userContext = createContext<UserContextType | undefined>(undefined)

export interface Props{
    [propName: string] : any
}

export const MyUserContextProvider = (props: Props) => {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        return onAuthStateChanged(auth, (user) => {
            setUser(user)
            setLoading(false)
        }, (error) => {
            setLoading(false)
            toast.error(error.message)
        })
    }, [])

    const value = {user, loading}

    return (
        <userContext.Provider value={value} {...props} />
    )
}
