
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from './auth.service';
import { Role, User } from './types';

@Component({
    selector: 'app-auth',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './auth.component.html',
})
export class AuthComponent {
    isLogin = true;
    role: Role = Role.STUDENT;

    // Form Data
    name = '';
    email = '';
    password = '';
    confirmPassword = '';
    studentId = '';

    // UI State
    isLoading = false;
    error = '';
    Role = Role; // For template access

    constructor(private authService: AuthService) { }

    toggleMode() {
        this.isLogin = !this.isLogin;
        this.error = '';
    }

    setRole(r: Role) {
        this.role = r;
        this.error = '';
    }

    async handleSubmit() {
        this.error = '';
        this.isLoading = true;

        // Simulate network delay for effect
        await new Promise(resolve => setTimeout(resolve, 800));

        try {
            if (this.isLogin) {
                const success = this.authService.login(this.email, this.password, this.role);
                if (!success) {
                    this.error = 'Invalid credentials or role mismatch.';
                }
            } else {
                if (this.password !== this.confirmPassword) {
                    this.error = 'Passwords do not match.';
                    this.isLoading = false;
                    return;
                }

                const newUser: User = {
                    id: this.role === Role.STUDENT ? (this.studentId || 'STD-' + Date.now()) : 'ADM-' + Date.now(),
                    name: this.name,
                    role: this.role,
                    email: this.email,
                    avatar: `https://ui-avatars.com/api/?name=${this.name}&background=random`,
                    major: 'General Sciences',
                    bio: 'New Member',
                    xp: 0,
                    level: 1,
                    nextLevelXp: 1000,
                    gpa: 0,
                    standing: 'New',
                    skills: [],
                    phone: '',
                    fatherName: '',
                    motherName: '',
                    nativePlace: '',
                    age: 18,
                    rollNo: this.studentId,
                    clubs: [],
                    location: 'Campus',
                    joinedDate: new Date().toLocaleDateString(),
                    socials: {}
                };

                const success = this.authService.register(newUser, this.password);
                if (!success) {
                    this.error = 'User already exists with this email.';
                }
            }
        } catch (e) {
            this.error = 'An unexpected error occurred.';
        } finally {
            this.isLoading = false;
        }
    }
}
