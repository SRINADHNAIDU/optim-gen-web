import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ChartUploadComponent } from './chart-upload.component';

const routes: Routes = [{ path: '', component: ChartUploadComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ChartUploadRoutingModule { }
