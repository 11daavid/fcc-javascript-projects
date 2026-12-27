/**
 * freeCodeCamp - Cash Register
 * Given a purchase price, cash paid, and the cash-in-drawer (cid),
 * works out the change due and whether the drawer can cover it.
 *
 * Returns { status, change } where status is one of:
 *  - "INSUFFICIENT_FUNDS": drawer has less than the change due,
 *    or exact change can't be made from what's available
 *  - "CLOSED": drawer total equals the change due exactly
 *              (change returned is the whole drawer, untouched)
 *  - "OPEN": drawer has enough and exact change can be made
 *            (change returned sorted highest to lowest denomination)
 */
function checkCashRegister(price, cash, cid) {

  // work in cents (integers) from the start, to avoid floating-point
  // rounding errors when repeatedly subtracting decimals like 0.1 or 0.25
  price = Math.round(price * 100);
  cash = Math.round(cash * 100);
  for (let i = 0; i < cid.length; i++) {
    cid[i][1] *= 100;
  }

  let status;
  let changeDue = cash - price;

  let cidtotal = 0;
  for (let i = 0; i < cid.length; i++) {
    cidtotal += cid[i][1];
  }
  cidtotal = Math.floor(cidtotal * 100) / 100;
  console.log(cidtotal + ' = cidtotal');
  console.log('change due = ' + changeDue);

  if (cidtotal < changeDue) {        // status code
    status = "INSUFFICIENT_FUNDS";
  } else if (cidtotal === changeDue) {
    status = "CLOSED";
  } else if (cidtotal > changeDue) {
    status = "OPEN";
  }

  console.log("rest needed is " + changeDue);
  console.log('status = ' + status);

  let change = [];
  let bill = [
    ["PENNY", 1],
    ["NICKEL", 5],
    ["DIME", 10],
    ["QUARTER", 25],
    ["ONE", 100],
    ["FIVE", 500],
    ["TEN", 1000],
    ["TWENTY", 2000],
    ["ONE HUNDRED", 10000]
  ];

  console.log("bill.length = " + bill.length);
  for (let i = 8; i >= 0; i--) {
    let x = 0;
    let available = cid[i][1];
    while (bill[i][1] <= changeDue && available >= bill[i][1]) {
      changeDue -= bill[i][1];
      x += bill[i][1];
      available -= bill[i][1];
    }
    if (x > 0) {
      let y = ["", 0];
      y[0] = bill[i][0];
      y[1] = x;
      change.push(y);
    }
  }
  for (let i = 0; i < change.length; i++) {
    change[i][1] /= 100;
  }

  let res = { status, change };

  if (status === "CLOSED") {
    for (let i = 0; i < cid.length; i++) { cid[i][1] /= 100; }
    res.change = cid;
    return res;
  }

  if (status === "INSUFFICIENT_FUNDS") {
    let ins = [];
    res.change = ins;
    return res;
    console.log(res); // unreachable - kept as-is from the original
  }

  console.log(changeDue);
  if (status === "OPEN" && changeDue !== 0) {
    // the drawer total looked sufficient, but the greedy distribution
    // couldn't actually reach exact change with the denominations available
    let ins = [];
    res.status = "INSUFFICIENT_FUNDS";
    res.change = ins;
  }

  console.log(res);
  return res;
}

// Example check:
checkCashRegister(19.5, 20, [["PENNY", 0.01], ["NICKEL", 0], ["DIME", 0], ["QUARTER", 0], ["ONE", 1], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]]);
// { status: 'INSUFFICIENT_FUNDS', change: [] }

module.exports = checkCashRegister;
