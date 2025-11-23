# EloLeagues Application

This repo represents an abandoned personal project I started a year or so ago as of late 2025.

The idea was to create a web application where users can create leagues where players can compete
one-on-one in a game or activity and the app would log the matches and calculate an ELO rating based
on the results of those matches. One feature included an integration with the start.gg api so users
could pull match data from regional or local tournaments.

To get the application connected to start.gg you must create an .env and populate the variables
ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET, and SMASH_GG_TOKEN with values you get from start.gg.

# Accredidation
Parts of this app were built off the boilerplate from [Dave Gray's Nodejs Tutorial](https://github.com/gitdagray/nodejs_web_server)
and also from [dcode-youtube's SPA in vanilla js](https://github.com/dcode-youtube/single-page-app-vanilla-js)

# Other Information
The stack for this project is a PostgreSQL database, ExpressJS backend, and an Angular front end. Initally
I began by creating an SPA in vanilla JavaScript because I wanted to learn more about JavaScript and how
frameworks work. But eventually I found this too time consuming, so I switched over to using Angular, which
I use at my current job. However, it was at this point that I found the project too time consuming as I had
to learn PostgreSQL, Nodejs, and Angular Material which were all new tools for me.

I'm publishing this Git repository now for reference later. It's possible I'll return to it in the future,
but for now I am moving on to other things.