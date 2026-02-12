import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'app-home',
  imports: [TranslocoDirective],
  template: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Home {}

export default Home;
