import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-[name]',
  template: `
    <div class="card bg-base-100 shadow-xl">
      <div class="card-body">
        <h2 class="card-title">{{ title() }}</h2>
        <p i18n="@@[name].content">Inhalt folgt</p>
        <div class="card-actions justify-end">
          <button class="btn btn-primary" (click)="onClick()" i18n="@@[name].action">Aktion</button>
        </div>
      </div>
    </div>
  `
})
export class [Name]Component {
  title = signal($localize`:@@[name].title:[Name]`);

  onClick() {
    console.log('Action triggered');
  }
}
