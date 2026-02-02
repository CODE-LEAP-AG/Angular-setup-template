import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';

@Component({
  selector: 'app-simple-page',
  imports: [TranslocoDirective],
  template: `<p *transloco="let t">{{ t('simple-page.title') }}</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class SimplePage {}

export default SimplePage;