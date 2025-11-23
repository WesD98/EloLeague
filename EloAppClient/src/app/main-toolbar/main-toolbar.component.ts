import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatToolbarModule } from '@angular/material/toolbar';
import { combineLatest } from 'rxjs';
import { League } from '../models/league';
import { DataService } from '../services/data.service';

@Component({
  selector: 'ea-main-toolbar',
  standalone: true,
  imports: [MatButtonModule, MatIcon, MatSelectModule, MatToolbarModule],
  templateUrl: './main-toolbar.component.html',
  styleUrl: './main-toolbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainToolbarComponent implements OnInit {
  leagues: League[];
  selectedLeagueId: string;

  constructor(
    private cdRef: ChangeDetectorRef,
    private dataService: DataService
  ) {}

  ngOnInit(): void {
    combineLatest([
      this.dataService.leagues$,
      this.dataService.selectedLeague$,
    ]).subscribe(([leagues, selectedLeague]) => {
      this.leagues = leagues;

      if (!selectedLeague?.leagueId && this.leagues.length > 0) {
        this.setSelectedLeagueId(this.leagues[0].leagueId);
      } else if (selectedLeague?.leagueId) {
        this.setSelectedLeagueId(selectedLeague.leagueId);
      }
    });

    this.dataService.getLeagues();
    this.dataService.getSelectedLeague();
  }

  onSelectedLeagueChange(event: MatSelectChange) {
    const selectedLeague = this.leagues.find(
      (league) => league.leagueId === event.value
    );
    if (selectedLeague) {
      this.dataService.selectedLeague$.next(selectedLeague);
    }

    this.dataService.setSelectedLeague(event.value).subscribe();
  }

  setSelectedLeagueId(leagueId: string) {
    this.selectedLeagueId = leagueId;
    this.cdRef.markForCheck();
  }
}
