import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSnackBarModule } from '@angular/material/snack-bar'; // For toast notifications

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MatSnackBarModule // Make MatSnackBarModule available to other modules that import SharedModule
  ],
  exports: [
    MatSnackBarModule // Export it if other modules need to use MatSnackBar
  ]
})
export class SharedModule { }