-- Sample data, inserted only when the clubs table is empty.
-- Player/club pairs are examples for testing and may differ from the current squads.

INSERT INTO clubs (name, city, stadium, founded_year) VALUES
  ('Arsenal',           'London',     'Emirates Stadium',             1886),
  ('Liverpool',         'Liverpool',  'Anfield',                      1892),
  ('Manchester City',   'Manchester', 'Etihad Stadium',               1880),
  ('Chelsea',           'London',     'Stamford Bridge',              1905),
  ('Manchester United', 'Manchester', 'Old Trafford',                 1878),
  ('Tottenham Hotspur', 'London',     'Tottenham Hotspur Stadium',    1882);

INSERT INTO players (name, position, shirt_number, nationality, club_id) VALUES
  ('Bukayo Saka',      'MF', 7,  'England',  (SELECT id FROM clubs WHERE name = 'Arsenal')),
  ('Mohamed Salah',    'FW', 11, 'Egypt',    (SELECT id FROM clubs WHERE name = 'Liverpool')),
  ('Erling Haaland',   'FW', 9,  'Norway',   (SELECT id FROM clubs WHERE name = 'Manchester City')),
  ('Cole Palmer',      'MF', 10, 'England',  (SELECT id FROM clubs WHERE name = 'Chelsea')),
  ('Bruno Fernandes',  'MF', 8,  'Portugal', (SELECT id FROM clubs WHERE name = 'Manchester United'));
