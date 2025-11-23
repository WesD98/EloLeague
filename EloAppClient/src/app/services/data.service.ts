import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ReplaySubject } from 'rxjs';
import { League } from '../models/league';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  readonly serverURL = 'http://localhost:3500';

  leagues$: ReplaySubject<League[]>;
  selectedLeague$: ReplaySubject<League>;

  constructor(private httpClient: HttpClient) {
    this.leagues$ = new ReplaySubject();
    this.selectedLeague$ = new ReplaySubject();
  }

  getLeagues() {
    this.httpClient
      .get<League[]>(`${this.serverURL}/league`)
      .subscribe((leagues) => {
        this.leagues$.next(leagues);
      });
  }

  createLeague(leagueName: string, gameName: string) {
    return this.httpClient.post(
      `${this.serverURL}/league`,
      {
        name: leagueName,
        gameName: gameName,
      },
      { responseType: 'text' }
    );
  }

  /**
   * Queries server to update the selectedLeague$ subject
   * @param username
   */
  getSelectedLeague(username = 'wdale') {
    this.httpClient
      .get<League>(`${this.serverURL}/league/selected-league/${username}`)
      .subscribe((league) => {
        this.selectedLeague$.next(league);
      });
  }

  setSelectedLeague(leagueId: string) {
    return this.httpClient.post(
      `${this.serverURL}/league/selected-league`,
      {
        leagueId: leagueId,
        username: 'wdale',
      },
      { responseType: 'text' }
    );
  }
}
