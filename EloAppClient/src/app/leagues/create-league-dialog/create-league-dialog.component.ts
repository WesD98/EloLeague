import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'ea-create-league-dialog',
  standalone: true,
  imports: [
    FormsModule,
    MatButtonModule,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    MatFormFieldModule,
    MatInputModule,
  ],
  templateUrl: './create-league-dialog.component.html',
  styleUrl: './create-league-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateLeagueDialogComponent {
  readonly dialogRef = inject(MatDialogRef<CreateLeagueDialogComponent>);
  private _snackbar = inject(MatSnackBar);

  leagueName: string;
  gameName: string;

  constructor(private dataService: DataService) {}

  onSave() {
    if (!this.leagueName || !this.gameName) {
      this.showError('Invalid Form. All fields required.');
      return;
    }

    this.dataService.createLeague(this.leagueName, this.gameName).subscribe({
      next: () => {
        this._snackbar.open(`${this.leagueName} Saved!`, 'OK');
        this.dataService.getLeagues();
        this.dialogRef.close();
      },
      error: () => {
        this.showError();
      },
    });
  }

  showError(msg?: string) {
    this._snackbar.open(msg ?? 'Create League Failed', 'OK');
    this.dialogRef.close();
  }
}
