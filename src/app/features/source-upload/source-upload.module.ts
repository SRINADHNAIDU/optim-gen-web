import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { SourceUploadComponent } from './source-upload.component';
import {  RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {path: '', component: SourceUploadComponent}
]

@NgModule({
  declarations: [
    SourceUploadComponent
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
    SourceUploadComponent // Export if you need to use it outside this module directly
  ]
})
export class SourceUploadModule { }