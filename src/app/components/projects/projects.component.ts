import { Component, HostListener, OnInit } from '@angular/core';

type Language = 'en' | 'es';

type ProjectMedia = {
  label: string;
  caption: string;
  imageUrl: string;
  mode?: 'desktop' | 'mobile';
};

type ProjectEntry = {
  name: string;
  slug: string;
  year: string;
  role: string;
  category: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  primary: ProjectMedia;
  secondaryDesktop: ProjectMedia[];
  gallery: ProjectMedia[];
};

type ProjectsTranslationFile = {
  projects: {
    topbarStatus: string;
    jumpToWork: string;
    heroEyebrow: string;
    heroTitle: string;
    heroLead: string;
    introEyebrow: string;
    introTitle: string;
    introCopy: string;
    caseStudyEyebrow: string;
    metaYear: string;
    metaRole: string;
    metaCategory: string;
    stackTitle: string;
    items: ProjectEntry[];
  };
};

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {
  protected currentLanguage: Language = 'en';
  protected copy: ProjectsTranslationFile['projects'] | null = null;

  protected lightboxOpen = false;
  protected lightboxImages: ProjectMedia[] = [];
  protected lightboxIndex = 0;
  protected lbVisible = true;

  @HostListener('document:keydown', ['$event'])
  protected onKeydown(e: KeyboardEvent): void {
    if (!this.lightboxOpen) return;
    if (e.key === 'Escape') this.closeLightbox();
    else if (e.key === 'ArrowLeft') this.navigateLb(-1);
    else if (e.key === 'ArrowRight') this.navigateLb(1);
  }

  ngOnInit(): void {
    const savedLanguage = localStorage.getItem('portfolio-language');
    if (savedLanguage === 'en' || savedLanguage === 'es') {
      this.currentLanguage = savedLanguage;
    }
    void this.loadLanguage(this.currentLanguage);
  }

  protected setLanguage(language: Language): void {
    if (language === this.currentLanguage) return;
    this.currentLanguage = language;
    localStorage.setItem('portfolio-language', language);
    void this.loadLanguage(language);
  }

  protected get featuredProjects(): ProjectEntry[] {
    return this.copy?.items ?? [];
  }

  protected get activeLbImage(): ProjectMedia | null {
    return this.lightboxImages[this.lightboxIndex] ?? null;
  }

  protected getProjectImages(project: ProjectEntry): ProjectMedia[] {
    return [project.primary, ...project.secondaryDesktop, ...project.gallery];
  }

  protected openLightbox(project: ProjectEntry, index: number): void {
    this.lightboxImages = this.getProjectImages(project);
    this.lightboxIndex = index;
    this.lbVisible = true;
    this.lightboxOpen = true;
    document.body.style.overflow = 'hidden';
  }

  protected closeLightbox(): void {
    this.lightboxOpen = false;
    document.body.style.overflow = '';
  }

  protected navigateLb(delta: number): void {
    this.lbVisible = false;
    setTimeout(() => {
      this.lightboxIndex = (this.lightboxIndex + delta + this.lightboxImages.length) % this.lightboxImages.length;
      this.lbVisible = true;
    }, 140);
  }

  protected goToLbIndex(index: number): void {
    if (index === this.lightboxIndex) return;
    this.lbVisible = false;
    setTimeout(() => {
      this.lightboxIndex = index;
      this.lbVisible = true;
    }, 140);
  }

  private async loadLanguage(language: Language): Promise<void> {
    const response = await fetch(`/assets/i18n/${language}.json`);
    if (!response.ok) throw new Error(`Failed to load translations for ${language}`);
    const translations = (await response.json()) as ProjectsTranslationFile;
    this.copy = translations.projects;
  }
}
