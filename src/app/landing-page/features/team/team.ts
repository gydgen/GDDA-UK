import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { executives, type Executive, type ExecutiveGroup } from './team.data';

interface TeamFilter {
  id: ExecutiveGroup | 'all';
  label: string;
}

@Component({
  selector: 'app-team',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './team.html',
  styleUrl: './team.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Team {
  readonly filters: readonly TeamFilter[] = [
    { id: 'all', label: 'Everyone' },
    { id: 'leadership', label: 'Leadership & Committee' },
    { id: 'executive', label: 'Executives' },
    { id: 'member', label: 'Members' },
  ];

  readonly activeFilter = signal<ExecutiveGroup | 'all'>('all');

  readonly members = computed<readonly Executive[]>(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return executives;
    }
    return executives.filter((exec) => exec.group === filter);
  });

  setFilter(id: ExecutiveGroup | 'all'): void {
    this.activeFilter.set(id);
  }
}
