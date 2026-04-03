import { Injectable, signal } from '@angular/core';

const AUTH_STORAGE_KEY = 'bettahub_authenticated';
const ACCOUNTS_STORAGE_KEY = 'bettahub_accounts';

export interface StoredAccount {
  name: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly authenticated = signal<boolean>(this.readInitialAuthState());

  isAuthenticated() {
    return this.authenticated();
  }

  login() {
    localStorage.setItem(AUTH_STORAGE_KEY, 'true');
    this.authenticated.set(true);
  }

  validateCredentials(identifier: string, password: string): boolean {
    const normalizedIdentifier = identifier.trim().toLowerCase();
    const normalizedPassword = password.trim();

    const account = this.getAccounts().find((item) => {
      const nameMatch = item.name.trim().toLowerCase() === normalizedIdentifier;
      const emailMatch = item.email.trim().toLowerCase() === normalizedIdentifier;
      return (nameMatch || emailMatch) && item.password === normalizedPassword;
    });

    return !!account;
  }

  registerAccount(account: StoredAccount): { ok: boolean; message: string } {
    const accounts = this.getAccounts();
    const emailExists = accounts.some(
      (item) => item.email.trim().toLowerCase() === account.email.trim().toLowerCase()
    );

    if (emailExists) {
      return { ok: false, message: 'This email is already registered.' };
    }

    accounts.push({
      name: account.name.trim(),
      email: account.email.trim().toLowerCase(),
      password: account.password
    });
    this.saveAccounts(accounts);
    return { ok: true, message: 'Account created. You can now login.' };
  }

  logout() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this.authenticated.set(false);
  }

  private readInitialAuthState(): boolean {
    try {
      return localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  }

  private getAccounts(): StoredAccount[] {
    try {
      const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
      if (!raw) {
        return [];
      }
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      return parsed.filter(
        (item) =>
          typeof item?.name === 'string' &&
          typeof item?.email === 'string' &&
          typeof item?.password === 'string'
      );
    } catch {
      return [];
    }
  }

  private saveAccounts(accounts: StoredAccount[]) {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  }
}
