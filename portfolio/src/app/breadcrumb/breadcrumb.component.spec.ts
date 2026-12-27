import { TestBed } from '@angular/core/testing';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { BreadcrumbComponent } from './breadcrumb.component';
import { BreadcrumbModule } from './breadcrumb.module';
import { configureTestBed } from 'src/testing/test-setup';

describe('BreadcrumbComponent', () => {
  beforeEach(() => configureTestBed({ modules: [BreadcrumbModule] }));

  it('should create', () => {
    const fixture = TestBed.createComponent(BreadcrumbComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should translate labels when the language changes', () => {
    const translate = TestBed.inject(TranslateService);
    translate.setTranslation('en', { MENU: { PROJECTS: 'Projects' } });
    translate.setTranslation('fr', { MENU: { PROJECTS: 'Projets' } });
    translate.use('en');

    const fixture = TestBed.createComponent(BreadcrumbComponent);
    fixture.componentInstance.breadcrumbs$ = of([{ label: 'MENU.PROJECTS', url: '/projects' }]);
    fixture.detectChanges();
    const button: HTMLElement = fixture.nativeElement.querySelector('button');
    expect(button.textContent).toContain('Projects');

    translate.use('fr');
    fixture.detectChanges();
    expect(button.textContent).toContain('Projets');
    expect(button.getAttribute('aria-label')).toBe('Projets');
  });
});
