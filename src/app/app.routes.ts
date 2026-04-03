import { Routes } from '@angular/router';

import { LandingComponent } from './pages/landing/landing.component';
import { HomeComponent } from './pages/home/home.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { HistoryComponent } from './pages/history/history.component';
import { BehaviorComponent } from './pages/behavior/behavior.component';
import { HabitatComponent } from './pages/habitat/habitat.component';
import { FeedingComponent } from './pages/feeding/feeding.component';
import { WaterComponent } from './pages/water/water.component';
import { MaintenanceComponent } from './pages/maintenance/maintenance.component';
import { TypesComponent } from './pages/types/types.component';
import { ColorsComponent } from './pages/colors/colors.component';
import { BreedingComponent } from './pages/breeding/breeding.component';
import { DiseasesComponent } from './pages/diseases/diseases.component';
import { TreatmentComponent } from './pages/treatment/treatment.component';
import { FaqComponent } from './pages/faq/faq.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { EquipmentComponent } from './pages/equipment/equipment.component';
import { StoreComponent } from './pages/store/store.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  { path: '', component: LandingComponent, title: 'BettaHub | Landing Page' },
  { path: 'home', component: HomeComponent, title: 'BettaHub | Home', canActivate: [authGuard] },
  { path: 'login', component: LoginComponent, title: 'BettaHub | Login' },
  { path: 'register', component: RegisterComponent, title: 'BettaHub | Register' },
  { path: 'about', component: AboutComponent, title: 'BettaHub | About Us', canActivate: [authGuard] },
  { path: 'contact', component: ContactComponent, title: 'BettaHub | Contact Us', canActivate: [authGuard] },
  { path: 'overview', component: OverviewComponent, title: 'BettaHub | Overview', canActivate: [authGuard] },
  { path: 'history', component: HistoryComponent, title: 'BettaHub | History', canActivate: [authGuard] },
  { path: 'behavior', component: BehaviorComponent, title: 'BettaHub | Behavior', canActivate: [authGuard] },
  { path: 'habitat', component: HabitatComponent, title: 'BettaHub | Habitat Setup', canActivate: [authGuard] },
  { path: 'feeding', component: FeedingComponent, title: 'BettaHub | Feeding', canActivate: [authGuard] },
  { path: 'water', component: WaterComponent, title: 'BettaHub | Water Conditions', canActivate: [authGuard] },
  { path: 'maintenance', component: MaintenanceComponent, title: 'BettaHub | Maintenance', canActivate: [authGuard] },
  { path: 'types', component: TypesComponent, title: 'BettaHub | Types', canActivate: [authGuard] },
  { path: 'colors', component: ColorsComponent, title: 'BettaHub | Colors', canActivate: [authGuard] },
  { path: 'breeding', component: BreedingComponent, title: 'BettaHub | Breeding', canActivate: [authGuard] },
  { path: 'diseases', component: DiseasesComponent, title: 'BettaHub | Diseases', canActivate: [authGuard] },
  { path: 'treatment', component: TreatmentComponent, title: 'BettaHub | Treatment', canActivate: [authGuard] },
  { path: 'faq', component: FaqComponent, title: 'BettaHub | FAQ', canActivate: [authGuard] },
  { path: 'gallery', component: GalleryComponent, title: 'BettaHub | Gallery', canActivate: [authGuard] },
  { path: 'equipment', component: EquipmentComponent, title: 'BettaHub | Equipment', canActivate: [authGuard] },
  { path: 'store', component: StoreComponent, title: 'BettaHub | Store Locator', canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];