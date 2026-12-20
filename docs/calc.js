function add(a, b) {
  return a + b;
}

function sub(a, b) {
  // W239H-COMMIT-MARKER: operand guard discussion anchor
  return a - b;
}

module.exports = { add, sub };
