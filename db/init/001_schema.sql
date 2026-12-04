CREATE TABLE status (
    id SERIAL PRIMARY KEY,
    description varchar(100) NOT NULL,
    code UNIQUE varchar(50) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
);

CREATE TABLE audit_actions (
    id SERIAL NOT NULL PRIMARY KEY,
    name UNIQUE varchar(50) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
);

CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    name varchar(255) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NOT NULL,
);


create table tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    is_priority BOOLEAN NOT NULL DEFAULT FALSE,
    position SMALLINT NOT NULL CHECK (position between 1 and 100),
    due_date DATE NOT NULL,
    status_id INT NOT NULL REFERENCES status(id),
    project_id INT NOT NULL REFERENCES projects(id),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NOT NULL,
);

CREATE TABLE users (
    id SERIAL NOT NULL PRIMARY KEY,
    name varchar(255) NOT NULL UNIQUE,
    email varchar(255) UNIQUE NOT NULL UNIQUE,
    password_hash varchar(100) NOT NULL,
    deleted_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
);

CREATE TABLE task_audit_logs (
    id SERIAL NOT NULL PRIMARY KEY,
    task_id INT NOT NULL REFERENCES tasks(id),
    action_id INT NOT NULL REFERENCES audit_actions(id),
    old_values JSONB,
    new_values JSONB,
    change_by INT NOT NULL REFERENCES users(id),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NOT NULL,
);

