import { Component } from '@angular/core';

@Component({
  template: `
    <div class="dashboard-page">
      <p-card header="" styleClass="dashboard-card">
        <div class="dashboard-content">
          <h2 class="dashboard-title">Welcome to Dashboard</h2>
          <br>
          
          <p class="dashboard-text">You are now logged in to the user registration system.</p>
        </div>
      </p-card>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      min-height: 100vh;
    }

    .dashboard-page {
      width: 100%;
      min-height: calc(100vh - 64px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 28px;
      background: linear-gradient(145deg, #f5f7ff 0%, #eef2f7 100%);
      box-sizing: border-box;
    }

    :host ::ng-deep p-card {
      width: min(100%, 500px);
      max-width: none;
    }

    :host ::ng-deep .dashboard-card {
      width: 100%;
      margin: 0 !important;
      border-radius: 16px;
      box-shadow: 0 14px 40px rgba(15, 23, 42, 0.14);
    }

    :host ::ng-deep .dashboard-card .p-card-body {
      padding: 1.75rem;
    }

    .dashboard-content {
      text-align: center;
    }

    .dashboard-title {
      margin: 0 0 12px;
      font-size: 2rem;
      color: #0f172a;
    }

    .dashboard-text {
      margin: 0;
      font-size: 1rem;
      line-height: 1.6;
      color: #475569;
    }
  `]
})
export class DashboardComponent {}
