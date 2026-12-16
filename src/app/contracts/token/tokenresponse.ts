import { Token } from './token';

export class TokenResponse { //holds the token that is returned from the api and stored in localStorage
    token?: Token;
    succeeded?: boolean;
    message?: string;
}