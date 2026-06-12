-- MemberFlow Pro Database Schema
-- This script creates all necessary tables and RLS policies

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============ USERS TABLE ============
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT CHECK (role IN ('admin', 'operator')) DEFAULT 'operator',
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ FACILITIES TABLE ============
CREATE TABLE IF NOT EXISTS public.facilities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  city TEXT,
  phone TEXT,
  email TEXT,
  capacity INT DEFAULT 100,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ MEMBERSHIP PLANS TABLE ============
CREATE TABLE IF NOT EXISTS public.membership_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  duration_months INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  features JSONB DEFAULT '[]',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ MEMBERS TABLE ============
CREATE TABLE IF NOT EXISTS public.members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  date_of_birth DATE,
  gender TEXT CHECK (gender IN ('M', 'F', 'Other')),
  photo_url TEXT,
  id_number TEXT UNIQUE,
  qr_code TEXT UNIQUE,
  barcode TEXT UNIQUE,
  rfid_tag TEXT UNIQUE,
  emergency_contact TEXT,
  emergency_phone TEXT,
  address TEXT,
  city TEXT,
  status TEXT CHECK (status IN ('active', 'inactive', 'suspended')) DEFAULT 'active',
  join_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ MEMBERSHIPS TABLE ============
CREATE TABLE IF NOT EXISTS public.memberships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES public.membership_plans(id) ON DELETE RESTRICT,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  status TEXT CHECK (status IN ('active', 'expired', 'cancelled')) DEFAULT 'active',
  auto_renew BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ CHECK-INS TABLE ============
CREATE TABLE IF NOT EXISTS public.check_ins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  check_in_time TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
  check_out_time TIMESTAMP WITH TIME ZONE,
  method TEXT CHECK (method IN ('qr', 'barcode', 'rfid', 'manual')) DEFAULT 'manual',
  operator_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ BOOKINGS TABLE ============
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  booking_date DATE NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  activity TEXT,
  status TEXT CHECK (status IN ('confirmed', 'cancelled', 'completed')) DEFAULT 'confirmed',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ PAYMENTS TABLE ============
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  membership_id UUID REFERENCES public.memberships(id) ON DELETE SET NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_method TEXT CHECK (payment_method IN ('cash', 'bank_transfer', 'card', 'check')) DEFAULT 'cash',
  payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
  receipt_number TEXT UNIQUE,
  notes TEXT,
  status TEXT CHECK (status IN ('completed', 'pending', 'failed')) DEFAULT 'completed',
  operator_id UUID REFERENCES public.users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ INVOICES TABLE ============
