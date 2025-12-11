# Automation Challenge (Playwright + TypeScript)

This project was built using **Playwright** + **TypeScript**, following the requested requirements.

## ✅ What is implemented

- Page Object Model (POM) to separate pages and locators
- Test data stored separately in a JSON file
- Execution parameters (URL) stored in environment file (`.env.local`)
- TypeScript + Playwright basic setup
- Ready to run via CLI and generate HTML report
- Utility functions for configuration management

---

## 🔧 Installation

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Install Dependencies

```bash
npm install
npx playwright install
```

---

## ⚙️ Configuration

### Environment Setup

1. Create a `.env.local` file in the root directory:

```bash
HOMEPAGE_URL=https://app.simplenight.com/
```

### Test Data

Test data is configured in `test-data.json`. You can modify the search parameters:

```json
{
  "hotelSearch": {
    "destination": "Miami",
    "startDate": "2026-05-20",
    "endDate": "2026-05-22",
    "adults": 1,
    "children": 1,
    "minRating": 9,
    "minPrice": 200,
    "maxPrice": 800
  }
}
```

---

## 🚀 Execution

### Run Tests

```bash
# Run all tests
npm test

# Run tests in headed mode (visible browser)
npx playwright test --headed

# Run tests in debug mode
npx playwright test --debug

# Run specific test file
npx playwright test tests/HotelSeachTests.spec.ts
```

### Generate Reports

```bash
# Generate and open HTML report
npx playwright show-report

# Run tests and automatically open report
npm run test:report
```

### Available Scripts

```bash
npm test          # Run tests
npm run test:headed   # Run tests with visible browser
npm run test:report   # Run tests and show report
```

---

## 📁 Project Structure

```
sn-automation/
├── pages/              # Page Object Model classes
│   ├── HomePage.ts
│   ├── SearchResultsPage.ts
│   ├── MapViewPage.ts
│   └── HotelCardPage.ts
├── tests/              # Test files
│   └── HotelSeachTests.spec.ts
├── utils/              # Utility functions
│   └── config.ts
├── test-data.json      # Test data configuration
├── .env.local          # Environment variables
├── playwright.config.ts # Playwright configuration
└── README.md
```

---

## 🔍 Test Flow

The automated test performs the following actions:

1. Navigate to the homepage
2. Fill destination (Miami)
3. Select check-in and check-out dates
4. Configure guest count (adults + children)
5. Perform search
6. Wait for results to load
7. Switch to map view
8. Apply rating filter (9+)
9. Configure price range filter
10. Adjust map zoom level
11. Click on a hotel marker
12. Verify hotel card details
13. Validate price bounds and rating

---

## 🛠️ Additional Setup

### Browser Configuration

The project is configured to run on:
- Chromium (default)
- Firefox
- WebKit (Safari)

To run on specific browsers:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Debugging

For debugging failed tests:

```bash
# Run with trace viewer
npx playwright test --trace on

# Open trace viewer
npx playwright show-trace trace.zip
```

### CI/CD Integration

For continuous integration, use:

```bash
npx playwright test --reporter=junit
```
