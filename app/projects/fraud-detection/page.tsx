import Link from 'next/link';

export const metadata = {
  title: 'AI-Powered Fraud Detection Payment Gateway'
};

export default function FraudDetectionPage() {
  return (
    <main className="max-w-4xl mx-auto py-24 px-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">AI-Powered Fraud Detection Payment Gateway — Detailed Recruiter Explanation</h1>
        
        <p className="text-slate-700 mb-4">This project is a full-stack fintech-style payment gateway system that simulates how modern digital payment platforms process transactions securely while also detecting potentially fraudulent activity using machine learning.</p>
      </div>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Primary Goals</h2>
        <p className="text-slate-700 mb-2">The primary goal of the project was to combine:</p>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>secure payment infrastructure</li>
          <li>backend transaction processing</li>
          <li>authentication and wallet management</li>
          <li>real-time AI-based fraud detection</li>
        </ul>
        <p className="text-slate-700 mt-3">The system was designed using a microservice-inspired modular backend architecture with REST APIs and a React frontend dashboard.</p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Problem Statement</h2>
        <p className="text-slate-700 mb-2">Traditional payment systems often process transactions without intelligent fraud analysis at the application layer. Fraud detection is usually either:</p>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>rule-based</li>
          <li>delayed</li>
          <li>or handled externally</li>
        </ul>
        <p className="text-slate-700 mt-3">The goal was to build a payment gateway prototype that could:</p>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>securely authenticate users</li>
          <li>process wallet-based transactions</li>
          <li>maintain transaction history</li>
          <li>analyze transaction behavior in real time using machine learning to flag suspicious payments before completion</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">High-Level Architecture</h2>
        <p className="text-slate-700 mb-2">The system has 4 major layers:</p>
        <div className="space-y-2 text-slate-700">
          <p>Frontend (React.js)</p>
          <p className="ml-4">↓</p>
          <p>REST API Layer (Django REST Framework)</p>
          <p className="ml-4">↓</p>
          <p>Business Logic Layer (Authentication, Wallets, Payments, Fraud Engine)</p>
          <p className="ml-4">↓</p>
          <p>Database Layer (PostgreSQL/MySQL + MongoDB)</p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Tech Stack Breakdown</h2>
        
        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">Backend</h3>
          <p className="text-slate-700 mt-1">Python, Django REST Framework, JWT Authentication, Machine Learning Models</p>
          <p className="text-slate-600 text-sm mt-1">Purpose: API development, authentication, transaction processing, fraud prediction, business logic</p>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">Frontend</h3>
          <p className="text-slate-700 mt-1">React</p>
          <p className="text-slate-600 text-sm mt-1">Purpose: user dashboard, payment forms, transaction history, fraud alerts, wallet interface</p>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">PostgreSQL/MySQL</h3>
          <p className="text-slate-700 mt-1">Used for: user accounts, wallets, balances, transactions, authentication data</p>
          <p className="text-slate-600 text-sm mt-1">Reason: Relational databases are ideal for financial consistency and transactional integrity</p>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">MongoDB</h3>
          <p className="text-slate-700 mt-1">Used for: fraud analysis logs, ML prediction metadata, transaction behavioral patterns, semi-structured monitoring data</p>
          <p className="text-slate-600 text-sm mt-1">Reason: Fraud analytics data is often dynamic and unstructured, making MongoDB more flexible</p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Core Features</h2>

        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">1. JWT Authentication System</h3>
          <p className="text-slate-700 mt-1">Implemented secure authentication using JSON Web Tokens. User logs in with email + password, backend verifies credentials, and if valid, generates access and refresh tokens.</p>
          <p className="text-slate-600 text-sm mt-2">Why JWT: enables stateless authentication, secure API communication, scalability, and sessionless architecture. Every protected API validates token authenticity.</p>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">2. Wallet Management System</h3>
          <p className="text-slate-700 mt-1">Each user has a digital wallet. Users can check balance, add funds, transfer money, view wallet activity, and track transaction history.</p>
          <p className="text-slate-600 text-sm mt-2">Wallet schema: id, user_id, balance, created_at, updated_at</p>
        </div>

        <div className="mb-4">
          <h3 className="font-semibold text-slate-900">3. Payment Processing Engine</h3>
          <p className="text-slate-700 mt-1">Core transaction layer. Example: User A sends ₹500 to User B through: authenticate user → validate JWT → check sender balance → run fraud detection → deduct sender balance → credit receiver balance → store transaction.</p>
          <p className="text-slate-600 text-sm mt-2">Transaction Atomicity: Used database transactions to ensure either BOTH debit and credit happen OR neither happens, preventing inconsistent balances.</p>
        </div>

        <div>
          <h3 className="font-semibold text-slate-900">4. Fraud Detection Module (Most Important)</h3>
          <p className="text-slate-700 mt-1">AI component that detects suspicious transactions before approval (unusually large transfers, abnormal frequency, unusual location/device behavior, suspicious spending patterns).</p>
          <p className="text-slate-600 text-sm mt-2"><strong>Model Used:</strong> Random Forest Classifier — chosen for handling classification well, resistance to overfitting, works well with tabular financial data, interpretable, and good accuracy-performance balance.</p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Fraud Detection Pipeline</h2>
        <div className="space-y-2 text-slate-700">
          <p><strong>Step 1:</strong> Transaction Features Extracted (amount, frequency, balance, time, device change, location change, failed attempts)</p>
          <p><strong>Step 2:</strong> Feature Vector Sent to ML Model</p>
          <p><strong>Step 3:</strong> Model Predicts (0 = genuine, 1 = fraudulent)</p>
          <p><strong>Step 4:</strong> Risk Scoring — calculates fraud probability; if above threshold, transaction blocked; otherwise approved</p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">SHAP Explainability Integration</h2>
        <p className="text-slate-700 mb-2">One of the strongest technical parts. Used SHAP (SHapley Additive exPlanations) to explain WHY the model marked a transaction as fraudulent.</p>
        <p className="text-slate-600 text-sm">Example: High amount (+40% risk), New device (+25% risk), Unusual time (+15% risk) — improving transparency, debugging, trustworthiness, and compliance-readiness.</p>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">REST API Design</h2>
        <p className="text-slate-700 mb-2">Used Django REST Framework. Example APIs:</p>
        <ul className="text-slate-700 space-y-1">
          <li><strong>Authentication:</strong> POST /api/register, POST /api/login, POST /api/refresh</li>
          <li><strong>Wallet:</strong> GET /api/wallet, POST /api/wallet/add-money</li>
          <li><strong>Payment:</strong> POST /api/payment/transfer, GET /api/payment/history</li>
          <li><strong>Fraud:</strong> POST /api/fraud/analyze, GET /api/fraud/report</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Security Features</h2>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li><strong>Password Hashing:</strong> Passwords hashed before storage, never in plaintext</li>
          <li><strong>JWT-Based Protected APIs:</strong> Unauthorized users cannot access protected endpoints</li>
          <li><strong>Input Validation:</strong> Protected against invalid payloads, malformed requests, negative transfers, empty transactions</li>
          <li><strong>SQL Injection Protection:</strong> Handled automatically using Django ORM parameterized queries</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Scalability Considerations</h2>
        <p className="text-slate-700 mb-2">Architecture designed to be extendable. Possible future improvements:</p>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          <li>Kafka/RabbitMQ event queues</li>
          <li>Real-time streaming fraud analysis</li>
          <li>Microservices</li>
          <li>Redis caching</li>
          <li>Docker/Kubernetes deployment</li>
          <li>Rate limiting</li>
          <li>Multi-factor authentication</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-3">Challenges Solved</h2>
        <ul className="list-disc list-inside text-slate-700 space-y-2">
          <li><strong>Secure Financial Transactions:</strong> Handled transaction consistency and validation carefully</li>
          <li><strong>Fraud Prediction Accuracy:</strong> Balanced false positives vs false negatives (critical in fintech)</li>
          <li><strong>Explainable AI:</strong> Integrated SHAP to make fraud predictions interpretable</li>
          <li><strong>Backend + ML Integration:</strong> Connected ML pipeline directly with live transaction processing APIs</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">Why This Project Is Strong for Recruiters</h2>
        <div className="space-y-3 text-slate-700">
          <div>
            <p className="font-semibold">Full Stack Skills:</p>
            <p className="text-sm ml-4">frontend, backend, APIs, databases, authentication</p>
          </div>
          <div>
            <p className="font-semibold">Machine Learning Integration:</p>
            <p className="text-sm ml-4">Not just standalone ML notebook — actually integrated AI into production-style backend flow</p>
          </div>
          <div>
            <p className="font-semibold">System Design Thinking:</p>
            <p className="text-sm ml-4">Shows understanding of transaction systems, financial consistency, scalability, security, modular architecture</p>
          </div>
          <div>
            <p className="font-semibold">Real-World Relevance:</p>
            <p className="text-sm ml-4">Fintech + AI + cybersecurity is high-demand; aligns with payment gateways, banking systems, fraud detection platforms, digital wallets, AI security systems</p>
          </div>
        </div>
      </section>

      <section className="mb-8 p-4 bg-gray-100 rounded-lg">
        <p className="text-slate-900 font-semibold italic">"Built a full-stack AI-powered payment gateway system with secure JWT-based authentication, wallet management, real-time transaction processing, and ML-driven fraud detection using Random Forest and SHAP explainability."</p>
      </section>

      <div className="mt-8">
        <Link href="/" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">Back</Link>
      </div>
    </main>
  );
}
