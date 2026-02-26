
import { Component, OnInit, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AchievementService } from './achievement.service';
import { Achievement, Badge, User, Role, Event, Announcement } from './types';
import { MOCK_EVENTS, MOCK_ANNOUNCEMENTS } from './constants';
import { NgParticlesService, NgxParticlesModule } from "@tsparticles/angular";
import { loadSlim } from "@tsparticles/slim";
import { Engine } from "@tsparticles/engine";
import { AuthService } from './auth.service';
import { AuthComponent } from './auth.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, NgxParticlesModule, AuthComponent, FormsModule],
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  activeTab = signal('dashboard');
  user = computed(() => this.authService.currentUser());
  achievements = signal<Achievement[]>([]);
  pendingAchievements = computed(() => this.achievements().filter(a => a.status === 'Pending'));
  verifiedAchievements = computed(() => this.achievements().filter(a => a.status === 'Verified'));

  badges = signal<Badge[]>([]);
  events = signal<Event[]>([]);
  announcements = signal<Announcement[]>([]);

  // Profile Editing State
  isEditingProfile = signal(false);
  editForm: any = {}; // Simple object to hold form data

  // Graph Data
  activityMetrics = signal([
    { label: 'Technical', value: 85, color: 'bg-indigo-500' },
    { label: 'Creative', value: 60, color: 'bg-purple-500' },
    { label: 'Athletic', value: 45, color: 'bg-emerald-500' },
    { label: 'Social', value: 90, color: 'bg-rose-500' }
  ]);

  startEditing() {
    const u = this.user();
    if (u) {
      this.editForm = { ...u };
      this.isEditingProfile.set(true);
    }
  }

  saveProfile() {
    if (this.user()) {
      const updatedUser = { ...this.user()!, ...this.editForm };
      this.authService.updateUser(updatedUser);
      this.isEditingProfile.set(false);
    }
  }

  cancelEditing() {
    this.isEditingProfile.set(false);
  }

  updateField(field: string, event: any) {
    this.editForm[field] = event.target.value;
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.editForm['avatar'] = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  aiInsights = signal<any>(null);
  loadingInsights = signal(false);

  stats = computed(() => [
    { label: 'Achievements', value: this.verifiedAchievements().length, color: 'text-indigo-400', icon: '🏆' },
    { label: 'Badges Earned', value: this.badges().length, color: 'text-yellow-400', icon: '⭐' },
    { label: 'Events Joined', value: 12, color: 'text-emerald-400', icon: '📅' },
    { label: 'Global Rank', value: 'TOP 5%', color: 'text-blue-400', icon: '📈' }
  ]);

  // --- Gamification ---
  xp = computed(() => this.verifiedAchievements().length * 150 + this.badges().length * 300 + 450); // Base XP + Dynamic
  level = computed(() => Math.floor(this.xp() / 1000) + 1);
  nextLevelXp = computed(() => (this.level()) * 1000);
  xpProgress = computed(() => ((this.xp() % 1000) / 1000) * 100);

  leaderboard = signal([
    { name: 'Sarah Connor', xp: 5400, avatar: 'https://i.pravatar.cc/150?u=1' },
    { name: 'Alex Chen', xp: 4850, avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&h=150&fit=crop', isUser: true },
    { name: 'Michael Ross', xp: 4720, avatar: 'https://i.pravatar.cc/150?u=3' },
    { name: 'Jessica Wu', xp: 4100, avatar: 'https://i.pravatar.cc/150?u=4' },
    { name: 'David Kim', xp: 3900, avatar: 'https://i.pravatar.cc/150?u=5' }
  ]);

  // --- Export Resume ---
  exportResume() {
    window.print();
  }

  constructor(
    private achievementService: AchievementService,
    private readonly ngParticlesService: NgParticlesService,
    public authService: AuthService
  ) {
    // Automatically switch tabs when user role changes
    effect(() => {
      const u = this.user();
      if (u?.role === 'ADMIN') {
        this.activeTab.set('admin-approvals');
      } else {
        this.activeTab.set('dashboard');
      }
    });
  }

  ngOnInit() {
    this.ngParticlesService.init(async (engine: Engine) => {
      await loadSlim(engine);
    });

    this.achievementService.getAchievements().subscribe(a => this.achievements.set(a));
    this.achievementService.getBadges().subscribe(b => this.badges.set(b));
    this.fetchInsights();
  }

  // --- Particles Configuration ---
  particlesOptions = {
    fullScreen: { enable: false }, // We handle positioning manually
    background: {
      color: { value: "transparent" } // Let Aurora background show through
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab", // Connects nearby particles to mouse
          parallax: { enable: true, force: 60, smooth: 10 }
        },
        resize: { enable: true }
      },
      modes: {
        grab: {
          distance: 140,
          links: { opacity: 0.5 }
        }
      }
    },
    particles: {
      color: {
        value: ["#4f46e5", "#0ea5e9", "#10b981", "#d946ef", "#f59e0b"]
      },
      links: {
        color: "#94a3b8",
        distance: 180,
        enable: true,
        opacity: 0.1,
        width: 1
      },
      move: {
        direction: "none",
        enable: true,
        outModes: { default: "out" },
        random: true,
        speed: 1.2,
        straight: false
      },
      number: {
        density: { enable: true, height: 800, width: 800 },
        value: 120
      },
      opacity: {
        value: { min: 0.2, max: 0.6 },
        animation: {
          enable: true,
          speed: 1,
          sync: false
        }
      },
      shape: { type: "circle" },
      size: {
        value: { min: 1, max: 4 }
      }
    },
    detectRetina: true
  };

  async fetchInsights() {
    if (this.achievements().length === 0) return;
    this.loadingInsights.set(true);
    const data = await this.achievementService.getAiInsights(this.achievements());
    this.aiInsights.set(data);
    this.loadingInsights.set(false);
  }

  setActiveTab(tab: string) {
    // Admin cannot access student dashboard
    if (this.user()?.role === 'ADMIN' && tab === 'dashboard') {
      this.activeTab.set('admin-approvals');
      return;
    }
    this.activeTab.set(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  selectedAchievement = signal<Achievement | null>(null);

  viewAchievement(item: Achievement) {
    this.selectedAchievement.set(item);
    this.activeTab.set('achievement-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backToVault() {
    this.selectedAchievement.set(null);
    this.activeTab.set('achievements');
  }

  getBadgeForAchievement(item: Achievement) {
    const badges = this.badges();
    if (badges.length === 0) return null;
    return badges[item.title.length % badges.length];
  }


  // --- Admin Forms ---
  adminEventForm = {
    title: '',
    date: '',
    category: 'Workshop',
    description: '',
    location: 'Main Auditorium'
  };

  adminAnnouncementForm = {
    title: '',
    message: '',
    date: new Date().toISOString().split('T')[0],
    priority: 'Normal'
  };

  postEvent() {
    const newEvent: Event = {
      id: 'EVT-' + Date.now(),
      title: this.adminEventForm.title,
      date: this.adminEventForm.date,
      time: '10:00 AM', // Default
      location: this.adminEventForm.location,
      type: this.adminEventForm.category, // Map category to type
      description: this.adminEventForm.description,
      organizer: 'Admin Office',
      benefits: ['Certificate', 'Networking'],
      attendeesCount: 0
    };
    this.events.update(e => [newEvent, ...e]);
    this.adminEventForm = { title: '', date: '', category: 'Workshop', description: '', location: '' };
    alert('Event Posted Successfully!');
  }

  postAnnouncement() {
    const newAnnouncement: Announcement = {
      id: 'ANC-' + Date.now(),
      title: this.adminAnnouncementForm.title,
      content: this.adminAnnouncementForm.message,
      date: this.adminAnnouncementForm.date,
      priority: 'High'
    };
    this.announcements.update(a => [newAnnouncement, ...a]);
    this.adminAnnouncementForm = { title: '', message: '', date: '', priority: 'Normal' };
    alert('Announcement Broadcasted!');
  }

  // --- Theme Engine ---
  currentTheme = signal('indigo');

  setTheme(color: string) {
    this.currentTheme.set(color);
    // Update CSS variables dynamically
    const root = document.documentElement;
    switch (color) {
      case 'indigo':
        root.style.setProperty('--primary', '#4f46e5'); // indigo-600
        root.style.setProperty('--primary-glow', 'rgba(79, 70, 229, 0.2)');
        root.style.setProperty('--accent', '#4f46e5');
        break;
      case 'emerald':
        root.style.setProperty('--primary', '#059669'); // emerald-600
        root.style.setProperty('--primary-glow', 'rgba(5, 150, 105, 0.2)');
        root.style.setProperty('--accent', '#059669');
        break;
      case 'rose':
        root.style.setProperty('--primary', '#e11d48'); // rose-600
        root.style.setProperty('--primary-glow', 'rgba(225, 29, 72, 0.2)');
        root.style.setProperty('--accent', '#e11d48');
        break;
      case 'amber':
        root.style.setProperty('--primary', '#d97706'); // amber-600
        root.style.setProperty('--primary-glow', 'rgba(217, 119, 6, 0.2)');
        root.style.setProperty('--accent', '#d97706');
        break;
    }
  }

  // --- Gap Analysis (AI Advisor) ---
  gapAnalysis = computed(() => {
    const categories = this.verifiedAchievements().map(a => a.category);
    const missing = [];
    if (!categories.includes('Leadership')) missing.push('Leadership');
    if (!categories.includes('Tech')) missing.push('Tech'); // Fixed from 'Technical'
    if (!categories.includes('Community')) missing.push('Community');

    return missing.length > 0 ? {
      status: 'Optimization Needed',
      message: `Your profile lacks ${missing.join(' & ')} records.`,
      action: `Join ${missing[0] === 'Leadership' ? 'Student Council' : missing[0] === 'Tech' ? 'a Hackathon' : 'Community Service'} to boost employability.`
    } : {
      status: 'Profile Optimized',
      message: 'Excellent diversity in achievements.',
      action: 'Maintain current momentum.'
    };
  });

  // --- QR Ticket Logic ---
  ticketQrUrl = computed(() => {
    const event = this.selectedEvent();
    const user = this.user();
    if (!event || !user) return '';
    const data = `TICKET|${event.id}|${user.id}|${event.date}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(data)}`;
  });

  // Role toggling handled by Auth Component
  notificationsEnabled = signal(true);
  toggleNotifications() {
    this.notificationsEnabled.set(!this.notificationsEnabled());
  }

  selectedEvent = signal<Event | null>(null);
  enrolledEventIds = signal<Set<string>>(new Set());

  viewEvent(event: Event) {
    this.selectedEvent.set(event);
    this.activeTab.set('event-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backToEvents() {
    this.selectedEvent.set(null);
    this.activeTab.set('calendar');
  }

  enroll(event: Event) {
    this.enrolledEventIds.update(set => {
      const newSet = new Set(set);
      newSet.add(event.id);
      return newSet;
    });
  }

  isEnrolled(event: Event) {
    return this.enrolledEventIds().has(event.id);
  }

  getPriorityClass(priority: string) {
    switch (priority) {
      case 'High': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'Medium': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      default: return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    }
  }

  // --- Add Achievement Logic ---
  // --- Add Achievement Logic ---
  isAddingAchievement = signal(false);
  newAchievementForm: any = {
    title: '',
    category: 'Tech',
    date: new Date().toISOString().split('T')[0],
    description: '',
    studentId: ''
  };

  openAddAchievementModal() {
    const currentUser = this.user();
    this.isAddingAchievement.set(true);
    this.newAchievementForm = {
      title: '',
      category: 'Tech',
      date: new Date().toISOString().split('T')[0],
      description: '',
      studentId: currentUser?.id || 'ANON'
    };
  }

  closeAddAchievementModal() {
    this.isAddingAchievement.set(false);
  }

  updateNewAchievementField(field: string, event: any) {
    this.newAchievementForm[field] = event.target.value;
  }

  saveNewAchievement() {
    if (!this.newAchievementForm.title || !this.newAchievementForm.description) return;
    const currentUser = this.user();

    const achievementData = {
      ...this.newAchievementForm,
      studentId: currentUser?.id || 'UNK'
    };

    this.achievementService.addAchievement(achievementData).subscribe(() => {
      // Re-fetch to sync
      this.refreshAchievements();
      this.closeAddAchievementModal();
    });
  }

  refreshAchievements() {
    this.achievementService.getAchievements().subscribe(a => this.achievements.set(a));
  }

  approveAchievement(id: string) {
    this.achievementService.updateAchievementStatus(id, 'Verified').subscribe(() => {
      this.refreshAchievements();
    });
  }

  rejectAchievement(id: string) {
    this.achievementService.deleteAchievement(id).subscribe(() => {
      this.refreshAchievements();
    });
  }
}
