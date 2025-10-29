# LynqIQ - The Smart Business Mirror

LynqIQ is a browser-based, offline-first business analytics dashboard for F-commerce entrepreneurs and small online sellers. It helps you transform raw sales and expense data into meaningful insights, without compromising your privacy.

## Features

- **Offline-first:** Works entirely in your browser, no internet connection needed for core analytics.
- **Privacy-respecting:** Your data stays on your device. No data is sent to any server unless you opt-in for cloud sync.
- **Data Upload:** Upload your sales and expense data from CSV or Excel files.
- **Instant Analytics:** Get instant insights into your business performance, including:
  - Total Revenue
  - Net Profit
  - ROI (Return on Investment)
  - Expense Breakdown
  - Product Performance (Best/Worst Sellers)
  - Anomaly Detection
- **AI Assistant (Optional):** Connect your own AI API key (Gemini, OpenAI, or Claude) to unlock advanced features:
  - **Ask My Business:** Chat with an AI assistant to get insights and suggestions about your business.
  - **Forecasts & Growth Suggestions:** Get AI-powered forecasts and growth suggestions.
  - **Fraud Detection:** Detect potential fraudulent activities in your sales data.

## Tech Stack

- **Frontend:** [Next.js](https://nextjs.org/) + [Tailwind CSS](https://tailwindcss.com/)
- **Analytics Engine:** [Danfo.js](https://danfo.jsdata.org/)
- **Database & Auth (Optional):** [Supabase](https://supabase.com/)
- **Storage:** [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)
- **Visualization:** [Recharts](https://recharts.org/)
- **AI Integration:** [Gemini Pro](https://ai.google.dev/)

## Getting Started

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/lynqiq-app.git
   ```

2. **Install dependencies:**

   ```bash
   cd lynqiq-app
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**

   Open [http://localhost:3000](http://localhost:3000) to see the application.

## How to Use

1. **Upload your data:**

   - Click the "Upload Data" button on the dashboard.
   - Select a CSV or Excel file containing your sales and expense data.
   - The file should have the following columns: `Date`, `Product`, `Revenue`, `Expense`.

2. **View your analytics:**

   - The dashboard will automatically update with the latest analytics from your data.

3. **Use the AI Assistant (Optional):**

   - Go to the "Ask My Business" page.
   - Enter your AI API key in the input field.
   - Start chatting with the AI assistant to get insights and suggestions about your business.

## Project Structure

- `app/`: Contains the main application pages.
- `components/`: Contains the reusable React components.
- `lib/`: Contains the utility functions and database schema.
- `public/`: Contains the static assets, including example data files.