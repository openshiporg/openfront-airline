![openfront-airline](https://github.com/user-attachments/assets/332e31e3-1511-4f1d-9e51-759c5dc9c35d)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fopenshiporg%2Fopenfront-airline&env=DATABASE_URL%2CSESSION_SECRET%2CS3_BUCKET_NAME%2CS3_REGION%2CS3_ACCESS_KEY_ID%2CS3_SECRET_ACCESS_KEY)

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/openfront-airline)

Openfront Airline is a self-hostable airline retailing and passenger-service application. Customers can explore flight options and manage bookings, while airline teams manage network schedules, dated flights, inventory, offers, passengers, departures, payments, and disruption recovery.

**Documentation:** [docs.openship.org/docs/openfront/airline](https://docs.openship.org/docs/openfront/airline)

## Demo

| | |
|---|---|
| **Storefront** | [airline.openship.org](https://airline.openship.org) |
| **Dashboard** | [airline.openship.org/dashboard](https://airline.openship.org/dashboard) |
| **User** | `airline@openship.org` |
| **Password** | `PAAi3pjJKNnIdcRWD8FFB_0v` |

[Learn more →](https://openship.org/products/openfront-airline)

[Documentation →](https://docs.openship.org/docs/openfront/airline/)

## Setup

1. Set `DATABASE_URL`, `SESSION_SECRET`, `S3_BUCKET_NAME`, `S3_REGION`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` (and `S3_ENDPOINT` for non-AWS storage).
2. Apply the migrations with `npm run migrate`, then start with `npm run build && npm start`.
3. Open `/dashboard`, create the first operator, and follow carrier onboarding. The "Full starter network" template loads a working carrier with routes, daily flights and a storefront.
4. Take card payments: on **Payment providers**, add a Stripe secret key (`sk_live_…` for real charges; Stripe's own `sk_test_…` key runs the same code with test cards).

[Learn more →](https://openship.org/products/openfront-airline)

[Documentation →](https://docs.openship.org/docs/openfront/airline/)

## The Openfront Ecosystem

Every Openfront is open source and self-hostable. Each one has its own live site.

| Product | For | Repository | Live site | Docs |
|---|---|---|---|---|
| Openfront E-commerce | Online store: catalog, checkout, orders, fulfillment | [openfront](https://github.com/openshiporg/openfront) | [e-commerce.openship.org](https://e-commerce.openship.org) | [Docs](https://docs.openship.org/docs/openfront/ecommerce) |
| Openfront Restaurant | Online ordering, POS and kitchen display | [openfront-restaurant](https://github.com/openshiporg/openfront-restaurant) | [restaurant.openship.org](https://restaurant.openship.org) | [Docs](https://docs.openship.org/docs/openfront/restaurant) |
| Openfront Grocery | Grocery ordering, lots, expiry and pickup | [openfront-grocery](https://github.com/openshiporg/openfront-grocery) | [grocery.openship.org](https://grocery.openship.org) | [Docs](https://docs.openship.org/docs/openfront/grocery) |
| Openfront Gym | Memberships, classes, check-in and billing | [openfront-gym](https://github.com/openshiporg/openfront-gym) | [gym.openship.org](https://gym.openship.org) | [Docs](https://docs.openship.org/docs/openfront/gym) |
| Openfront Hotel | Reservations, front desk, housekeeping, folios | [openfront-hotel](https://github.com/openshiporg/openfront-hotel) | [hotel.openship.org](https://hotel.openship.org) | [Docs](https://docs.openship.org/docs/openfront/hotel) |
| Openfront Rental | Short-term rental bookings and calendars | [openfront-rental](https://github.com/openshiporg/openfront-rental) | [rental.openship.org](https://rental.openship.org) | [Docs](https://docs.openship.org/docs/openfront/rental) |
| Openfront Salon | Appointments, stylists and services | [openfront-salon](https://github.com/openshiporg/openfront-salon) | [salon.openship.org](https://salon.openship.org) | [Docs](https://docs.openship.org/docs/openfront/salon) |
| Openfront Barbershop | Bookings, walk-ins and barbers | [openfront-barbershop](https://github.com/openshiporg/openfront-barbershop) | [barbershop.openship.org](https://barbershop.openship.org) | [Docs](https://docs.openship.org/docs/openfront/barbershop) |
| Openfront Coffee Shop | Café ordering and counter POS | [openfront-coffeeshop](https://github.com/openshiporg/openfront-coffeeshop) | [coffee-shop.openship.org](https://coffee-shop.openship.org) | [Docs](https://docs.openship.org/docs/openfront/coffee-shop) |
| Openfront Real Estate | Listings, showings and transactions | [openfront-realestate](https://github.com/openshiporg/openfront-realestate) | [real-estate.openship.org](https://real-estate.openship.org) | [Docs](https://docs.openship.org/docs/openfront/real-estate) |
| Openfront Dealership | Inventory, test drives, deals and service | [openfront-dealership](https://github.com/openshiporg/openfront-dealership) | [dealership.openship.org](https://dealership.openship.org) | [Docs](https://docs.openship.org/docs/openfront/dealership) |
| Openfront Vape | Age-gated retail with compliance controls | [openfront-vape](https://github.com/openshiporg/openfront-vape) | [vape.openship.org](https://vape.openship.org) | [Docs](https://docs.openship.org/docs/openfront/vape) |
| Openfront Convenience | Convenience store POS and inventory | [openfront-convenience](https://github.com/openshiporg/openfront-convenience) | [convenience.openship.org](https://convenience.openship.org) | [Docs](https://docs.openship.org/docs/openfront/convenience) |
| Openfront Collectibles | Graded items, consignment and provenance | [openfront-collectibles](https://github.com/openshiporg/openfront-collectibles) | [collectibles.openship.org](https://collectibles.openship.org) | [Docs](https://docs.openship.org/docs/openfront/collectibles) |
| Openfront Cannabis | Dispensary menu, packages and recalls | [openfront-cannabis](https://github.com/openshiporg/openfront-cannabis) | [cannabis.openship.org](https://cannabis.openship.org) | [Docs](https://docs.openship.org/docs/openfront/cannabis) |
| Openfront Pharmacy | Prescriptions, inventory lots and pickup | [openfront-pharmacy](https://github.com/openshiporg/openfront-pharmacy) | [pharmacy.openship.org](https://pharmacy.openship.org) | [Docs](https://docs.openship.org/docs/openfront/pharmacy) |
| Openfront Med Spa | Treatments, consents and memberships | [openfront-medspa](https://github.com/openshiporg/openfront-medspa) | [medspa.openship.org](https://medspa.openship.org) | [Docs](https://docs.openship.org/docs/openfront/medspa) |
| Openfront Construction | Projects, bids, change orders and crews | [openfront-construction](https://github.com/openshiporg/openfront-construction) | [construction.openship.org](https://construction.openship.org) | [Docs](https://docs.openship.org/docs/openfront/construction) |
| Openfront Law Firm | Matters, intake, time and billing | [openfront-law-firm](https://github.com/openshiporg/openfront-law-firm) | [law-firm.openship.org](https://law-firm.openship.org) | [Docs](https://docs.openship.org/docs/openfront/law-firm) |
| Openfront Scheduling | Booking pages for appointment businesses | [openfront-scheduling](https://github.com/openshiporg/openfront-scheduling) | [scheduling.openship.org](https://scheduling.openship.org) | [Docs](https://docs.openship.org/docs/openfront/scheduling) |
| Openfront Social | Creator community and posts | [openfront-social](https://github.com/openshiporg/openfront-social) | [social.openship.org](https://social.openship.org) | [Docs](https://docs.openship.org/docs/openfront/social) |
| Openfront Rideshare | Rides, drivers and dispatch | [openfront-rideshare](https://github.com/openshiporg/openfront-rideshare) | [rideshare.openship.org](https://rideshare.openship.org) | [Docs](https://docs.openship.org/docs/openfront/rideshare) |
| **Openfront Airline** (this repository) | Flights, booking and passenger operations | [openfront-airline](https://github.com/openshiporg/openfront-airline) | [airline.openship.org](https://airline.openship.org) | [Docs](https://docs.openship.org/docs/openfront/airline) |
| Openfront Hospital | Appointments, patients and care teams | [openfront-hospital](https://github.com/openshiporg/openfront-hospital) | [hospital.openship.org](https://hospital.openship.org) | [Docs](https://docs.openship.org/docs/openfront/hospital) |
| Openfront Sportsbook | Markets, bets and results | [openfront-sportsbook](https://github.com/openshiporg/openfront-sportsbook) | [sportsbook.openship.org](https://sportsbook.openship.org) | [Docs](https://docs.openship.org/docs/openfront/sportsbook) |
| Openfront Financial | Accounts, portfolios and advisory | [openfront-financial](https://github.com/openshiporg/openfront-financial) | [financial.openship.org](https://financial.openship.org) | [Docs](https://docs.openship.org/docs/openfront/financial) |
| Openfront Analytics | Privacy-friendly website analytics | [analytics](https://github.com/openshiporg/analytics) | [analytics.openship.org](https://analytics.openship.org) | [Docs](https://docs.openship.org/docs/openfront/analytics) |
| Openship | Order routing from sales channels to fulfillment | [openship](https://github.com/openshiporg/openship) | [os.openship.org](https://os.openship.org) | [Docs](https://docs.openship.org/docs/openship/ecommerce) |
| Marketplace | Shop across Openfront stores | [marketplace](https://github.com/openshiporg/marketplace) | [marketplace.openship.org](https://marketplace.openship.org) | [Docs](https://docs.openship.org/docs/openfront/marketplace) |

## Core Features

### Admin Dashboard
Manage settings, offers, disruptions, payments, bookings, store settings, departures, schedules, passengers, inventory, manifests through dedicated dashboard workspaces and permission-controlled data screens.

### Storefront
Public pages include flight discovery, `/manage-booking`, `/manage`, `/check-in`, and `/status`. Customer booking operations use a record locator together with a private access token.

### Offers, Inventory & Booking
Configure routes, schedules, dated flights, cabins, fare brands, rules, ancillaries, inventory buckets, and holds. Create offers and bookings with immutable booking lines.

### Passenger & Airport Operations
Maintain passengers, travel-document verification, tickets and coupons, seats, check-in, boarding passes, bags, manifests, boarding, and offloading.

### Servicing & Recovery
Record disruptions, reaccommodation, exchanges, refunds, and settlement evidence. The registered payment adapter is manual reconciliation, not a live card-acquiring or global distribution connection.

## Architecture

### Technology Stack
- **Frontend**: Next.js 16 with App Router and React 19.
- **Backend**: KeystoneJS 6 with a GraphQL API.
- **Database**: PostgreSQL with Prisma ORM.
- **Styling**: Tailwind CSS 4 and shared shadcn/ui components.
- **Authentication**: Password-based user accounts and session-based access with role capabilities.

### Application Structure
```text
openfront-airline/
├── app/                    # Public pages, dashboard routes, and HTTP endpoints
├── features/
│   ├── keystone/           # Backend models, access rules, and GraphQL workflows
│   ├── platform/           # Operator workspaces and onboarding
│   ├── storefront/         # Public application components and screens
│   └── dashboard/          # Authentication and shared dashboard shell
└── components/             # Shared UI components
```

### Data Models
The [model registry](features/keystone/models/index.ts) and [Prisma schema](schema.prisma) cover:

- Carriers, airports, stations, agents, routes, schedules, and flight instances.
- Cabins, inventory, fares, ancillaries, offers, holds, bookings, and journeys.
- Passengers, documents, tickets, coupons, seats, check-in, boarding, and baggage.
- Payments, reconciliation, exchanges, refunds, disruptions, provider records, credentials, and audit events.

## Getting Started

### Prerequisites
- Node.js 22, compatible with the [package requirements](package.json) and Next.js 16.
- A PostgreSQL database you can migrate.
- npm.

### Setup

1. **Clone and install dependencies:**
   ```bash
   git clone https://github.com/openshiporg/openfront-airline.git
   cd openfront-airline
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```

   Review the [example configuration](.env.example) and replace its placeholders. Keep only the local settings you need; do not copy production-mode or infrastructure examples unchanged.

   ```env
   DATABASE_URL=postgresql://user:password@host/database
   SESSION_SECRET=replace-with-a-new-private-random-secret
   ```

   Generate the session secret with `openssl rand -hex 32`; use the generated value, not the placeholder. Never commit `.env`.

   Review [runtime configuration](features/keystone/index.ts) for additional application settings before building or deploying. Configure enabled integrations separately; the two values above are not a complete production configuration.

   Production also requires configured object storage. Set `S3_BUCKET_NAME`, `S3_REGION`, `S3_ACCESS_KEY_ID`, and `S3_SECRET_ACCESS_KEY`, and supply the S3-compatible endpoint described in the source. Review mail and application-specific security settings there as well.

3. **Start development server:**
   ```bash
   npm run dev
   ```

   The development script prepares the backend schema, applies checked-in migrations, and starts Next.js.

4. **Access the application:**
   Open the URL `npm run dev` prints, then use these paths:

   - **Public application**: `/`
   - **Admin dashboard**: `/dashboard`
   - **GraphQL API**: `/api/graphql`

5. **Create your first admin user:**
   Use `/dashboard/init` only when initial operator setup is enabled, as defined in [the Keystone configuration](features/keystone/index.ts). Production setup is explicitly gated; disable initial setup again after creating the first carrier administrator.

6. **Run application onboarding:**
   Complete carrier onboarding, review network and dated-flight inventory, and configure station authority, provider records, and customer sales settings before opening direct sales.

## Development Commands

- `npm run dev` - Prepare the backend schema, apply migrations, and start Next.js development.
- `npm run build` - Build the backend and Next.js for production; does not apply migrations.
- `npm start` - Validate production runtime requirements and start the web server.
- `npm run migrate:gen` - Create migration SQL, run the migration-safety check, then apply development migrations.
- `npm run migrate` - Apply checked-in Prisma migrations.
- `npm run lint` - Run the repository's ESLint script.
- `npm run typecheck` - Run the configured TypeScript check.
- `npm run test` - Run the repository's configured test suite.

Use a disposable development database for migration generation. Review the script before running it against any existing data.

### Airline Provider Integration
The [payment registry](features/integrations/payment/index.ts) includes manual reconciliation only. The [airline commands](features/keystone/mutations/index.ts) cover booking, flight provisioning, departures, customer access, and disruptions. Configure specialist provider connections explicitly rather than treating ticket or payment records as external execution.

## Documentation

See the [Openfront Airline documentation](https://docs.openship.org/docs/openfront/airline/) for the application guide. The [backend models](features/keystone/models), [registered business workflows](features/keystone/mutations/index.ts), [access rules](features/keystone/access.ts), and [application routes](app) document the implementation in this repository.

## Security & Permissions

### Role-Based Access Control
- `canAccessDashboard` - Access dashboard.
- `canManageNetwork` - Manage network.
- `canManageInventory` - Manage inventory.
- `canManageBookings` - Manage bookings.
- `canManagePassengers` - Manage passengers.
- `canManageSecurePassengerData` - Manage secure passenger data.

### Security Features
- Session-based authentication for signed-in users.
- Backend list access and workflow authorization, rather than dashboard visibility alone.
- Carrier filters and current-permission checks scope operational data; station-scoped commands add local operating authority. Tenant ownership is immutable once assigned, and customer booking access is separate from operator authority.

Review the [access implementation](features/keystone/access.ts) and individual workflow checks before extending permissions.

## Platform Components

### Admin Platform (`/dashboard`)
- **Settings**: `/dashboard/platform/settings`.
- **Offers**: `/dashboard/platform/offers`.
- **Disruptions**: `/dashboard/platform/disruptions`.
- **Payments**: `/dashboard/platform/payments`.
- **Bookings**: `/dashboard/platform/bookings`.
- **Store Settings**: `/dashboard/platform/store-settings`.
- **Departures**: `/dashboard/platform/departures`.
- **Schedules**: `/dashboard/platform/schedules`.
- **Passengers**: `/dashboard/platform/passengers`.
- **Inventory**: `/dashboard/platform/inventory`.
- **Manifests**: `/dashboard/platform/manifests`.

### Storefront Experience
Public pages include flight discovery, `/manage-booking`, `/manage`, `/check-in`, and `/status`. Customer booking operations use a record locator together with a private access token.

Configure routes, schedules, dated flights, cabins, fare brands, rules, ancillaries, inventory buckets, and holds. Create offers and bookings with immutable booking lines.

## Deployment

### Production Deployment
The Vercel button imports this application's own repository. Provision PostgreSQL and configure the application's complete runtime requirements, storage, mail, and enabled providers before building. Importing the source does not configure these services or grant regulatory approval.

Build the application and apply checked-in migrations as a release step before starting the server. Back up existing data before migration.

```bash
npm run build
npm run migrate
npm start
```

The included [Railway configuration](railway.toml) defines this app's build and startup lifecycle. Provision services and secrets separately.

### Scaling Considerations
Hold reaping and unpaid-booking expiry run inside the web process. `npm start` validates production configuration before starting the web server.

## Contributing

Use the development commands above when preparing changes. Keep model changes and their migrations together, and describe workflow and permission changes in pull requests.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

## Support

- **Documentation**: [Openfront Airline guide](https://docs.openship.org/docs/openfront/airline/).
- **Issues**: [Report bugs and feature requests](https://github.com/openshiporg/openfront-airline/issues).
- **Product**: [Learn more about Openfront Airline](https://openship.org/products/openfront-airline).

---

Built with [Next.js](https://nextjs.org) and [KeystoneJS](https://keystonejs.com).
