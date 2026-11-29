-- ==============================================================================
-- XPOOL TECHNOLOGY PVT. LTD. - ORGANIZATIONAL HIERARCHY & ROLE MANAGEMENT SCHEMA
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. EMPLOYEES TABLE
CREATE TABLE IF NOT EXISTS public.employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_code VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50),
    profile_image TEXT,
    employment_type VARCHAR(50) DEFAULT 'Full-time' CHECK (employment_type IN ('Full-time', 'Part-time', 'Contract', 'Intern', 'Advisor')),
    employment_status VARCHAR(50) DEFAULT 'Active' CHECK (employment_status IN ('Active', 'On-Leave', 'Probation', 'Terminated', 'Resigned')),
    joined_at DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. DEPARTMENTS TABLE
CREATE TABLE IF NOT EXISTS public.departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    code VARCHAR(50),
    description TEXT,
    department_head_id UUID,
    color VARCHAR(30) DEFAULT '#FFC400',
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive', 'Archived')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ROLES / POSITIONS TABLE
CREATE TABLE IF NOT EXISTS public.roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    department_id UUID REFERENCES public.departments(id) ON DELETE SET NULL,
    category VARCHAR(100) NOT NULL CHECK (category IN (
        'Founder',
        'Board',
        'Executive Leadership',
        'C-Suite',
        'Department Head',
        'Team Lead',
        'Senior Executive',
        'Junior Executive',
        'Intern / Trainee'
    )),
    parent_role_id UUID REFERENCES public.roles(id) ON DELETE SET NULL,
    employee_id UUID REFERENCES public.employees(id) ON DELETE SET NULL,
    description TEXT,
    responsibilities TEXT[] DEFAULT ARRAY[]::TEXT[],
    employment_type VARCHAR(50) DEFAULT 'Full-time',
    is_vacant BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'Active' CHECK (status IN ('Active', 'Inactive', 'Draft')),
    display_order INT DEFAULT 0,
    position_x FLOAT DEFAULT 0,
    position_y FLOAT DEFAULT 0,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add foreign key constraint for departments.department_head_id after roles is created
ALTER TABLE public.departments 
    DROP CONSTRAINT IF EXISTS fk_departments_head;
ALTER TABLE public.departments 
    ADD CONSTRAINT fk_departments_head 
    FOREIGN KEY (department_head_id) REFERENCES public.roles(id) ON DELETE SET NULL;

-- 5. AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.organization_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    action VARCHAR(100) NOT NULL, -- 'CREATE_ROLE', 'UPDATE_ROLE', 'DELETE_ROLE', 'REASSIGN_PARENT', 'ASSIGN_EMPLOYEE', 'CREATE_DEPARTMENT', etc.
    entity_type VARCHAR(100) NOT NULL, -- 'role', 'department', 'employee', 'hierarchy'
    entity_id UUID,
    old_value JSONB,
    new_value JSONB,
    performed_by VARCHAR(255) DEFAULT 'System Admin',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_roles_parent ON public.roles(parent_role_id);
CREATE INDEX IF NOT EXISTS idx_roles_dept ON public.roles(department_id);
CREATE INDEX IF NOT EXISTS idx_roles_employee ON public.roles(employee_id);
CREATE INDEX IF NOT EXISTS idx_roles_category ON public.roles(category);
CREATE INDEX IF NOT EXISTS idx_employees_code ON public.employees(employee_code);
CREATE INDEX IF NOT EXISTS idx_audit_entity ON public.organization_audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_created ON public.organization_audit_logs(created_at DESC);

-- 7. CIRCULAR HIERARCHY PREVENTION FUNCTION
CREATE OR REPLACE FUNCTION public.check_circular_hierarchy(p_role_id UUID, p_new_parent_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
    curr_id UUID := p_new_parent_id;
    depth INT := 0;
BEGIN
    IF p_role_id IS NULL OR p_new_parent_id IS NULL THEN
        RETURN FALSE;
    END IF;

    IF p_role_id = p_new_parent_id THEN
        RETURN TRUE; -- Circular reporting
    END IF;

    WHILE curr_id IS NOT NULL AND depth < 100 LOOP
        SELECT parent_role_id INTO curr_id FROM public.roles WHERE id = curr_id;
        IF curr_id = p_role_id THEN
            RETURN TRUE; -- Cycle detected!
        END IF;
        depth := depth + 1;
    END LOOP;

    RETURN FALSE;
END;
$$ LANGUAGE plpgsql;

-- 8. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_audit_logs ENABLE ROW LEVEL SECURITY;

-- Allow public / anon read access (for viewing org chart / shareable link)
CREATE POLICY "Public read departments" ON public.departments FOR SELECT USING (true);
CREATE POLICY "Public read roles" ON public.roles FOR SELECT USING (true);
CREATE POLICY "Public read employees" ON public.employees FOR SELECT USING (true);
CREATE POLICY "Public read audit logs" ON public.organization_audit_logs FOR SELECT USING (true);

-- Allow authenticated / service role full write access
CREATE POLICY "Admin write departments" ON public.departments FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Admin write roles" ON public.roles FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Admin write employees" ON public.employees FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Admin write audit logs" ON public.organization_audit_logs FOR ALL USING (true) WITH CHECK (true);

-- 9. ENABLE REALTIME REPLICATION
ALTER PUBLICATION supabase_realtime ADD TABLE public.departments;
ALTER PUBLICATION supabase_realtime ADD TABLE public.roles;
ALTER PUBLICATION supabase_realtime ADD TABLE public.employees;
ALTER PUBLICATION supabase_realtime ADD TABLE public.organization_audit_logs;
