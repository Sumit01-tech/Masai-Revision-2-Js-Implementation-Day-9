const transactions = [
    {
        date: '2024-01-15',
        category: 'Food',
        items: [
            { name: 'Groceries', amount: 50 },
            { name: 'Restaurant', amount: 75 }
        ]
    },
    {
        date: '2024-01-16',
        category: 'Transport',
        items: [
            { name: 'Gas', amount: 40 },
            { name: 'Parking', amount: 10 }
        ]
    },
    {
        date: '2024-01-17',
        category: 'Food',
        items: [
            { name: 'Coffee', amount: 5 }
        ]
    }
];
const aggregateTransactions = (transactions) => {
    return transactions.reduce((acc, txn) => {
        const { category, items } = txn;
        if (!acc[category]) acc[category] = { total: 0, count: 0 };
        const txnTotal = items.reduce((sum, item) => sum + item.amount, 0);
        acc[category].total += txnTotal;
        acc[category].count += items.length;
        return acc;
    }, {});
};

console.log(aggregateTransactions(transactions));
