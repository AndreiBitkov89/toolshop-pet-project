import { BaseApi } from './BaseApi';
import type { LoginResponse, RegisterUserPayload, User } from './types';

export class AuthApi extends BaseApi {
  loginRaw(email: string, password: string) {
    // `data` with an object is sent as JSON with the right Content-Type.
    return this.request.post('users/login', { data: { email, password } });
  }

  /** Returns just the JWT */
  async login(email: string, password: string): Promise<string> {
    const body = await this.json<LoginResponse>(await this.loginRaw(email, password));
    return body.access_token;
  }

  registerRaw(user: Partial<RegisterUserPayload>) {
    return this.request.post('users/register', { data: user });
  }

  async register(user: RegisterUserPayload): Promise<User> {
    return this.json<User>(await this.registerRaw(user));
  }

  meRaw(token?: string) {
    return this.request.get('users/me', { headers: token ? this.bearer(token) : {} });
  }

  async me(token: string): Promise<User> {
    return this.json<User>(await this.meRaw(token));
  }
}
