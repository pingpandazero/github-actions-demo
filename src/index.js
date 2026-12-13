function subtract(a,b) {
  return a - b;
}

module.exports{subtract};

if (require.main === module) {
  console.log(subtract());
  console.log("5-1 =", subtract(5, 1));
}
