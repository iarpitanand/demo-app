// Wrong loop: i is never incremented, so this runs forever
let i = 0;
while (i < 5) {
  console.log("Stuck at:", i);
  // missing: i++
  // test it
}
