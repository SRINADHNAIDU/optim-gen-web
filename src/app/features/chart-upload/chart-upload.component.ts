import { Component, OnInit } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FileUploadService } from '../../shared/file-upload.service';

@Component({
  selector: 'app-chart-upload',
  templateUrl: './chart-upload.component.html',
  styleUrls: ['./chart-upload.component.scss']
})
export class ChartUploadComponent implements OnInit {
  selectedFile: File | null = null;
  uploadProgress: number = 0;
  uploadMessage: string = '';
  isUploading: boolean = false;

  constructor(
    private fileUploadService: FileUploadService,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void { }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0] || null;
    this.uploadMessage = this.selectedFile ? `File selected: ${this.selectedFile.name}` : 'No file selected';
    this.uploadProgress = 0;
  }

  onUpload(): void {
    if (!this.selectedFile) {
      this.snackBar.open('Please select a file first.', 'Dismiss', { duration: 3000 });
      return;
    }

    this.isUploading = true;
    this.uploadMessage = 'Uploading...';
    this.uploadProgress = 0;

    this.fileUploadService.uploadFile('/api/chart/upload', this.selectedFile).subscribe(event => {
      if (event.type === HttpEventType.UploadProgress) {
        this.uploadProgress = Math.round((100 * event.loaded) / (event.total || 1));
      } else if (event.type === HttpEventType.Response) {
        this.uploadMessage = 'Chart file uploaded and analysis initiated!';
        this.snackBar.open(this.uploadMessage, 'Close', { duration: 5000 });
        this.isUploading = false;
        this.selectedFile = null;
        // In a real app, you'd get an analysis ID and navigate to a results page
      }
    }, error => {
      this.uploadMessage = `Upload failed: ${error.message || 'An unknown error occurred'}`;
      this.snackBar.open(this.uploadMessage, 'Close', { duration: 7000 });
      this.isUploading = false;
      console.error('Upload error:', error);
    });
  }
}