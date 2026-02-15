import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  username: string = '';
  
  role: string = 'Citizen';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');

    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const name = payload.sub.split('@')[0];
      this.username = name.charAt(0).toUpperCase() + name.slice(1);
    }
  }

  signOut() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  goToCreate() {
    this.router.navigate(['/complaints/create']);
  }

  goToList() {
    this.router.navigate(['/complaints']);
  }

  goToDetails() {
    this.router.navigate(['/complaints/details']);
  }
}
