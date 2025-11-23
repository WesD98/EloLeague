import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { CreateLeagueDialogComponent } from '../create-league-dialog/create-league-dialog.component';

@Component({
  selector: 'ea-league-dashboard',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './league-dashboard.component.html',
  styleUrl: './league-dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeagueDashboardComponent {
  readonly dialog = inject(MatDialog);

  openCreateLeagueDialog() {
    this.dialog.open(CreateLeagueDialogComponent);
  }
}
