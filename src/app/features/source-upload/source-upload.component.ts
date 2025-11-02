import { Component, OnInit } from '@angular/core';
import { HttpEventType } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar'; // For toast messages
import { FileUploadService } from '../../shared/file-upload.service';

@Component({
  selector: 'app-source-upload',
  templateUrl: './source-upload.component.html',
  styleUrls: ['./source-upload.component.scss']
})
export class SourceUploadComponent implements OnInit {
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

    this.fileUploadService.uploadFile('/api/source/upload', this.selectedFile).subscribe(event => {
      if (event.type === HttpEventType.UploadProgress) {
        this.uploadProgress = Math.round((100 * event.loaded) / (event.total || 1));
      } else if (event.type === HttpEventType.Response) {
        this.uploadMessage = 'Source file uploaded successfully!';
        this.snackBar.open(this.uploadMessage, 'Close', { duration: 5000 });
        this.isUploading = false;
        this.selectedFile = null; // Clear selected file after successful upload
        // Optionally, navigate or update UI with status
      }
    }, error => {
      this.uploadMessage = `Upload failed: ${error.message || 'An unknown error occurred'}`;
      this.snackBar.open(this.uploadMessage, 'Close', { duration: 7000 });
      this.isUploading = false;
      console.error('Upload error:', error);
    });
  }
}