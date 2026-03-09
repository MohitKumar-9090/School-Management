import React from "react";
import { Link } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import Button from "../components/Button";

export default function NotFound() {
  return (
    <AppLayout>
      <div className="not-found">
        <h1>404</h1>
        <p>The page you are looking for does not exist.</p>
        <Button>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </AppLayout>
  );
}

