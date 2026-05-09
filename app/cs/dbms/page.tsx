import Link from 'next/link';

export const metadata = {
  title: 'DBMS — Database Management Systems'
};

export default function DbmsPage() {
  return (
    <main className="max-w-4xl mx-auto py-24 px-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold">Database Management Systems (DBMS)</h1>
        <p className="mt-3 text-slate-600">A DBMS is software that enables users to create, manage, retrieve, and update data in a database efficiently. It acts as an interface between users/applications and the database, ensuring data security, integrity, and concurrent access while reducing data redundancy. Common examples include MySQL, PostgreSQL, Oracle, and MongoDB.</p>
      </div>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Key Functions of a DBMS</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Data Storage & Management:</strong> Manages large, structured, or unstructured data, removing the need for manual file handling.</li>
          <li className="mt-2"><strong>Data Manipulation:</strong> Supports creating, updating, deleting, and retrieving data, often using Structured Query Language (SQL).</li>
          <li className="mt-2"><strong>Security & Access Control:</strong> Restricts unauthorized access and ensures data privacy.</li>
          <li className="mt-2"><strong>Concurrency Control:</strong> Enables multiple users to access and manipulate data simultaneously without conflict.</li>
          <li className="mt-2"><strong>Backup & Recovery:</strong> Protects against data loss by providing automated backup solutions.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Types of DBMS</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Relational DBMS (RDBMS):</strong> Stores data in tables with rows and columns (e.g., MySQL, Oracle, PostgreSQL).</li>
          <li className="mt-2"><strong>NoSQL DBMS:</strong> Stores data in non-tabular forms like documents or key-value pairs (e.g., MongoDB, Cassandra, Redis).</li>
          <li className="mt-2"><strong>Hierarchical DBMS:</strong> Organizes data in a tree-like, parent-child structure.</li>
          <li className="mt-2"><strong>Network DBMS:</strong> Allows a graph structure for more complex relationships.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Why Use a DBMS?</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Reduced Redundancy:</strong> Minimizes duplicate data.</li>
          <li className="mt-2"><strong>Data Integrity:</strong> Ensures accuracy and consistency.</li>
          <li className="mt-2"><strong>Efficiency:</strong> Allows for rapid retrieval and manipulation of data.</li>
          <li className="mt-2"><strong>Multiple User Support:</strong> Facilitates simultaneous access to the same database.</li>
        </ul>
      </section>

      <div className="mt-8">
        <Link href="/" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">Back</Link>
      </div>
    </main>
  );
}
