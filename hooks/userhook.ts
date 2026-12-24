"use client"

import { registerUserApi } from "@/services/userServices";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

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
