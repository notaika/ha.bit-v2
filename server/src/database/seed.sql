-- Command: mysql -u root -p habit_db < src/database/seed.sql

-- Default levels
-- Focus timer options for users
INSERT IGNORE INTO levels (id, level_name, timer_length, coin_reward, xp_reward) VALUES 
(1, 'Mondstadt', 25, 50, 100),
(2, 'Liyue', 40, 100, 200),
(3, 'Inazuma', 60, 200, 400);

-- Shop Items
-- Shop items that users can buy (so far only characters)
INSERT IGNORE INTO items (id, item_name, type, cost, asset_path, item_desc) VALUES
(1, 'Soldier', 'character', 0, '/assets/sprites/soldier.png', 'A brave starter warrior.'),
(2, 'Archer', 'character', 500, '/assets/sprites/archer.png', 'Deadly aim from a distance.'),
(3, 'Wizard', 'character', 1000, '/assets/sprites/wizard.png', 'Master of the arcane arts.');

INSERT IGNORE INTO users (id, username, email, password) VALUES
(1, 'test', 'test@testing.com', 'test123');