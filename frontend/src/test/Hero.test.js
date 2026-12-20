import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";

// CRA's Jest resolver cannot load React Router 7's package exports.
jest.mock("react-router-dom", () => ({
  Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
}), { virtual: true });

test("shows the hero image and signup link", () => {
  render(<Hero />);
  expect(screen.getByAltText("Hero img")).toHaveAttribute(
    "src", "media/images/homeHero.png"
  );
  expect(screen.getByRole("link", { name: "Sign up for free" })).toHaveAttribute(
    "href", "/signup"
  );
});
