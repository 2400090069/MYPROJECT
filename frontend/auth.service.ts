
import { Injectable, signal } from '@angular/core';
import { User, Role } from './types';
import { MOCK_ADMIN } from './constants';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    currentUser = signal<User | null>(null);
    private usersKey = 'stdext_users';

    constructor() {
        this.restoreSession();
    }

    restoreSession() {
        const saved = localStorage.getItem('currentUser');
        if (saved) {
            this.currentUser.set(JSON.parse(saved));
        }
    }

    login(email: string, password: string, role: Role): boolean {
        // Admin Backdoor
        if (role === Role.ADMIN && email === 'admin@stdext.edu' && password === 'admin') {
            this.currentUser.set(MOCK_ADMIN);
            this.saveSession(MOCK_ADMIN);
            return true;
        }

        // Check Registered Users
        const users = this.getRegisteredUsers();
        const user = users.find(u => u.email === email && u.role === role && u.password === password);

        if (user) {
            // Remove password from session object
            const safeUser = { ...user };
            delete safeUser.password;

            this.currentUser.set(safeUser);
            this.saveSession(safeUser);
            return true;
        }

        return false;
    }

    register(user: User, password: string): boolean {
        const users = this.getRegisteredUsers();
        if (users.find(u => u.email === user.email)) {
            return false; // Already exists
        }

        const newUser = { ...user, password };
        users.push(newUser);
        localStorage.setItem(this.usersKey, JSON.stringify(users));
        this.currentUser.set(user);
        this.saveSession(user);
        return true;
    }

    updateUser(user: any) {
        this.currentUser.set(user);
        this.saveSession(user);

        // Also update in the simulated DB
        const users = this.getRegisteredUsers();
        const index = users.findIndex(u => u.email === user.email);
        if (index !== -1) {
            users[index] = { ...users[index], ...user }; // Keep password from DB
            localStorage.setItem(this.usersKey, JSON.stringify(users));
        }
    }

    logout() {
        this.currentUser.set(null);
        localStorage.removeItem('currentUser');
    }

    private saveSession(user: User) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }

    private getRegisteredUsers(): User[] {
        const data = localStorage.getItem(this.usersKey);
        return data ? JSON.parse(data) : [];
    }
}
