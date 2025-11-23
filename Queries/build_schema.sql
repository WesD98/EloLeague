--CREATES

-- this will be added with user management
-- admin_player_id UUID REFERENCES player(player_id),
CREATE TABLE league(
	league_id UUID PRIMARY KEY,
	name VARCHAR(16),
	game_name VARCHAR(40)
);

CREATE TABLE user_account(
	user_id UUID Primary KEY,
	username VARCHAR(16) UNIQUE,
	loaded_league_id UUID REFERENCES league(league_id) ON DELETE SET NULL
	-- FOREIGN KEY (loaded_league_id) REFERENCES league(league_id) ON DELETE SET NULL
);

CREATE TABLE player(
	player_id UUID PRIMARY KEY,
	league_id UUID REFERENCES league(league_id),
	name VARCHAR(16),
	mmr INT
);

CREATE TABLE event(
	event_id UUID PRIMARY KEY,
	league_id UUID REFERENCES league(league_id),
	name VARCHAR(16),
	closed BIT,
	start_timestamp TIMESTAMP,
	end_timestamp TIMESTAMP
);

CREATE TABLE participant(
	player_id UUID REFERENCES player(player_id),
	event_id UUID REFERENCES event(event_id)
);

-- This column probably isn't necessary
-- winner_placement_threshold INT,
CREATE TABLE set(
	set_id UUID PRIMARY KEY,
	event_id UUID REFERENCES event(event_id),
	completed_at TIMESTAMP WITH TIME ZONE
);
		
CREATE TABLE set_slot(
	set_id UUID REFERENCES set(set_id),
	player_id UUID REFERENCES player(player_id),
	score INT,
	PRIMARY KEY(set_id, player_id)
);


-- INSERT TEST DATA
DO $$
DECLARE example_league_id UUID;
BEGIN
	INSERT INTO league(league_id, name, game_name)
	VALUES (gen_random_uuid(), 'Test League', 'Super Smash Brothers: Ultimate')
	RETURNING league_id INTO example_league_id;
	INSERT INTO league(league_id, name, game_name)
	VALUES (gen_random_uuid(), 'WordChamps', 'Scrabble');
	
	INSERT INTO user_account(user_id, username)
	VALUES (gen_random_uuid(), 'wdale');
	
	INSERT INTO event(
		event_id, 
		league_id, 
		name, 
		closed, 
		start_timestamp, 
		end_timestamp
	) 
	VALUES(
		gen_random_uuid(), 
		example_league_id, 
		'Example Event', 
		B'0', 
		current_timestamp, 
		NULL
	);
END $$;

/*
DROP TABLE set_slot;
DROP TABLE set;
DROP TABLE participant;
DROP TABLE event;
DROP TABLE player;
DROP TABLE user_account;
DROP TABLE league;
*/