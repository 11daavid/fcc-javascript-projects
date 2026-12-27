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
  let status;
  let changeDue = cash - price;

  // sum everything in the drawer (still in dollars at this point)
  let cidtotal = 0;
  for (let i = 0; i < cid.length; i++) {
    cidtotal += cid[i][1];
  }
  cidtotal = Math.floor(cidtotal * 100) / 100;

  if (cidtotal < changeDue) {
    status = "INSUFFICIENT_FUNDS";
  } else if (cidtotal === changeDue) {
    status = "CLOSED";
  } else {
    status = "OPEN";
  }

  // Work in cents from here on to avoid floating-point rounding errors
  // (repeated subtraction of decimals like 0.1 or 0.25 drifts otherwise).
  changeDue = Math.round(changeDue * 100);
  for (let i = 0; i < cid.length; i++) {
    cid[i][1] = Math.round(cid[i][1] * 100);
  }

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

  let change = [];

  // greedy algorithm: from the highest denomination down to the lowest,
  // take as much as possible without exceeding changeDue or the amount
  // actually available in the drawer for that denomination
  for (let i = 8; i >= 0; i--) {
    let given = 0;
    let available = cid[i][1];
    while (bill[i][1] <= changeDue && available >= bill[i][1]) {
      changeDue -= bill[i][1];
      given += bill[i][1];
      available -= bill[i][1];
    }
    if (given > 0) {
      change.push([bill[i][0], given / 100]); // back to dollars
    }
  }

  let res = { status, change };

  if (status === "CLOSED") {
    for (let i = 0; i < cid.length; i++) {
      cid[i][1] /= 100; // back to dollars
    }
    res.change = cid;
    return res;
  }

  // If the greedy distribution couldn't actually bring changeDue to 0
  // (e.g. only pennies and a $1 bill available, but 50 cents needed),
  // exact change isn't possible even though the drawer total was enough.
  if (status === "OPEN" && changeDue !== 0) {
    res.status = "INSUFFICIENT_FUNDS";
    res.change = [];
  }

  return res;
}

// Example checks (see freeCodeCamp's test suite for the full list):
console.log(checkCashRegister(19.5, 20, [["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25], ["ONE", 90], ["FIVE", 55], ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100]]));
// { status: 'OPEN', change: [[ 'QUARTER', 0.5 ]] }

module.exports = checkCashRegister;
