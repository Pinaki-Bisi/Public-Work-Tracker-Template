import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ComplaintCreateComponent } from './complaint-create/complaint-create.component';
import { ComplaintListComponent } from './complaint-list/complaint-list.component';
import { ComplaintDetailsComponent } from './complaint-details/complaint-details.component';

@NgModule({
  declarations: [
    ComplaintCreateComponent,
    ComplaintListComponent,
    ComplaintDetailsComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    ComplaintCreateComponent,
    ComplaintListComponent,
    ComplaintDetailsComponent
  ]
})
export class ComplaintsModule {}
