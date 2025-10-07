-- Work CRM + To-Do schema for MySQL 8+
-- Safe defaults: InnoDB, utf8mb4, UTC

SET NAMES utf8mb4;
SET time_zone = '+00:00';
SET sql_mode = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- Change the database name here if needed
CREATE DATABASE IF NOT EXISTS work_crm
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;
USE work_crm;

-- =============================
-- Tables
-- =============================

CREATE TABLE IF NOT EXISTS hospitals (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  code VARCHAR(32) NOT NULL,
  name VARCHAR(255) NOT NULL,
  logo_url VARCHAR(512),
  hospital_level VARCHAR(64),
  address VARCHAR(512),
  bhyt_username VARCHAR(128),
  bhyt_password_enc VARBINARY(512),              -- encrypted at application layer (AES-GCM/KMS)
  contact_officer_full_name VARCHAR(255),
  contact_officer_position_title VARCHAR(255),
  contact_officer_phone VARCHAR(32),
  contact_officer_email VARCHAR(255),
  contact_officer_national_id_enc VARBINARY(512), -- encrypted national ID (CCCD)
  metadata_json JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_hospitals_code (code),
  KEY idx_hospitals_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  hospital_id BIGINT UNSIGNED NULL,
  email VARCHAR(255) NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(512),
  title VARCHAR(255),
  role ENUM('sp_admin','admin','staff') NOT NULL,
  status ENUM('active','inactive') NOT NULL DEFAULT 'active',
  password_hash VARCHAR(255) NOT NULL,
  mfa_enabled TINYINT(1) NOT NULL DEFAULT 0,
  last_login_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_users_hospital_email (hospital_id, email),
  KEY idx_users_hospital_role (hospital_id, role),
  CONSTRAINT fk_users_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS devices (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  hospital_id BIGINT UNSIGNED NOT NULL,
  serial VARCHAR(128) NOT NULL,
  manufacturer VARCHAR(128),
  device_type ENUM('KIOSK_27','KIOSK_32') NOT NULL,
  location VARCHAR(255),
  status ENUM('active','inactive','maintenance') NOT NULL DEFAULT 'active',
  screen_size_inches TINYINT UNSIGNED,
  screen_resolution VARCHAR(32),
  screen_orientation ENUM('portrait','landscape'),
  id_reader_present TINYINT(1) NOT NULL DEFAULT 0,
  id_reader_model VARCHAR(128),
  id_reader_interface VARCHAR(32),
  printer_present TINYINT(1) NOT NULL DEFAULT 0,
  printer_model VARCHAR(128),
  printer_type VARCHAR(32),
  printer_paper_width_mm SMALLINT UNSIGNED,
  qr_scanner_present TINYINT(1) NOT NULL DEFAULT 0,
  qr_scanner_model VARCHAR(128),
  qr_scanner_interface VARCHAR(32),
  os VARCHAR(128),
  app_version VARCHAR(64),
  firmware_version VARCHAR(64),
  last_online_at DATETIME NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_devices_serial (serial),
  KEY idx_devices_hospital_status (hospital_id, status),
  KEY idx_devices_hospital_manu_type (hospital_id, manufacturer, device_type),
  CONSTRAINT fk_devices_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS status_streams (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  hospital_id BIGINT UNSIGNED NULL,              -- NULL = global; can be overridden per hospital
  name VARCHAR(64) NOT NULL,                     -- 'dev' | 'hospital'
  display_label VARCHAR(128) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_streams_name_hospital (name, hospital_id),
  CONSTRAINT fk_streams_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS stream_states (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  stream_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(64) NOT NULL,
  display_label VARCHAR(128) NOT NULL,
  order_index SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uk_states_stream_name (stream_id, name),
  CONSTRAINT fk_states_stream FOREIGN KEY (stream_id) REFERENCES status_streams(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS tasks (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  hospital_id BIGINT UNSIGNED NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  type ENUM('todo','dev_request','crm_activity') NOT NULL,
  stream_id BIGINT UNSIGNED NOT NULL,            -- dev | hospital
  state_id BIGINT UNSIGNED NOT NULL,             -- references stream_states
  priority ENUM('low','medium','high') NOT NULL DEFAULT 'medium',
  due_date DATETIME NULL,
  created_by_user_id BIGINT UNSIGNED NOT NULL,
  assigned_to_user_id BIGINT UNSIGNED NULL,
  device_id BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_tasks_hospital_stream_state (hospital_id, stream_id, state_id, priority, due_date),
  KEY idx_tasks_assigned_due (assigned_to_user_id, due_date),
  KEY idx_tasks_device (device_id),
  CONSTRAINT fk_tasks_hospital FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE,
  CONSTRAINT fk_tasks_stream FOREIGN KEY (stream_id) REFERENCES status_streams(id) ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_state FOREIGN KEY (state_id) REFERENCES stream_states(id) ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_created_by FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT fk_tasks_assigned_to FOREIGN KEY (assigned_to_user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_tasks_device FOREIGN KEY (device_id) REFERENCES devices(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS task_attachments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  task_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(255) NOT NULL,
  url VARCHAR(1024) NOT NULL,
  mime_type VARCHAR(128),
  size_bytes BIGINT UNSIGNED,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_task_attachments_task (task_id),
  CONSTRAINT fk_task_attachments_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS task_activities (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  task_id BIGINT UNSIGNED NOT NULL,
  actor_user_id BIGINT UNSIGNED NULL,
  action ENUM('created','updated','status_changed','commented','assigned','closed') NOT NULL,
  from_state_id BIGINT UNSIGNED NULL,
  to_state_id BIGINT UNSIGNED NULL,
  comment TEXT,
  payload_json JSON,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_task_activities_task (task_id, created_at),
  CONSTRAINT fk_task_activities_task FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
  CONSTRAINT fk_task_activities_actor FOREIGN KEY (actor_user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_task_activities_from_state FOREIGN KEY (from_state_id) REFERENCES stream_states(id) ON DELETE SET NULL,
  CONSTRAINT fk_task_activities_to_state FOREIGN KEY (to_state_id) REFERENCES stream_states(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================
-- Seed default status streams and states (idempotent)
-- =============================

-- Insert global streams if not exist
INSERT INTO status_streams (hospital_id, name, display_label)
SELECT NULL, 'dev', 'Làm việc với DEV'
FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM status_streams WHERE hospital_id IS NULL AND name = 'dev'
);

INSERT INTO status_streams (hospital_id, name, display_label)
SELECT NULL, 'hospital', 'Làm việc với viện'
FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM status_streams WHERE hospital_id IS NULL AND name = 'hospital'
);

-- Capture stream IDs
SET @dev_stream_id := (SELECT id FROM status_streams WHERE hospital_id IS NULL AND name = 'dev' LIMIT 1);
SET @hospital_stream_id := (SELECT id FROM status_streams WHERE hospital_id IS NULL AND name = 'hospital' LIMIT 1);

-- Dev states
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @dev_stream_id, 'pending', 'Chờ xử lý', 1 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @dev_stream_id AND name = 'pending'
);
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @dev_stream_id, 'in_progress', 'Đang thực hiện', 2 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @dev_stream_id AND name = 'in_progress'
);
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @dev_stream_id, 'blocked', 'Bị chặn', 3 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @dev_stream_id AND name = 'blocked'
);
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @dev_stream_id, 'done', 'Hoàn thành', 4 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @dev_stream_id AND name = 'done'
);
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @dev_stream_id, 'cancelled', 'Hủy', 5 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @dev_stream_id AND name = 'cancelled'
);

-- Hospital (CRM) states
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @hospital_stream_id, 'chuyen_nghiem_thu', 'Chuyển nghiệm thu', 1 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @hospital_stream_id AND name = 'chuyen_nghiem_thu'
);
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @hospital_stream_id, 'da_nghiem_thu', 'Đã nghiệm thu', 2 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @hospital_stream_id AND name = 'da_nghiem_thu'
);
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @hospital_stream_id, 'tich_hop_xong_build', 'Tích hợp xong build', 3 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @hospital_stream_id AND name = 'tich_hop_xong_build'
);
INSERT INTO stream_states (stream_id, name, display_label, order_index)
SELECT @hospital_stream_id, 'tiep_don_on_dinh', 'Tiếp đón ổn định', 4 FROM DUAL
WHERE NOT EXISTS (
  SELECT 1 FROM stream_states WHERE stream_id = @hospital_stream_id AND name = 'tiep_don_on_dinh'
);

-- =============================
-- Notes
-- 1) Sensitive fields (BHYT password, CCCD) must be encrypted by the application.
-- 2) File attachments should be stored in object storage; DB keeps URL + metadata.
-- 3) This script is idempotent for streams/states; schema uses IF NOT EXISTS.
-- =============================
