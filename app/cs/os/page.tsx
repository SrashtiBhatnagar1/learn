import Link from 'next/link';

export const metadata = {
  title: 'OS — Operating Systems'
};

export default function OsPage() {
  return (
    <main className="max-w-4xl mx-auto py-24 px-6">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold">Operating Systems (OS)</h1>
        <p className="mt-3 text-slate-600">An operating system (OS) is essential system software that manages computer hardware, software resources, and provides common services for computer programs. It acts as an intermediary between users and hardware, handling tasks like process management, memory allocation, file systems, and device control. Major examples include Android, Windows, macOS, iOS, and Linux.</p>
      </div>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Key Components and Functions</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Kernel:</strong> The core component that controls hardware interaction and manages system resources, such as memory and processes.</li>
          <li className="mt-2"><strong>Shell:</strong> The interface that allows users to interact with the kernel, often through a Command Line Interface (CLI) or Graphical User Interface (GUI).</li>
          <li className="mt-2"><strong>Resource Management:</strong> The OS manages CPU scheduling, memory, file storage, and I/O devices to ensure efficiency.</li>
          <li className="mt-2"><strong>Security & Networking:</strong> It protects files from unauthorized access and manages network connections.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Primary Types of Operating Systems</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Desktop OS:</strong> Designed for PCs and laptops, such as Windows 11, macOS, and Linux.</li>
          <li className="mt-2"><strong>Mobile OS:</strong> Optimized for smartphones and tablets, notably Android and iOS.</li>
          <li className="mt-2"><strong>Server OS:</strong> Optimized for managing networks, data, and applications on servers, often utilizing Linux distributions or Windows Server.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Primary Goals</h2>
        <p className="text-slate-700">The primary goals of an operating system (OS) are to provide an easy to use and convenient environment for executing user programs.</p>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>User Convenience:</strong> Provide a user-friendly interface and simplify system interaction.</li>
          <li className="mt-2"><strong>Program Execution:</strong> Facilitate execution of user programs by providing necessary services.</li>
          <li className="mt-2"><strong>Resource Management:</strong> Manage and allocate CPU, memory, disk storage and I/O devices.</li>
          <li className="mt-2"><strong>Security:</strong> Protect the system and user data from unauthorized access.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Secondary Goals</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Efficient Resource Utilization:</strong> Maximize performance and utilization of CPU, memory and I/O devices.</li>
          <li className="mt-2"><strong>Reliability:</strong> Be robust and able to handle errors, ensuring continuous operation and ease of debugging.</li>
        </ul>
      </section>

      <section className="mb-6">
        <h2 className="text-xl font-semibold mb-2">List of Common Operating Systems</h2>
        <ul className="list-disc list-inside mt-2 text-slate-700">
          <li><strong>Windows OS:</strong> Developed by Microsoft. Used in personal computing, business, and gaming.</li>
          <li className="mt-2"><strong>macOS:</strong> Developed by Apple. Used for creative industries and professional environments.</li>
          <li className="mt-2"><strong>Linux:</strong> Developed by Linus Torvalds and maintained by the open-source community. Used in servers, data centers, and development.</li>
          <li className="mt-2"><strong>Unix:</strong> Originally developed at AT&T Bell Labs; used in servers, workstations, and research environments.</li>
        </ul>
      </section>

      <div className="mt-8">
        <Link href="/" className="text-sm px-3 py-2 rounded-md bg-gradient-to-r from-accent to-accent2 text-white">Back</Link>
      </div>
    </main>
  );
}
