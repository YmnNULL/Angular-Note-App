export interface UserToken {
    email: string;
    id: string;
    iat: number;
    exp: number;
    alg: string;
    typ: string;
}