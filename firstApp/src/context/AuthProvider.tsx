import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import type { LoginDto } from "../DTO's/LoginDto.ts";
import type { RegisterDto } from "../DTO's/RegisterDto.ts";
import type { AuthUserDto } from "../DTO's/AuthUserDto.ts";
import api from "../axios/axiosSettings.ts";
import { AuthContext } from "./AuthContext.ts";

interface Props {
    children: ReactNode;
}

export function AuthProvider({ children }: Props) {
    const [currentUser, setCurrentUser] = useState<AuthUserDto | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isCurrent = true;
        const interceptorId = api.interceptors.response.use(
            (response) => response,
            (error: unknown) => {
                if (axios.isAxiosError(error) && error.response?.status === 401) {
                    setCurrentUser(null);
                }

                return Promise.reject(error);
            },
        );

        api.get<AuthUserDto>("/api/auth/me")
            .then(({ data }) => {
                if (isCurrent) setCurrentUser(data);
            })
            .catch(() => {
                if (isCurrent) setCurrentUser(null);
            })
            .finally(() => {
                if (isCurrent) setIsLoading(false);
            });

        return () => {
            isCurrent = false;
            api.interceptors.response.eject(interceptorId);
        };
    }, []);

    const login = useCallback(async (credentials: LoginDto) => {
        const { data } = await api.post<AuthUserDto>("/api/auth/login", credentials);
        setCurrentUser(data);
    }, []);

    const register = useCallback(async (request: RegisterDto) => {
        const { data } = await api.post<AuthUserDto>("/api/auth/register", request);
        setCurrentUser(data);
    }, []);

    const logout = useCallback(async () => {
        try {
            await api.post("/api/auth/logout");
        } finally {
            setCurrentUser(null);
        }
    }, []);

    const contextValue = useMemo(() => ({
        currentUser,
        isAuthenticated: currentUser !== null,
        isLoading,
        login,
        register,
        logout,
    }), [currentUser, isLoading, login, register, logout]);

    return (
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}
