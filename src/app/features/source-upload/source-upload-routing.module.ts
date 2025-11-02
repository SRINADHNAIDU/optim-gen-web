import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SourceUploadComponent } from './source-upload.component';

const routes: Routes = [{ path: '', component: SourceUploadComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SourceUploadRoutingModule { }
