import { ChangeDetectorRef, Component } from '@angular/core';
import { Demo } from '../services/demo';

@Component({
  selector: 'app-medicine',
  standalone: false,
  templateUrl: './medicine.html',
  styleUrls: ['./medicine.css']
})

export class Medicine {

searchText = '';

  medicines: any[] = [];

  loading = false;

  constructor(

    private medicineService: Demo,

    private cdr: ChangeDetectorRef

  ) { }

  searchMedicine() {

    // EMPTY CHECK
    if (!this.searchText.trim()) {

      alert("Enter medicine names");

      return;
    }

    // START LOADING
    this.loading = true;

    // CLEAR OLD DATA
    this.medicines = [];

    // FORCE UI UPDATE
    this.cdr.detectChanges();

    // INPUT
    const medicineInput = this.searchText.trim();

    // API CALL
    this.medicineService
      .searchMedicine(medicineInput)
      .subscribe({

        next: (response: any) => {

          console.log(response);

          // STORE FULL ARRAY
          this.medicines = response;

          // STOP LOADING
          this.loading = false;

          // FORCE FRONTEND REFRESH
          this.cdr.detectChanges();

        },

        error: (error) => {

          console.log(error);

          this.loading = false;

          // FORCE REFRESH
          this.cdr.detectChanges();

        }

      });

  }

}