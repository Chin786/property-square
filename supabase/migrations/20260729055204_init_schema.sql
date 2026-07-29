-- Enums
CREATE TYPE user_role AS ENUM ('visitor', 'buyer_tenant', 'owner', 'agent_builder', 'moderator', 'admin');
CREATE TYPE user_status AS ENUM ('active', 'suspended', 'pending_verification');
CREATE TYPE property_purpose AS ENUM ('sale', 'rent');
CREATE TYPE property_category AS ENUM ('apartment', 'house', 'villa', 'plot', 'office', 'shop', 'showroom', 'warehouse', 'land');
CREATE TYPE property_status AS ENUM ('DRAFT', 'SUBMITTED', 'UNDER_REVIEW', 'CHANGES_REQUIRED', 'REJECTED', 'APPROVED', 'PUBLISHED', 'UNPUBLISHED', 'EXPIRED', 'ARCHIVED', 'WITHDRAWN');
CREATE TYPE inquiry_type AS ENUM ('contact', 'callback', 'whatsapp');
CREATE TYPE inquiry_status AS ENUM ('new', 'in_progress', 'converted', 'closed', 'rejected');
CREATE TYPE visit_status AS ENUM ('requested', 'confirmed', 'completed', 'cancelled', 'no_show');

-- Profiles
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    role user_role NOT NULL DEFAULT 'visitor',
    name TEXT,
    mobile TEXT UNIQUE,
    email TEXT,
    status user_status NOT NULL DEFAULT 'active',
    notification_email BOOLEAN DEFAULT true,
    notification_sms BOOLEAN DEFAULT true,
    notification_whatsapp BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Locations
CREATE TABLE states (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    normalized_name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE cities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    state_id UUID REFERENCES states(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    normalized_name TEXT NOT NULL,
    content JSONB,
    meta_title TEXT,
    meta_description TEXT,
    faqs JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(state_id, normalized_name)
);

CREATE TABLE localities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    normalized_name TEXT NOT NULL,
    pincode TEXT,
    lat NUMERIC(10, 7),
    lng NUMERIC(10, 7),
    provider_place_id TEXT,
    content JSONB,
    meta_title TEXT,
    meta_description TEXT,
    faqs JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(city_id, normalized_name, pincode)
);

CREATE TABLE location_aliases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type TEXT NOT NULL, -- 'city' or 'locality'
    entity_id UUID NOT NULL,
    normalized_alias TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(entity_type, normalized_alias)
);

CREATE TABLE pending_location_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    raw_input TEXT NOT NULL,
    parent_city_id UUID REFERENCES cities(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT 'pending', -- pending, resolved, rejected
    resolved_location_id UUID REFERENCES localities(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Properties
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    purpose property_purpose NOT NULL,
    category property_category NOT NULL,
    title TEXT,
    description TEXT,
    state_id UUID REFERENCES states(id) ON DELETE RESTRICT,
    city_id UUID REFERENCES cities(id) ON DELETE RESTRICT,
    locality_id UUID REFERENCES localities(id) ON DELETE RESTRICT,
    address TEXT,
    lat NUMERIC(10, 7),
    lng NUMERIC(10, 7),
    price NUMERIC(14, 2),
    area NUMERIC(10, 2),
    status property_status NOT NULL DEFAULT 'DRAFT',
    fingerprint TEXT,
    duplicate_score INTEGER DEFAULT 0,
    completion_score INTEGER DEFAULT 0,
    is_verified BOOLEAN DEFAULT false,
    is_featured BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE property_features (
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE PRIMARY KEY,
    bedrooms INTEGER,
    bathrooms INTEGER,
    balconies INTEGER,
    furnishing TEXT,
    possession TEXT,
    age TEXT,
    floor INTEGER,
    total_floors INTEGER,
    parking TEXT
);

CREATE TABLE property_media (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    storage_key TEXT NOT NULL,
    type TEXT NOT NULL, -- image/video
    sort_order INTEGER DEFAULT 0,
    moderation_status TEXT DEFAULT 'pending',
    checksum TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE property_views (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    viewer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    session_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Interactions
CREATE TABLE favorites (
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (user_id, property_id)
);

CREATE TABLE inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    requester_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    contact_hash TEXT,
    type inquiry_type NOT NULL,
    message TEXT,
    status inquiry_status NOT NULL DEFAULT 'new',
    assigned_to UUID REFERENCES profiles(id) ON DELETE SET NULL,
    idempotency_key TEXT UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE site_visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    requester_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    requested_at TIMESTAMPTZ NOT NULL,
    confirmed_at TIMESTAMPTZ,
    status visit_status NOT NULL DEFAULT 'requested',
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Admin
CREATE TABLE moderation_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    reviewer_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    decision TEXT NOT NULL,
    reason_code TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    before_json JSONB,
    after_json JSONB,
    request_id TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE states ENABLE ROW LEVEL SECURITY;
ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE localities ENABLE ROW LEVEL SECURITY;
ALTER TABLE location_aliases ENABLE ROW LEVEL SECURITY;
ALTER TABLE pending_location_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_features ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE moderation_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile." ON profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile." ON profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Locations are viewable by everyone." ON states FOR SELECT USING (true);
CREATE POLICY "Locations are viewable by everyone." ON cities FOR SELECT USING (true);
CREATE POLICY "Locations are viewable by everyone." ON localities FOR SELECT USING (true);
CREATE POLICY "Location aliases are viewable by everyone." ON location_aliases FOR SELECT USING (true);

CREATE POLICY "Published properties are viewable by everyone." ON properties FOR SELECT USING (status = 'PUBLISHED' OR auth.uid() = owner_id);
CREATE POLICY "Users can insert own property." ON properties FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "Users can update own property." ON properties FOR UPDATE USING (auth.uid() = owner_id);

CREATE POLICY "Property features viewable by everyone." ON property_features FOR SELECT USING (true);
CREATE POLICY "Users can manage own property features." ON property_features FOR ALL USING (
    EXISTS (SELECT 1 FROM properties WHERE properties.id = property_features.property_id AND properties.owner_id = auth.uid())
);

CREATE POLICY "Property media viewable by everyone." ON property_media FOR SELECT USING (true);
CREATE POLICY "Users can manage own property media." ON property_media FOR ALL USING (
    EXISTS (SELECT 1 FROM properties WHERE properties.id = property_media.property_id AND properties.owner_id = auth.uid())
);

CREATE POLICY "Users can manage own favorites." ON favorites FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view own inquiries." ON inquiries FOR SELECT USING (auth.uid() = requester_id OR EXISTS (SELECT 1 FROM properties WHERE properties.id = inquiries.property_id AND properties.owner_id = auth.uid()));
CREATE POLICY "Users can insert inquiries." ON inquiries FOR INSERT WITH CHECK (true);
