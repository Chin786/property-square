-- Seed Indian States
INSERT INTO states (id, name, normalized_name, code) VALUES
('b3a5b3a5-1111-1111-1111-b3a5b3a5b3a5', 'Madhya Pradesh', 'madhya pradesh', 'MP'),
('b3a5b3a5-2222-2222-2222-b3a5b3a5b3a5', 'Maharashtra', 'maharashtra', 'MH'),
('b3a5b3a5-3333-3333-3333-b3a5b3a5b3a5', 'Delhi', 'delhi', 'DL')
ON CONFLICT (code) DO NOTHING;

-- Seed Indore City
INSERT INTO cities (id, state_id, name, normalized_name) VALUES
('c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'b3a5b3a5-1111-1111-1111-b3a5b3a5b3a5', 'Indore', 'indore'),
('c4b6c4b6-2222-2222-2222-c4b6c4b6c4b6', 'b3a5b3a5-1111-1111-1111-b3a5b3a5b3a5', 'Bhopal', 'bhopal')
ON CONFLICT (state_id, normalized_name) DO NOTHING;

-- Seed Indore Localities
INSERT INTO localities (id, city_id, name, normalized_name, pincode) VALUES
('d5c7d5c7-1111-1111-1111-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Vijay Nagar', 'vijay nagar', '452010'),
('d5c7d5c7-2222-2222-2222-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Palasia', 'palasia', '452001'),
('d5c7d5c7-3333-3333-3333-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Bhawarkua', 'bhawarkua', '452001'),
('d5c7d5c7-4444-4444-4444-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Geeta Bhawan', 'geeta bhawan', '452001'),
('d5c7d5c7-5555-5555-5555-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Super Corridor', 'super corridor', '452005'),
('d5c7d5c7-6666-6666-6666-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Nipania', 'nipania', '452010'),
('d5c7d5c7-7777-7777-7777-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Bypass Road', 'bypass road', '452016')
ON CONFLICT (city_id, normalized_name, pincode) DO NOTHING;

-- Seed Builders
INSERT INTO builders (id, name, logo_url, description, rera_number, phone, email, website, established_year) VALUES
('e6d8e6d8-1111-1111-1111-e6d8e6d8e6d8', 'ApollDB Developers', '/hero-house.png', 'Premier luxury real estate developer in Central India with over 20 completed townships.', 'MPRERA-REG-2021-001', '+91 98260 11111', 'contact@apolldb.com', 'https://apolldb.com', 2005),
('e6d8e6d8-2222-2222-2222-e6d8e6d8e6d8', 'Malwa Infra InfraTech', '/hero-house.png', 'Specializing in commercial IT parks, high-rises, and eco-friendly gated communities.', 'MPRERA-REG-2022-045', '+91 98260 22222', 'sales@malwainfra.com', 'https://malwainfra.com', 2012)
ON CONFLICT (rera_number) DO NOTHING;

-- Seed Projects
INSERT INTO projects (id, builder_id, name, slug, status, rera_number, state_id, city_id, locality_id, address, lat, lng, possession_date, description, cover_image_url, brochure_url, total_towers, total_units) VALUES
('f7e9f7e9-1111-1111-1111-f7e9f7e9f7e9', 'e6d8e6d8-1111-1111-1111-e6d8e6d8e6d8', 'ApollDB Grand Square', 'apolldb-grand-square-indore', 'under_construction', 'P-IND-24-3401', 'b3a5b3a5-1111-1111-1111-b3a5b3a5b3a5', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'd5c7d5c7-1111-1111-1111-d5c7d5c7d5c7', 'Main AB Road, Near Vijay Nagar Square, Indore', 22.7533, 75.8937, '2027-06-30', 'Ultra-luxurious 3 & 4 BHK high-rise residences with sky lounge, Olympic pool, and 3-level parking.', '/hero-house.png', '/sample-brochure.pdf', 4, 280),
('f7e9f7e9-2222-2222-2222-f7e9f7e9f7e9', 'e6d8e6d8-2222-2222-2222-e6d8e6d8e6d8', 'Malwa IT & Business Park', 'malwa-it-business-park-super-corridor', 'new_launch', 'P-IND-25-4102', 'b3a5b3a5-1111-1111-1111-b3a5b3a5b3a5', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'd5c7d5c7-5555-5555-5555-d5c7d5c7d5c7', 'Super Corridor, Opposite TCS SEZ Campus, Indore', 22.7650, 75.8200, '2028-03-31', 'Grade-A commercial IT park offering bare-shell office space, co-working floors, and retail showrooms.', '/hero-house.png', '/sample-brochure.pdf', 2, 120),
('f7e9f7e9-3333-3333-3333-f7e9f7e9f7e9', 'e6d8e6d8-1111-1111-1111-e6d8e6d8e6d8', 'Emerald Greens Villas', 'emerald-greens-villas-bypass', 'ready_to_move', 'P-IND-22-1089', 'b3a5b3a5-1111-1111-1111-b3a5b3a5b3a5', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'd5c7d5c7-7777-7777-7777-d5c7d5c7d5c7', 'Bypass Road, Near Best Western, Indore', 22.7000, 75.9100, '2024-12-01', 'Exclusive gated community of 4 & 5 BHK duplex villas with private gardens and club house.', '/hero-house.png', '/sample-brochure.pdf', 0, 45)
ON CONFLICT (slug) DO NOTHING;

-- Seed Project Units
INSERT INTO project_units (id, project_id, unit_type, bhk, area_min_sqft, area_max_sqft, price_min, price_max) VALUES
('a1b2c3d4-1111-1111-1111-a1b2c3d4e5f6', 'f7e9f7e9-1111-1111-1111-f7e9f7e9f7e9', '3 BHK Premium Apartment', 3, 1650, 1850, 8500000, 9800000),
('a1b2c3d4-2222-2222-2222-a1b2c3d4e5f6', 'f7e9f7e9-1111-1111-1111-f7e9f7e9f7e9', '4 BHK Luxury Penthouse', 4, 2800, 3200, 16000000, 19500000),
('a1b2c3d4-3333-3333-3333-a1b2c3d4e5f6', 'f7e9f7e9-2222-2222-2222-f7e9f7e9f7e9', 'Corporate IT Office Floor', NULL, 800, 5000, 6000000, 37500000),
('a1b2c3d4-4444-4444-4444-a1b2c3d4e5f6', 'f7e9f7e9-3333-3333-3333-f7e9f7e9f7e9', '4 BHK Independent Duplex Villa', 4, 3200, 3600, 24500000, 27500000);

-- Seed Master Amenities
INSERT INTO amenities (id, name, slug, icon_name, category) VALUES
('11111111-1111-1111-1111-111111111111', 'Gymnasium', 'gymnasium', 'Dumbbell', 'sports'),
('22222222-2222-2222-2222-222222222222', 'Swimming Pool', 'swimming-pool', 'Waves', 'sports'),
('33333333-3333-3333-3333-333333333333', '24/7 Power Backup', 'power-backup', 'Zap', 'general'),
('44444444-4444-4444-4444-444444444444', 'Covered Parking', 'covered-parking', 'Car', 'general'),
('55555555-5555-5555-5555-555555555555', 'Elevator / Lift', 'elevator', 'ArrowUpCircle', 'general'),
('66666666-6666-6666-6666-666666666666', 'Club House', 'club-house', 'Building', 'general'),
('77777777-7777-7777-7777-777777777777', 'Fire Safety', 'fire-safety', 'ShieldAlert', 'security'),
('88888888-8888-8888-8888-888888888888', '24/7 CCTV Security', 'cctv-security', 'Eye', 'security')
ON CONFLICT (slug) DO NOTHING;
