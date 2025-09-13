import { useState } from "react";
import "./App.css";
import Card from "./components/Card";
import Button from "./components/Button";
import UserProfile from "./components/UserProfile";

function App() {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-xl font-bold">Cards</h2>
      <Card title="Student A" description="Debator" />
      <Card title="Student B" description="Sportsman" />
      <Card title="Student C" description="Topper" />

      <h2 className="text-xl font-bold">User Profiles</h2>
      <div className="flex gap-4">
        <UserProfile name="Ilyas" age="17" />
        <UserProfile name="Humayon" age="20" />
        <UserProfile name="Kashif" age="18" />
      </div>

      <h2 className="text-xl font-bold">Button</h2>
      <Button text="Blue" color="blue" textColor="white" />
      <Button text="Green" color="green" textColor="yellow" />
      <Button text="Yellow" color="yellow" textColor="black" />
    </div>
  );
}

export default App;
