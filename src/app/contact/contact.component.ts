import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="contact-section">
      <div class="container">
        <div class="contact-header">
          <h1>Get in Touch</h1>
          <p>We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        </div>
        
        <div class="contact-content">
          <div class="contact-form-container">
            <form (ngSubmit)="onSubmit()" #contactForm="ngForm" class="contact-form">
              <div class="form-group">
                <label for="name">Full Name *</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  [(ngModel)]="formData.name" 
                  required 
                  #name="ngModel"
                  class="form-control">
                <div *ngIf="name.invalid && name.touched" class="error-message">
                  Name is required
                </div>
              </div>

              <div class="form-group">
                <label for="email">Email Address *</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  [(ngModel)]="formData.email" 
                  required 
                  email
                  #email="ngModel"
                  class="form-control">
                <div *ngIf="email.invalid && email.touched" class="error-message">
                  <span *ngIf="email.errors?.['required']">Email is required</span>
                  <span *ngIf="email.errors?.['email']">Please enter a valid email</span>
                </div>
              </div>

              <div class="form-group">
                <label for="subject">Subject *</label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject"
                  [(ngModel)]="formData.subject" 
                  required 
                  #subject="ngModel"
                  class="form-control">
                <div *ngIf="subject.invalid && subject.touched" class="error-message">
                  Subject is required
                </div>
              </div>

              <div class="form-group">
                <label for="message">Message *</label>
                <textarea 
                  id="message" 
                  name="message"
                  [(ngModel)]="formData.message" 
                  required 
                  #message="ngModel"
                  rows="6"
                  class="form-control"></textarea>
                <div *ngIf="message.invalid && message.touched" class="error-message">
                  Message is required
                </div>
              </div>

              <div class="form-actions">
                <button 
                  type="submit" 
                  [disabled]="!contactForm.form.valid || isSubmitting"
                  class="btn btn-primary">
                  {{ isSubmitting ? 'Sending...' : 'Send Message' }}
                </button>
              </div>

              <div *ngIf="isSubmitted" class="success-message">
                Thank you for your message! We'll get back to you soon.
              </div>
            </form>
          </div>

          <div class="contact-info">
            <div class="info-card">
              <h3>Contact Information</h3>
              <div class="info-item">
                <strong>Email:</strong>
                <p>hello@claudeangularapp.com</p>
              </div>
              <div class="info-item">
                <strong>Phone:</strong>
                <p>+1 (555) 123-4567</p>
              </div>
              <div class="info-item">
                <strong>Address:</strong>
                <p>123 Main Street<br>
                   Suite 100<br>
                   San Francisco, CA 94105</p>
              </div>
            </div>

            <div class="info-card">
              <h3>Business Hours</h3>
              <div class="info-item">
                <strong>Monday - Friday:</strong>
                <p>9:00 AM - 6:00 PM</p>
              </div>
              <div class="info-item">
                <strong>Saturday:</strong>
                <p>10:00 AM - 4:00 PM</p>
              </div>
              <div class="info-item">
                <strong>Sunday:</strong>
                <p>Closed</p>
              </div>
            </div>
          </div>
        </div>

        <div class="back-link">
          <a routerLink="/" class="btn btn-secondary">← Back to Home</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-section {
      padding: 2rem 0;
      min-height: 80vh;
      background-color: #f8f9fa;
    }

    .contact-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .contact-header h1 {
      font-size: 2.5rem;
      color: #333;
      margin-bottom: 1rem;
    }

    .contact-header p {
      font-size: 1.1rem;
      color: #666;
      max-width: 600px;
      margin: 0 auto;
    }

    .contact-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 3rem;
      margin-bottom: 2rem;
    }

    .contact-form {
      background: white;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 600;
      color: #333;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 2px solid #e1e5e9;
      border-radius: 5px;
      font-size: 1rem;
      transition: border-color 0.3s ease;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
    }

    .error-message {
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }

    .success-message {
      background-color: #d4edda;
      color: #155724;
      padding: 1rem;
      border-radius: 5px;
      margin-top: 1rem;
      border: 1px solid #c3e6cb;
    }

    .form-actions {
      margin-top: 2rem;
    }

    .btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .info-card {
      background: white;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .info-card h3 {
      margin-bottom: 1rem;
      color: #333;
      font-size: 1.25rem;
    }

    .info-item {
      margin-bottom: 1rem;
    }

    .info-item:last-child {
      margin-bottom: 0;
    }

    .info-item strong {
      color: #333;
      display: block;
      margin-bottom: 0.25rem;
    }

    .info-item p {
      color: #666;
      margin: 0;
    }

    .back-link {
      text-align: center;
      margin-top: 2rem;
    }

    @media (max-width: 768px) {
      .contact-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .contact-header h1 {
        font-size: 2rem;
      }

      .contact-form {
        padding: 1.5rem;
      }
    }
  `]
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  isSubmitting = false;
  isSubmitted = false;

  onSubmit() {
    this.isSubmitting = true;
    
    // Simulate form submission
    setTimeout(() => {
      this.isSubmitting = false;
      this.isSubmitted = true;
      
      // Reset form after showing success message
      setTimeout(() => {
        this.formData = {
          name: '',
          email: '',
          subject: '',
          message: ''
        };
        this.isSubmitted = false;
      }, 3000);
    }, 1000);
  }
}