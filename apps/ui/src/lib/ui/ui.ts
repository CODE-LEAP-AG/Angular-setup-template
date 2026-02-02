import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lib-ui',
  imports: [],
  template: `<p>Ui works!</p>`,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Ui {}
