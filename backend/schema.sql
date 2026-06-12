-- Database setup schema for Vidyut Sahayak (Material Assistant)
-- DB Name: material_assistant_db

-- 1. Create electrical_inventory table
CREATE TABLE IF NOT EXISTS electrical_inventory (
    id SERIAL PRIMARY KEY,
    stage_tag VARCHAR(50) NOT NULL,
    sub_category_en VARCHAR(100) NOT NULL,
    sub_category_te VARCHAR(100) NOT NULL,
    name_en VARCHAR(150) NOT NULL,
    name_te VARCHAR(150) NOT NULL,
    image_slug VARCHAR(100),
    unit_metric VARCHAR(20) NOT NULL,
    brands VARCHAR[] NOT NULL
);

-- 2. Create worker_projects table
CREATE TABLE IF NOT EXISTS worker_projects (
    id SERIAL PRIMARY KEY,
    project_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    cart_payload JSONB NOT NULL
);

-- 3. Initial Seed Data (Only if empty)
-- INSERT INTO electrical_inventory (stage_tag, sub_category_en, sub_category_te, name_en, name_te, image_slug, unit_metric, brands) 
-- VALUES 
-- ('piping', 'Pipes & Conduits', 'పైపులు & కండ్యూట్స్', '3/4 Inch PVC Pipe', '3/4 ఇంచ్ PVC పైప్', 'pipe_pvc_34', 'pcs', ARRAY['Sudhakar', 'Nandi', 'Local']),
-- ('piping', 'Pipe Fittings', 'పైప్ ఫిッティングస్', 'Vanka Bend (Elbow)', 'వంక బెండ్ (బెండ్)', 'fitting_vanka_bend', 'pcs', ARRAY['Sudhakar', 'Local']),
-- ('piping', 'Pipe Fittings', 'పైప్ ఫిッティングస్', 'Sadilu (Pipe Clips)', 'శాడిల్స్ (పైప్ క్లిప్స్)', 'fitting_sadilu_clips', 'packets', ARRAY['Local']),
-- ('wiring', 'Wires & Cables', 'వైర్లు & కేబుల్స్', '1.0 sq.mm Red Wire Coil', '1.0 sq.mm ఎరుపు వైర్ కాయిль', 'wire_coil_red_10', 'coils', ARRAY['Finolex', 'Polycab', 'RR Kabel']),
-- ('wiring', 'Wires & Cables', 'వైర్లు & కేబుల్స్', '2.5 sq.mm Green Wire Coil', '2.5 sq.mm ఆకుపచ్చ వైర్ కాయిల్', 'wire_coil_green_25', 'coils', ARRAY['Finolex', 'Polycab', 'RR Kabel']),
-- ('fixtures', 'Switches & Sockets', 'స్విచ్‌లు & సాకెట్లు', '1-Way Modular Switch', '1-వే మోడ్యులర్ స్విచ్', 'switch_modular_1way', 'pcs', ARRAY['Anchor Roma', 'GM', 'Legrand']),
-- ('fixtures', 'Switches & Sockets', 'స్విచ్‌లు & సాకెట్లు', '6A 3-Pin Socket', '6A 3-పిన్ సాకెట్', 'socket_3pin_6a', 'pcs', ARRAY['Anchor Roma', 'GM', 'Legrand']),
-- ('fixtures', 'Distribution Boards', 'పంపిణీ బోర్డులు', '8-Way Metal DB Box', '8-వే మెటల్ DB బాక్స్', 'db_box_metal_8', 'pcs', ARRAY['Legrand', 'Havells', 'Local']);
