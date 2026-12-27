
CREATE TABLE IF NOT EXISTS clubs (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL UNIQUE,
  city          VARCHAR(100) NOT NULL,
  stadium       VARCHAR(100) NOT NULL,
  founded_year  INTEGER      NOT NULL CHECK (founded_year BETWEEN 1800 AND 2100)
);

CREATE TABLE IF NOT EXISTS players (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  position      VARCHAR(2)   NOT NULL CHECK (position IN ('GK', 'DF', 'MF', 'FW')),
  shirt_number  INTEGER      NOT NULL CHECK (shirt_number BETWEEN 1 AND 99),
  nationality   VARCHAR(60)  NOT NULL,
  club_id       INTEGER      NOT NULL REFERENCES clubs (id) ON DELETE RESTRICT
);
