import Link from 'next/link';

export const metadata = {
  title: 'OOPS — Object-Oriented Programming (Java)'
};

export default function OopsPage() {
  return (
    <main className="max-w-4xl mx-auto py-24 px-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold">Object-Oriented Programming (OOP) in Java</h1>
        <p className="mt-3 text-slate-600">A paradigm that organizes software design around objects—real-world entities that contain both data and behavior—rather than just functions and logic. It simplifies complex software development by making code modular, reusable, and easier to maintain.</p>
      </div>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Core Concepts: The Building Blocks</h2>
        <p className="text-slate-700">Java uses two fundamental components to implement OOP:</p>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Class:</strong> A blueprint or template used to create objects. For example, a <em>Car</em> class defines general properties like "color" and "speed".</li>
          <li className="mt-2"><strong>Object:</strong> A specific instance of a class. For instance, a "Red Tesla" is a real object created from the Car blueprint.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">The 4 Pillars of OOP</h2>

        <div className="mt-3">
          <h3 className="font-semibold">Encapsulation</h3>
          <p className="text-slate-700">Bundles data (variables) and methods (code) into a single unit (class). Restricts direct access to data by using private variables and public getter/setter methods to protect it.</p>
        </div>

        <div className="mt-3">
          <h3 className="font-semibold">Inheritance</h3>
          <p className="text-slate-700">Allows one class (child/subclass) to acquire the properties and methods of another (parent/superclass) using the <code>extends</code> keyword. Promotes code reusability by letting you build new classes based on existing ones.</p>
        </div>

        <div className="mt-3">
          <h3 className="font-semibold">Polymorphism</h3>
          <p className="text-slate-700">Meaning "many forms," it allows a single action to behave differently depending on the object.</p>
          <ul className="list-disc list-inside mt-2 text-slate-700">
            <li><strong>Method Overloading:</strong> Same method name with different parameters (compile-time).</li>
            <li className="mt-1"><strong>Method Overriding:</strong> A child class providing its own specific version of a method inherited from a parent (runtime).</li>
          </ul>
        </div>

        <div className="mt-3">
          <h3 className="font-semibold">Abstraction</h3>
          <p className="text-slate-700">Hides complex internal details and shows only essential features to the user. Implemented using Abstract Classes and Interfaces. Example: interacting with a coffee machine via its buttons without needing to understand internal heating mechanics.</p>
        </div>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Additional Key Concepts</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Association:</strong> Defines a relationship where objects of different classes connect to each other.</li>
          <li className="mt-1"><strong>Aggregation:</strong> A "has-a" relationship where objects can exist independently (e.g., a Company has Employees).</li>
          <li className="mt-1"><strong>Composition:</strong> A stronger "has-a" relationship where the child object cannot exist without the parent (e.g., a House and its Rooms).</li>
        </ul>
      </section>

      <div className="mt-8">
        <Link href="/" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">Back</Link>
      </div>
    </main>
  );
}
