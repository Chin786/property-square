-- Migration: 20260729120000_normalize_schema.sql
-- Additive Schema Normalization for Rent, Commercial, Projects, and About Modules

-- 1. Extend Enums safely
ALTER TYPE property_purpose ADD VALUE IF NOT EXISTS 'lease';

ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'co_working';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'industrial_building';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'industrial_shed';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'commercial_land';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'hotel';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'restaurant';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'clinic';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'school_building';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'business_centre';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'factory';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'pg_hostel';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'builder_floor';
ALTER TYPE property_category ADD VALUE IF NOT EXISTS 'studio';

DO $$ BEGIN
    CREATE TYPE project_status AS ENUM ('new_launch', 'upcoming', 'under_construction', 'ready_to_move', 'completed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Builders Table
CREATE TABLE IF NOT EXISTS builders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    logo_url TEXT,
    description TEXT,
    rera_number TEXT UNIQUE,
    phone TEXT,
    email TEXT,
    website TEXT,
    established_year INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    builder_id UUID REFERENCES builders(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    status project_status NOT NULL DEFAULT 'under_construction',
    rera_number TEXT,
    state_id UUID REFERENCES states(id) ON DELETE RESTRICT,
    city_id UUID REFERENCES cities(id) ON DELETE RESTRICT,
    locality_id UUID REFERENCES localities(id) ON DELETE RESTRICT,
    address TEXT,
    lat NUMERIC(10, 7),
    lng NUMERIC(10, 7),
    possession_date DATE,
    description TEXT,
    cover_image_url TEXT,
    brochure_url TEXT,
    total_towers INTEGER,
    total_units INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Project Unit Configurations
CREATE TABLE IF NOT EXISTS project_units (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    unit_type TEXT NOT NULL, -- e.g. '2 BHK Apartment', '3 BHK Villa'
    bhk INTEGER,
    area_min_sqft NUMERIC(10, 2) NOT NULL,
    area_max_sqft NUMERIC(10, 2) NOT NULL,
    price_min NUMERIC(14, 2) NOT NULL,
    price_max NUMERIC(14, 2) NOT NULL,
    floor_plan_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (price_min <= price_max),
    CHECK (area_min_sqft <= area_max_sqft)
);

-- 5. Specialized Rental Details Table (1:1 with properties)
CREATE TABLE IF NOT EXISTS rental_details (
    property_id UUID PRIMARY KEY REFERENCES properties(id) ON DELETE CASCADE,
    security_deposit NUMERIC(14, 2) DEFAULT 0,
    maintenance_charges NUMERIC(10, 2) DEFAULT 0,
    tenant_preference TEXT DEFAULT 'bachelors_or_family', -- family, bachelors, company, any
    lease_duration_months INTEGER DEFAULT 11,
    lock_in_months INTEGER DEFAULT 6,
    pet_friendly BOOLEAN DEFAULT false,
    gated_society BOOLEAN DEFAULT true,
    food_included BOOLEAN DEFAULT false,
    gate_closing_time TEXT,
    available_from DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (security_deposit >= 0),
    CHECK (maintenance_charges >= 0)
);

-- 6. Specialized Commercial Details Table (1:1 with properties)
CREATE TABLE IF NOT EXISTS commercial_details (
    property_id UUID PRIMARY KEY REFERENCES properties(id) ON DELETE CASCADE,
    road_width_ft NUMERIC(6, 2),
    washrooms INTEGER DEFAULT 1,
    power_backup_kw NUMERIC(6, 2),
    lift_count INTEGER DEFAULT 0,
    corner_property BOOLEAN DEFAULT false,
    main_road_facing BOOLEAN DEFAULT false,
    fire_safety_certified BOOLEAN DEFAULT false,
    suitable_for_business TEXT[], -- Array e.g. ['office', 'retail', 'clinic', 'bank']
    ownership_type TEXT DEFAULT 'freehold', -- freehold, leasehold, power_of_attorney
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (road_width_ft >= 0),
    CHECK (washrooms >= 0)
);

-- 7. Master Amenities Taxonomy
CREATE TABLE IF NOT EXISTS amenities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    icon_name TEXT NOT NULL,
    category TEXT DEFAULT 'general', -- general, sports, security, eco
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Join table: property_amenities
CREATE TABLE IF NOT EXISTS property_amenities (
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    amenity_id UUID REFERENCES amenities(id) ON DELETE CASCADE,
    PRIMARY KEY (property_id, amenity_id)
);

-- Join table: project_amenities
CREATE TABLE IF NOT EXISTS project_amenities (
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    amenity_id UUID REFERENCES amenities(id) ON DELETE CASCADE,
    PRIMARY KEY (project_id, amenity_id)
);

-- 8. Brochure Download Leads Table
CREATE TABLE IF NOT EXISTS brochure_leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    idempotency_key TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Reported Listings Table
CREATE TABLE IF NOT EXISTS reported_listings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    reporter_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    reason TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending', -- pending, reviewed, dismissed, actioned
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Comparisons Table
CREATE TABLE IF NOT EXISTS comparisons (
    user_id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
    property_ids UUID[] NOT NULL DEFAULT '{}',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 11. Performance & Filter Indexes
CREATE INDEX IF NOT EXISTS idx_properties_status_purpose_cat ON properties(status, purpose, category);
CREATE INDEX IF NOT EXISTS idx_properties_locality_price ON properties(locality_id, price);
CREATE INDEX IF NOT EXISTS idx_projects_status_locality ON projects(status, locality_id);
CREATE INDEX IF NOT EXISTS idx_projects_slug ON projects(slug);
CREATE INDEX IF NOT EXISTS idx_rental_tenant_pref ON rental_details(tenant_preference);
CREATE INDEX IF NOT EXISTS idx_commercial_business ON commercial_details USING GIN(suitable_for_business);

-- 12. Row Level Security Policies
ALTER TABLE builders ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE rental_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE commercial_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE brochure_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE reported_listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE comparisons ENABLE ROW LEVEL SECURITY;

-- RLS Definitions
CREATE POLICY "Public builders viewable by everyone" ON builders FOR SELECT USING (true);

CREATE POLICY "Projects viewable by everyone" ON projects FOR SELECT USING (true);

CREATE POLICY "Project units viewable by everyone" ON project_units FOR SELECT USING (true);

CREATE POLICY "Rental details viewable by everyone" ON rental_details FOR SELECT USING (true);
CREATE POLICY "Owners manage own rental details" ON rental_details FOR ALL USING (
    EXISTS (SELECT 1 FROM properties WHERE properties.id = rental_details.property_id AND properties.owner_id = auth.uid())
);

CREATE POLICY "Commercial details viewable by everyone" ON commercial_details FOR SELECT USING (true);
CREATE POLICY "Owners manage own commercial details" ON commercial_details FOR ALL USING (
    EXISTS (SELECT 1 FROM properties WHERE properties.id = commercial_details.property_id AND properties.owner_id = auth.uid())
);

CREATE POLICY "Amenities viewable by everyone" ON amenities FOR SELECT USING (true);
CREATE POLICY "Property amenities viewable by everyone" ON property_amenities FOR SELECT USING (true);
CREATE POLICY "Project amenities viewable by everyone" ON project_amenities FOR SELECT USING (true);

CREATE POLICY "Users insert brochure leads" ON brochure_leads FOR INSERT WITH CHECK (true);

CREATE POLICY "Users insert reported listings" ON reported_listings FOR INSERT WITH CHECK (true);

CREATE POLICY "Users manage own comparison sets" ON comparisons FOR ALL USING (auth.uid() = user_id);
