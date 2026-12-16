export const dimensions = [
  ["E", "I"],
  ["A", "G"],
  ["L", "H"],
  ["S", "P"],
];

export const traitLabels = {
  E: "Social",
  R: "Reserved",
  A: "Adventurous",
  G: "Grounded",
  L: "Logical",
  H: "Heart-led",
  S: "Structured",
  P: "Spontaneous",
};

// Quiz answers and existing result links use I for the reserved dimension.
export function displayResultCode(code) {
  return code.replace(/^I/, "R");
}

export function storedResultCode(code) {
  return code.replace(/^R/, "I");
}
