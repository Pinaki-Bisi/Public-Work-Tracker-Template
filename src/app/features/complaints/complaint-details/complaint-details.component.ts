import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ComplaintService } from 'src/app/core/services/complaint.service'

@Component({
  selector: 'app-complaint-details',
  templateUrl: './complaint-details.component.html',
  styleUrls: ['./complaint-details.component.scss']
})
export class ComplaintDetailsComponent implements OnInit {

  complaint: any;

  constructor(
    private route: ActivatedRoute,
    private complaintService: ComplaintService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.complaintService.getComplaintById(id)
      .subscribe(data => {
        this.complaint = data;
      });
  }
}
