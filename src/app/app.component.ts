import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IbzButton2Component } from '@craftzing/angular-ui-library';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, IbzButton2Component],
  template: `
    <div class="container" style="padding: 2rem; display: flex; flex-direction: column; gap: 2rem;">
      <h2>Variantes</h2>
      <div style="display: flex; gap: 1rem;">
        <ibz-button-2 label="Primary" variant="primary"></ibz-button-2>
        <ibz-button-2 label="Secondary" variant="secondary"></ibz-button-2>
        <ibz-button-2 label="Discrete" variant="discrete"></ibz-button-2>
        <ibz-button-2 label="Link" variant="link"></ibz-button-2>
      </div>

      <h2>Avec icônes</h2>
      <div style="display: flex; gap: 1rem;">
        <ibz-button-2 label="Avant" variant="primary" iconBefore="replay-2"></ibz-button-2>
        <ibz-button-2 label="Après" variant="primary" iconAfter="replay-2"></ibz-button-2>
        <ibz-button-2 variant="primary" iconBefore="replay-2"></ibz-button-2>
      </div>

      <h2>Loading</h2>
      <div style="display: flex; gap: 1rem;">
        <ibz-button-2 label="Loading" variant="primary" [modLoading]="true"></ibz-button-2>
      </div>

      <h2>Disabled</h2>
      <div style="display: flex; gap: 1rem;">
        <ibz-button-2 label="Send Email" variant="primary" iconAfter="envelop" [modDisabled]="true"></ibz-button-2>
        <ibz-button-2 label="Send Email" variant="secondary" iconAfter="envelop" [modDisabled]="true"></ibz-button-2>
        <ibz-button-2 label="Send Email" variant="discrete" iconAfter="envelop" [modDisabled]="true"></ibz-button-2>
        <ibz-button-2 label="Send Email" variant="link" iconAfter="envelop" [modDisabled]="true"></ibz-button-2>
      </div>
    </div>
  `,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  // ...
}