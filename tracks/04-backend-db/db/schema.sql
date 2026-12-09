-- Showroom schema: a cleaned-up version of your dealership platform, used by Track 4 labs from Day 7 onward
-- and by the fullstack builds in Track 3. Loaded automatically on the first `npm run db:up`.
-- Re-create from scratch: npm run db:down && docker volume rm interview-wart_pgdata && npm run db:up

CREATE TABLE IF NOT EXISTS showrooms (
  id          SERIAL PRIMARY KEY,
  name        TEXT NOT NULL,
  city        TEXT NOT NULL,
  brand_scope TEXT NOT NULL DEFAULT 'multi' CHECK (brand_scope IN ('bajaj_only', 'multi'))
);

CREATE TABLE IF NOT EXISTS models (
  id     SERIAL PRIMARY KEY,
  brand  TEXT NOT NULL,
  name   TEXT NOT NULL,
  UNIQUE (brand, name)
);

CREATE TABLE IF NOT EXISTS vehicles (
  id           BIGSERIAL PRIMARY KEY,
  chassis_no   TEXT NOT NULL UNIQUE,
  model_id     INT NOT NULL REFERENCES models(id),
  showroom_id  INT NOT NULL REFERENCES showrooms(id),
  price_paise  BIGINT NOT NULL CHECK (price_paise > 0),   -- money as integer paise, never float
  status       TEXT NOT NULL DEFAULT 'IN_STOCK' CHECK (status IN ('IN_STOCK', 'BOOKED', 'SOLD')),
  received_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  version      INT NOT NULL DEFAULT 0                      -- for optimistic locking (Day 10)
);
CREATE INDEX IF NOT EXISTS vehicles_showroom_status_idx ON vehicles (showroom_id, status);

CREATE TABLE IF NOT EXISTS bookings (
  id            BIGSERIAL PRIMARY KEY,
  vehicle_id    BIGINT NOT NULL REFERENCES vehicles(id),
  customer_name TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'CANCELLED', 'COMPLETED')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- No double booking: at most one ACTIVE booking per vehicle (partial unique index, as in your project).
CREATE UNIQUE INDEX IF NOT EXISTS one_active_booking_per_vehicle ON bookings (vehicle_id) WHERE status = 'ACTIVE';

CREATE TABLE IF NOT EXISTS sales (
  id           BIGSERIAL PRIMARY KEY,
  vehicle_id   BIGINT REFERENCES vehicles(id),
  showroom     TEXT NOT NULL,
  model        TEXT NOT NULL,
  price_paise  BIGINT NOT NULL,
  sold_at      TIMESTAMPTZ NOT NULL
);

-- Raw import target for the Day 3 streams lab (COPY ... FROM STDIN).
CREATE TABLE IF NOT EXISTS sales_import (
  id           BIGINT PRIMARY KEY,
  showroom     TEXT NOT NULL,
  model        TEXT NOT NULL,
  price_paise  BIGINT NOT NULL,
  sold_at      TIMESTAMPTZ NOT NULL
);

INSERT INTO showrooms (name, city, brand_scope) VALUES
  ('Bajaj Indiranagar', 'Bengaluru', 'bajaj_only'),
  ('MultiMoto Koramangala', 'Bengaluru', 'multi')
ON CONFLICT DO NOTHING;

INSERT INTO models (brand, name) VALUES
  ('Bajaj', 'Pulsar 150'), ('Bajaj', 'Pulsar NS200'), ('Bajaj', 'Dominar 400'), ('Bajaj', 'Chetak EV'),
  ('KTM', 'Duke 390'), ('Triumph', 'Speed 400'), ('TVS', 'Apache RTR 160')
ON CONFLICT DO NOTHING;
