import { it, expect } from "vitest";
import { languages } from "../src/locales";
it("covers title keys", () =>
  expect(Object.keys(languages.bg)).toEqual(Object.keys(languages.en)));
