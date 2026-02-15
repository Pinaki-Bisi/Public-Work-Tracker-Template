import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ComplaintService {

  private apiUrl = 'http://localhost:8081/api/complaints';

  constructor(private http: HttpClient) {}

  // CREATE
  createComplaint(complaint: any, photo: File | null) {

    const formData = new FormData();
  
    // Convert complaint object to JSON Blob
    formData.append(
      'data',
      new Blob([JSON.stringify(complaint)], { type: 'application/json' })
    );
  
    if (photo) {
      formData.append('photo', photo);
    }
  
    return this.http.post(this.apiUrl, formData);
  }

  // GET ALL
  getAllComplaints(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // GET BY ID
  getComplaintById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }
}
