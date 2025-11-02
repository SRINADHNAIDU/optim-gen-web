import { Injectable } from '@angular/core';
import { HttpClient, HttpRequest, HttpEventType, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FileUploadService {

  constructor(private http: HttpClient) { }

  uploadFile(apiEndpoint: string, file: File): Observable<any> {
    const formData: FormData = new FormData();
    formData.append('file', file, file.name);

    // Simulate upload for demonstration
    // In a real app, this would be:
    // const req = new HttpRequest('POST', apiEndpoint, formData, {
    //   reportProgress: true
    // });
    // return this.http.request(req);

    console.log(`Simulating upload to ${apiEndpoint} for file: ${file.name}`);

    // --- Mocking Upload Progress and Response ---
    return new Observable(observer => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        if (progress <= 100) {
          observer.next({
            type: HttpEventType.UploadProgress,
            loaded: progress * 1000, // Simulate bytes loaded
            total: 100 * 1000       // Simulate total bytes
          });
        } else {
          clearInterval(interval);
          observer.next(new HttpResponse({ status: 200, body: { message: 'File uploaded successfully!', fileName: file.name } }));
          observer.complete();
        }
      }, 200); // Update every 200ms
    });
    // --- End Mocking ---
  }
}