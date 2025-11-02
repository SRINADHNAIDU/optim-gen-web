import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ChartUploadComponent } from './chart-upload.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {path: '', component: ChartUploadComponent}
]

@NgModule({
  declarations: [
    ChartUploadComponent
  ],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    RouterModule.forChild(routes)
  ],
  exports: [
    ChartUploadComponent
  ]
})
export class ChartUploadModule { }