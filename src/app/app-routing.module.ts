import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';

const routes: Routes = [
  
  { path: '', component: HomeComponent, pathMatch: 'full' },
  {
    path: 'source-upload',
    loadChildren: () =>
      import('./features/source-upload/source-upload.module').then(
        (m) => m.SourceUploadModule
      ),
  },
  {
    path: 'chart-upload',
    loadChildren: () =>
      import('./features/chart-upload/chart-upload.module').then(
        (m) => m.ChartUploadModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
