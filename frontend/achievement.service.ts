
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Achievement, Badge, User } from './types';
import { MOCK_USER, MOCK_ACHIEVEMENTS, BADGES } from './constants';
import { GoogleGenAI, Type } from "@google/genai";

@Injectable({
  providedIn: 'root'
})
export class AchievementService {
  private achievementsKey = 'meritflow_achievements';

  constructor(private http: HttpClient) { }

  getUser(): Observable<User> {
    return of(MOCK_USER);
  }

  private _getAchievementsFromStore(): Achievement[] {
    const data = localStorage.getItem(this.achievementsKey);
    if (!data) {
      // Initialize with empty if empty
      localStorage.setItem(this.achievementsKey, JSON.stringify([]));
      return [];
    }
    return JSON.parse(data);
  }

  getAchievements(): Observable<Achievement[]> {
    const localData = this._getAchievementsFromStore();
    return of(localData);
  }

  getBadges(): Observable<Badge[]> {
    return of(BADGES);
  }

  async getAiInsights(achievements: Achievement[]) {
    return {
      summary: 'Institutional records analyzed. Exceptional growth in extracurricular domains.',
      careerPath: 'Executive Leadership / Strategy',
      skills: ['Initiative', 'Communication', 'Strategic Thinking']
    };
  }

  addAchievement(achievement: Achievement): Observable<any> {
    const achievements = this._getAchievementsFromStore();
    achievements.push({ ...achievement, status: 'Pending' });
    localStorage.setItem(this.achievementsKey, JSON.stringify(achievements));
    return of({ success: true });
  }

  updateAchievementStatus(id: string, status: 'Verified' | 'Pending'): Observable<any> {
    const achievements = this._getAchievementsFromStore();
    const index = achievements.findIndex(a => a.id === id);
    if (index !== -1) {
      achievements[index].status = status;
      localStorage.setItem(this.achievementsKey, JSON.stringify(achievements));
      return of({ success: true });
    }
    return of({ success: false });
  }

  deleteAchievement(id: string): Observable<any> {
    let achievements = this._getAchievementsFromStore();
    achievements = achievements.filter(a => a.id !== id);
    localStorage.setItem(this.achievementsKey, JSON.stringify(achievements));
    return of({ success: true });
  }
}
