let price = 1.87;
let cid = [
  ['PENNY', 1.01],
  ['NICKEL', 2.05],
  ['DIME', 3.1],
  ['QUARTER', 4.25],
  ['ONE', 90],
  ['FIVE', 55],
  ['TEN', 20],
  ['TWENTY', 60],
  ['ONE HUNDRED', 100]
];

const currencyUnit = [
  { name: 'ONE HUNDRED', value: 100 },
  { name: 'TWENTY', value: 20 },
  { name: 'TEN', value: 10 },
  { name: 'FIVE', value: 5 },
  { name: 'ONE', value: 1 },
  { name: 'QUARTER', value: 0.25 },
  { name: 'DIME', value: 0.10 },
  { name: 'NICKEL', value: 0.05 },
  { name: 'PENNY', value: 0.01 }
];

const cashInput = document.getElementById('cash');
const changeDue = document.getElementById('change-due');
const purchaseBtn = document.getElementById('purchase-btn');

function calculateChange(price, cash, cid) {
  let change = cash - price;
  let totalCID = cid.reduce((sum, el) => sum + el[1], 0);
  totalCID = Math.round(totalCID * 100) / 100;

  if (cash < price) {
    alert("Customer does not have enough money to purchase the item");
    return;
  }
  
  if (change === 0) {
    return "No change due - customer paid with exact cash";
  }

  if (totalCID < change) {
    return "Status: INSUFFICIENT_FUNDS";
  }

  let changeArray = [];
  let reversedCID = [...cid].reverse();

  for (let i = 0; i < currencyUnit.length; i++) {
    let currName = currencyUnit[i].name;
    let currValue = currencyUnit[i].value;
    let drawerAmount = reversedCID[i][1];
    let amountToReturn = 0;

    while (change >= currValue && drawerAmount > 0) {
      change = Math.round((change - currValue) * 100) / 100;
      drawerAmount = Math.round((drawerAmount - currValue) * 100) / 100;
      amountToReturn = Math.round((amountToReturn + currValue) * 100) / 100;
    }

    if (amountToReturn > 0) {
      changeArray.push(`${currName}: $${amountToReturn}`);
    }
  }

  if (change > 0) {
    return "Status: INSUFFICIENT_FUNDS";
  }

  if (Math.round(totalCID * 100) / 100 === Math.round((cash - price) * 100) / 100) {
    return `Status: CLOSED ${changeArray.join(' ')}`;
  }

  return `Status: OPEN ${changeArray.join(' ')}`;
}

purchaseBtn.addEventListener('click', () => {
  const cash = parseFloat(cashInput.value);
  const result = calculateChange(price, cash, cid);
  changeDue.textContent = result;
});