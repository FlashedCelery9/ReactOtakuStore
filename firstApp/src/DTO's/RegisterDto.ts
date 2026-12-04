export interface RegisterDto {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    address?: string;
}
