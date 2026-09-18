INSERT INTO branches (name, address, phone) VALUES ('Gym Center A', '123 Main St', '0123456789');
INSERT INTO branches (name, address, phone) VALUES ('Gym Center B', '456 Second St', '0987654321');

INSERT INTO roles (name, description) VALUES ('ADMIN', 'Administrator');
INSERT INTO roles (name, description) VALUES ('RECEPTIONIST', 'Receptionist');
INSERT INTO roles (name, description) VALUES ('PT', 'Personal Trainer');
INSERT INTO roles (name, description) VALUES ('ACCOUNTANT', 'Accountant');
INSERT INTO roles (name, description) VALUES ('MEMBER', 'Gym Member');

INSERT INTO users (username, password, full_name, email, phone, role_id, branch_id, status) VALUES 
('admin', '$2a$10$7Q9Q', 'Admin User', 'admin@gym.com', '0111111111', 1, 1, 'ACTIVE'),
('reception', '$2a$10$7Q9Q', 'Lễ Tân 1', 'reception@gym.com', '0222222222', 2, 1, 'ACTIVE'),
('pt1', '$2a$10$7Q9Q', 'PT Nguyễn Văn A', 'pt1@gym.com', '0333333333', 3, 1, 'ACTIVE'),
('member1', '$2a$10$7Q9Q', 'Khách hàng 1', 'member1@gym.com', '0444444444', 5, 1, 'ACTIVE');

INSERT INTO packages (name, description, duration_days, price, type) VALUES 
('Classic 1 Month', 'Gói cơ bản 1 tháng', 30, 500000.00, 'CLASSIC'),
('VIP 3 Months', 'Gói VIP 3 tháng (Kèm khăn, nước)', 90, 2000000.00, 'VIP');

INSERT INTO memberships (user_id, package_id, start_date, end_date, status) VALUES 
(4, 1, '2026-07-01', '2026-07-31', 'ACTIVE');

INSERT INTO cards (membership_id, rfid_code, status) VALUES 
(1, 'RFID-123456789', 'ACTIVE');

INSERT INTO lockers (branch_id, locker_number, status) VALUES 
(1, 'A01', 'AVAILABLE'),
(1, 'A02', 'AVAILABLE');

INSERT INTO classes (name, instructor_id, branch_id, start_time, end_time, capacity, status) VALUES 
('Yoga Cơ Bản', 3, 1, '2026-07-10 18:00:00', '2026-07-10 19:00:00', 20, 'SCHEDULED');
