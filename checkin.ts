import { signal } from '@angular/core';

export class Checkin {
  bookingId = signal('');
  firstName = signal('');

  checkIn() {
    if (!this.bookingId() || !this.firstName()) {
      alert('Please enter Booking ID and First Name');
      return;
    }

    console.log('Booking ID:', this.bookingId());
    console.log('First Name:', this.firstName());

    alert('Check-in Successful');
  }
}
