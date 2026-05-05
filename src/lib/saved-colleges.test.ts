import test from "node:test";
import assert from "node:assert/strict";
import { toggleSavedCollege } from "./saved-colleges";
import { CollegeListItem } from "@/types/college";

const sampleCollege: CollegeListItem = {
  id: 1,
  name: "ABC Institute",
  location: "New Delhi",
  feesRange: "Rs 2,00,000 / year",
  rating: 4.3,
  ranking: "High",
  examsAccepted: ["engineering"],
  placementPercentage: 88
};

test("toggleSavedCollege adds when not present", () => {
  const updated = toggleSavedCollege([], sampleCollege);
  assert.equal(updated.length, 1);
  assert.equal(updated[0].id, 1);
});

test("toggleSavedCollege removes when already saved", () => {
  const updated = toggleSavedCollege([sampleCollege], sampleCollege);
  assert.equal(updated.length, 0);
});
