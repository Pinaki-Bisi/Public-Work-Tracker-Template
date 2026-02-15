import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ComplaintService } from 'src/app/core/services/complaint.service'

@Component({
  selector: 'app-complaint-create',
  templateUrl: './complaint-create.component.html',
  styleUrls: ['./complaint-create.component.scss']
})
export class ComplaintCreateComponent {

  complaint = {
    title: '',
    description: '',
    issue_type: '',
    latitude: null,
    longitude: null,
    image_url: ''
  };

  constructor(
    private complaintService: ComplaintService,
    private router: Router
  ) { }

  photoFile: File | null = null;

  onFileSelected(event: any) {
    this.photoFile = event.target.files[0];
  }

  submitComplaint() {
    this.complaintService
      .createComplaint(this.complaint, this.photoFile)
      .subscribe({
        next: () => {
          alert('Complaint submitted successfully!');
        },
        error: (err) => {
          console.error(err);
          alert('Error submitting complaint.');
        }
      });
  }
}
