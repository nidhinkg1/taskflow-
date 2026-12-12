import TaskApp from "@/components/TaskApp";

export default function HomePage() {
  return (
    <main className="page-container">
      <div className="app-wrapper">
        <header className="app-header">
          <h1 className="app-title">TaskFlow</h1>
          <p className="app-subtitle">
            Organize your daily tasks simply and clearly.
          </p>
        </header>

        <TaskApp />
      </div>
    </main>
  );
}
