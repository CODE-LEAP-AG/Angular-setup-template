import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lib-api',
  imports: [],
  template: `<p>Api works!</p>`,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Api {}