CREATE TABLE IF NOT EXISTS public.invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  invoice_number TEXT UNIQUE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  tax DECIMAL(10, 2) DEFAULT 0,
  total DECIMAL(10, 2) GENERATED ALWAYS AS (amount + COALESCE(tax, 0)) STORED,
  issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
  due_date DATE,
  payment_date DATE,
  status TEXT CHECK (status IN ('draft', 'sent', 'paid', 'overdue', 'cancelled')) DEFAULT 'draft',
  items JSONB DEFAULT '[]',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ NOTIFICATIONS TABLE ============
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  member_id UUID NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  facility_id UUID NOT NULL REFERENCES public.facilities(id) ON DELETE CASCADE,
  type TEXT CHECK (type IN ('renewal_reminder', 'check_in', 'booking_confirmation', 'payment_receipt', 'general')) DEFAULT 'general',
  channel TEXT CHECK (channel IN ('email', 'sms', 'push', 'whatsapp')) DEFAULT 'email',
  title TEXT,
  message TEXT NOT NULL,
  is_sent BOOLEAN DEFAULT false,
  sent_at TIMESTAMP WITH TIME ZONE,
  status TEXT CHECK (status IN ('pending', 'sent', 'failed')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============ INDEXES ============
CREATE INDEX IF NOT EXISTS idx_users_email ON public.users(email);
CREATE INDEX IF NOT EXISTS idx_facilities_user_id ON public.facilities(user_id);
CREATE INDEX IF NOT EXISTS idx_members_facility_id ON public.members(facility_id);
CREATE INDEX IF NOT EXISTS idx_members_status ON public.members(status);
CREATE INDEX IF NOT EXISTS idx_memberships_member_id ON public.memberships(member_id);
CREATE INDEX IF NOT EXISTS idx_memberships_status ON public.memberships(status);
CREATE INDEX IF NOT EXISTS idx_check_ins_member_id ON public.check_ins(member_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_facility_id ON public.check_ins(facility_id);
CREATE INDEX IF NOT EXISTS idx_check_ins_check_in_time ON public.check_ins(check_in_time);
CREATE INDEX IF NOT EXISTS idx_bookings_member_id ON public.bookings(member_id);
CREATE INDEX IF NOT EXISTS idx_bookings_facility_id ON public.bookings(facility_id);
CREATE INDEX IF NOT EXISTS idx_bookings_booking_date ON public.bookings(booking_date);
CREATE INDEX IF NOT EXISTS idx_payments_member_id ON public.payments(member_id);
CREATE INDEX IF NOT EXISTS idx_payments_facility_id ON public.payments(facility_id);
CREATE INDEX IF NOT EXISTS idx_payments_payment_date ON public.payments(payment_date);
CREATE INDEX IF NOT EXISTS idx_invoices_member_id ON public.invoices(member_id);
CREATE INDEX IF NOT EXISTS idx_invoices_invoice_number ON public.invoices(invoice_number);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON public.invoices(status);
CREATE INDEX IF NOT EXISTS idx_notifications_member_id ON public.notifications(member_id);
CREATE INDEX IF NOT EXISTS idx_notifications_status ON public.notifications(status);

-- ============ ROW LEVEL SECURITY ============
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.facilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memberships ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.check_ins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Users can read own data" ON public.users FOR SELECT USING (auth.uid()::text = id::text);
CREATE POLICY "Users can update own data" ON public.users FOR UPDATE USING (auth.uid()::text = id::text);

-- RLS Policies for facilities
CREATE POLICY "Users can read own facilities" ON public.facilities FOR SELECT USING (auth.uid()::text = user_id::text);
CREATE POLICY "Users can create facilities" ON public.facilities FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);
CREATE POLICY "Users can update own facilities" ON public.facilities FOR UPDATE USING (auth.uid()::text = user_id::text);

-- RLS Policies for members
CREATE POLICY "Users can read members of own facilities" ON public.members FOR SELECT 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can manage members in own facilities" ON public.members FOR INSERT 
  WITH CHECK (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can update members in own facilities" ON public.members FOR UPDATE 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));

-- RLS Policies for memberships
CREATE POLICY "Users can read memberships of own facilities" ON public.memberships FOR SELECT 
  USING (member_id IN (SELECT id FROM public.members WHERE facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text)));
CREATE POLICY "Users can manage memberships in own facilities" ON public.memberships FOR INSERT 
  WITH CHECK (member_id IN (SELECT id FROM public.members WHERE facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text)));
CREATE POLICY "Users can update memberships in own facilities" ON public.memberships FOR UPDATE 
  USING (member_id IN (SELECT id FROM public.members WHERE facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text)));

-- RLS Policies for check_ins
CREATE POLICY "Users can read check-ins of own facilities" ON public.check_ins FOR SELECT 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can record check-ins in own facilities" ON public.check_ins FOR INSERT 
  WITH CHECK (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));

-- RLS Policies for bookings
CREATE POLICY "Users can read bookings of own facilities" ON public.bookings FOR SELECT 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can manage bookings in own facilities" ON public.bookings FOR INSERT 
  WITH CHECK (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can update bookings in own facilities" ON public.bookings FOR UPDATE 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));

-- RLS Policies for payments
CREATE POLICY "Users can read payments of own facilities" ON public.payments FOR SELECT 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can record payments in own facilities" ON public.payments FOR INSERT 
  WITH CHECK (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));

-- RLS Policies for invoices
CREATE POLICY "Users can read invoices of own facilities" ON public.invoices FOR SELECT 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can manage invoices in own facilities" ON public.invoices FOR INSERT 
  WITH CHECK (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can update invoices in own facilities" ON public.invoices FOR UPDATE 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));

-- RLS Policies for notifications
CREATE POLICY "Users can read notifications of own facilities" ON public.notifications FOR SELECT 
  USING (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
CREATE POLICY "Users can create notifications for own facilities" ON public.notifications FOR INSERT 
  WITH CHECK (facility_id IN (SELECT id FROM public.facilities WHERE auth.uid()::text = user_id::text));
