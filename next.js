const account = {
  id: 'acct-123',
  balance: 1000
};

  function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function checkBalance(amount) {
  return delay(200).then(() => {
    if (typeof amount !== 'number' || amount <= 0) {
      return Promise.reject('Invalid amount');
    }
    if (account.balance >= amount) {
      return Promise.resolve(account.balance);
    } else {
      return Promise.reject('Insufficient funds');
    }
  });
}

function deductAmount(amount) {
  return delay(300).then(() => {
    if (Math.random() < 0.10) {
      return Promise.reject('Network error during deduction');
    }
    account.balance -= amount;
    return Promise.resolve(account.balance);
  });
}

function confirmTransaction() {
  return delay(250).then(() => {
    if (Math.random() < 0.05) {
      return Promise.reject('Confirmation failed');
    }
    return Promise.resolve('Confirmed');
  });
}

function transfer(amount) {
  return new Promise((resolve, reject) => {
    checkBalance(amount)
      .then(() => deductAmount(amount))
      .then(() => confirmTransaction())
      .then(() => resolve('Transaction complete'))
      .catch(err => reject(err));
  });
}

async function transferAsync(amount) {
  try {
    await checkBalance(amount);
    await deductAmount(amount);
    await confirmTransaction();
    return 'Transaction complete';
  } catch (err) {
    throw err;
  }
}
console.log('Initial balance:', account.balance);
transfer(200)
  .then(msg => {
    console.log('Chaining result:', msg);
    console.log('Balance after chaining transfer:', account.balance);
  })
  .catch(err => {
    console.error('Chaining failed:', err);
    console.log('Balance remains:', account.balance);
  });

(async () => {
  try {
    const result = await transferAsync(150);
    console.log('Async/await result:', result);
    console.log('Balance after async transfer:', account.balance);
  } catch (err) {
    console.error('Async/await failed:', err);
    console.log('Balance remains:', account.balance);
  }

})();
