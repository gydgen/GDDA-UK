import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { executives, findExecutive, type Executive } from './team.data';

@Component({
  selector: 'app-team-detail',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './team-detail.html',
  styleUrl: './team-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap);

  readonly member = computed<Executive | undefined>(() => {
    const slug = this.params()?.get('slug') ?? '';
    return findExecutive(slug);
  });

  readonly related = computed<readonly Executive[]>(() => {
    const current = this.member();
    if (!current) {
      return [];
    }
    return executives.filter((exec) => exec.slug !== current.slug).slice(0, 3);
  });
}
