import React from "react";

export default function Logo({ small }) {
  return (
    <h1 className={small ? "logo small" : "logo"} aria-label="QuickFire">
      <span>Quick<b>Fire</b></span>
    </h1>
  );
}
