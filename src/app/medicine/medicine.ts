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

  selectedTabs: string[] = [];

  constructor(
    private medicineService: Demo,
    private cdr: ChangeDetectorRef
  ) { }
searchMedicine() {

  if (!this.searchText.trim()) {
    return;
  }

  this.loading = true;

  this.medicines = [];

  this.medicineService
  .searchMedicine(this.searchText.trim())
  .subscribe({

    next: (response: any) => {

      console.log('API Response:', response);

      this.medicines = response;

      this.loading = false;

      this.cdr.detectChanges();

    },

    error: (error) => {

      console.log(error);

      this.loading = false;

      this.cdr.detectChanges();

    }
});

}

  toggleSource(source: string) {

    if (this.selectedTabs.includes(source)) {

      this.selectedTabs =
        this.selectedTabs.filter(
          item => item !== source
        );

    } else {

      this.selectedTabs.push(source);

    }

  }

  copyText(text: string) {

    navigator.clipboard.writeText(text);

  }

}