
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  currentYear = new Date().getFullYear();

  isSending = false;
  successMessage = '';
  errorMessage = '';

  async sendMessage(event: Event) {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const data = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      subject: String(formData.get('subject') || ''),
      message: String(formData.get('message') || '')
    };

    this.isSending = true;
    this.successMessage = '';
    this.errorMessage = '';

    try {
      const response = await fetch('http://localhost:3000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong.');
      }

      this.successMessage = 'Your message has been sent successfully!';
      form.reset();

    } catch (error) {
      this.errorMessage = 'Unable to send your message. Please try again.';
      console.error(error);

    } finally {
      this.isSending = false;
    }
  }
}
