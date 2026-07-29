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
('d5c7d5c7-4444-4444-4444-d5c7d5c7d5c7', 'c4b6c4b6-1111-1111-1111-c4b6c4b6c4b6', 'Geeta Bhawan', 'geeta bhawan', '452001')
ON CONFLICT (city_id, normalized_name, pincode) DO NOTHING;
