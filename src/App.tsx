import React from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { CalendarView } from "./components/CalendarView";
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <div className="app-root">
        <header className="app-header">
          <h1 className="brand">Calendar Events</h1>
          <p className="subtitle">
            A simple calendar app to visualize events and data by date.
          </p>
        </header>
        <main className="app-main">
          <CalendarView />
        </main>
      </div>
    </Provider>
  );
}

export default App;
