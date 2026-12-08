INSERT INTO audit_actions (name) VALUES ('created');
INSERT INTO audit_actions (name) VALUES ('updated');
INSERT INTO audit_actions (name) VALUES ('status_changed');
INSERT INTO audit_actions (name) VALUES ('assigned');
INSERT INTO audit_actions (name) VALUES ('unassigned');
INSERT INTO audit_actions (name) VALUES ('deleted');

INSERT INTO status (description, code) VALUES ('To Do', 'to_do');
INSERT INTO status (description, code) VALUES ('In Progress', 'in_progress');
INSERT INTO status (description, code) VALUES ('Done', 'done');
INSERT INTO status (description, code) VALUES ('Cancelled', 'cancelled');