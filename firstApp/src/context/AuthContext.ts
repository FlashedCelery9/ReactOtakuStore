import { createContext } from "react";
import type { LoginDto } from "../DTO's/LoginDto.ts";
import type { RegisterDto } from "../DTO's/RegisterDto.ts";
import type { AuthUserDto } from "../DTO's/AuthUserDto.ts";

export interface AuthContextType {
    currentUser: AuthUserDto | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (credentials: LoginDto) => Promise<void>;
    register: (request: RegisterDto) => Promise<void>;
    logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
