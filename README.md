
# InsightFlow – Business Analytics Dashboard

InsightFlow is a responsive business analytics dashboard built with React, TypeScript and Tailwind CSS. It provides an interactive interface for monitoring business performance, managing customers and products, reviewing transactions and exporting reports.

## Features

- Interactive business dashboard
- Revenue and sales analytics with charts
- Customer management with CRUD operations
- Product and inventory management
- Transaction search, filtering and sorting
- Pagination for data tables
- CSV export for transactions and reports
- Reports with date-range filters
- Settings management with browser persistence
- Dark mode
- Responsive dashboard layout
- LocalStorage persistence for selected application data

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zustand
- Recharts
- Axios
- React Hook Form
- Zod
- Lucide React

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd insightflow
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Project Structure

```text
src/
├── components/
├── data/
├── layouts/
├── pages/
├── store/
├── App.tsx
├── index.css
└── main.tsx
```

## Application Pages

| Page | Description |
|---|---|
| Dashboard | Business overview and key metrics |
| Analytics | Revenue and performance charts |
| Customers | Customer management |
| Transactions | Transaction management |
| Products | Product and inventory management |
| Reports | Business reports and CSV export |
| Settings | Profile and application preferences |

## Data and Persistence

This portfolio version uses sample analytics data for demonstration. Customer, product, theme and settings data use browser-side persistence where implemented.

It does not currently use a production backend or live business data.

## Future Improvements

- Backend API integration
- Authentication and authorization
- Real-time analytics
- Database integration
- Advanced report generation
- Role-based access control

## Author

Ravi

Frontend / MERN Stack Developer
