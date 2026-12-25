"use client"

import { useApp } from "@/Provider/AppProvider";
import { loginUserApi, registerUserApi } from "@/services/userServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export const useLoginUser = () => {
    const router = useRouter();
    const {setAuth} = useApp();

    return useMutation({
        mutationFn: loginUserApi,
        onSuccess: (data) => {
            localStorage.setItem('token', data.token);
            setAuth(data.user);
            
            setTimeout(() => {
                router.push('/');
            },1000);
        }
    });
}

export const useRegisterUser = () => {
    const router = useRouter();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: registerUserApi,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["users"] });
            setTimeout(() => {
                router.push("/login");
            }, 1000);
        },
        onError: (error: Error) => {
            console.log(error.message);
        }
    });
}
