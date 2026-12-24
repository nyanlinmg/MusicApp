"use client"

import apiClient from "@/lib/apiClient"
import type { UserType } from "@/types/global";

export interface RegisterCredentials {
    name: string,
    email: string,
    username: string,
    password: string,
    image?: string
}

export const registerUserApi = async ({name, email, username, password, image} : RegisterCredentials) : Promise<UserType> => {
    return apiClient('/api/auth/register', {
        method: 'POST',
        body: {name, email, username, password, image}
    })
}
