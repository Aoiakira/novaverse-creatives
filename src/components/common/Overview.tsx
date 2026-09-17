import "./Overview.css";

import React from "react";

interface Props {
  title: string;
  text: React.ReactNode;
}

export default function Overview({ title, text }: Props) {
  return (
    <section className="overview-block">

      <span className="overview-label">
        Overview
      </span>

      <h3>{title}</h3>

      <div className="overview-text">{text}</div>

    </section>
  );
}