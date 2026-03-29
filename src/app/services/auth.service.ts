import { Injectable } from '@angular/core';

interface AuthUser {
  name: string;
  address: string;
  phone: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {

  signup(user: AuthUser): boolean {
    const users = this.getUsers();
    const normalizedEmail = this.normalizeEmail(user.email);
    const normalizedPhone = this.normalizePhone(user.phone);

    const userExists = users.some(
      (existingUser: AuthUser) =>
        this.normalizeEmail(existingUser.email) === normalizedEmail ||
        this.normalizePhone(existingUser.phone) === normalizedPhone
    );

    if (userExists) {
      return false;
    }

    users.push({
      ...user,
      email: normalizedEmail,
      phone: normalizedPhone
    });

    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  login(email: string, password: string) {
    const users = this.getUsers();
    const normalizedEmail = this.normalizeEmail(email);

    const user = users.find(
      (u: AuthUser) =>
        this.normalizeEmail(u.email) === normalizedEmail &&
        u.password === password
    );

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }

    return false;
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('currentUser');
  }

  logout() {
    localStorage.removeItem('currentUser');
  }

  private getUsers(): AuthUser[] {
    return JSON.parse(localStorage.getItem('users') || '[]');
  }

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  private normalizePhone(phone: string): string {
    return phone.trim();
  }
}
