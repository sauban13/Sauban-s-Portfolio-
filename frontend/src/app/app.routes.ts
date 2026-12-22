import { Routes } from '@angular/router';
import { WorldPageComponent } from './pages/world-page.component';
import { ListPageComponent } from './pages/list-page.component';
import { ProjectDetailPageComponent } from './pages/project-detail-page.component';
import { ContactPageComponent } from './pages/contact-page.component';
import { SpecsPageComponent } from './pages/specs-page.component';

export const routes: Routes = [
  { path: '', component: WorldPageComponent, data: { initialWorld: 'works' } },
  { path: 'skills', component: WorldPageComponent, data: { initialWorld: 'skills' } },
  { path: 'hobbies', component: WorldPageComponent, data: { initialWorld: 'hobbies' } },
  { path: 'list', component: ListPageComponent },
  { path: 'projects/:slug', component: ProjectDetailPageComponent },
  { path: 'contact', component: ContactPageComponent },
  { path: 'specs', component: SpecsPageComponent },
  { path: '**', redirectTo: '' }
];
