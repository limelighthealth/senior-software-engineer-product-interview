export const getTransactions = async () => {
    return new Response(JSON.stringify(transactions), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });}

export const getUsers = async () => {
    return new Response(JSON.stringify(users ), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
}

const transactions = [
    {id: '1', userId: '1', amount: 100.22, details: 'Drinks', transactionDate: '2025-03-23'},
    {id: '2', userId: '1', amount: 20.22, details: 'Soda', transactionDate: '2025-03-22'},
    {id: '3', userId: '2', details: 'Missing amount', transactionDate: '2025-03-21'},
    {id: '4', userId: '3', amount: 33, details: 'Game Ticket', transactionDate: '2025-03-20'}, 
    {id: '4', userId: '3', amount: 33, details: 'Duplicate Game Ticket', transactionDate: '2025-03-19'},
    {id: '5', userId: '4', amount: 10000, details: 'Surgery', transactionDate: '2025-03-18'},
    {id: '6', userId: '5', amount: 600.23, details: 'Vacation', transactionDate: '2025-03-17'},
    {id: '7', userId: '5', amount: 6.11, details: 'Out of range 1', transactionDate: '2025-01-01'},
    {id: '8', userId: '7', amount: 6.11, details: 'User not found', transactionDate: '2025-03-22'},
    {id: '9', userId: '5', amount: -6, details: 'Negative amount', transactionDate: '2025-03-22'},
    {id: '10', userId: '5', amount: 6.11, details: 'Out of range 2', transactionDate: '2025-04-01'},
    {id: '11', userId: '3', amount: 64, details: 'Dinner', transactionDate: '2025-03-18'},
    {id: '12', userId: '3', amount: 22, details: 'Breakfast', transactionDate: '2025-03-18'},
    {id: '13', userId: '2', amount: 34, details: 'Lunch', transactionDate: '2025-03-18'},
];

const users = [
    {id: '1', firstName: 'Jane', lastName: 'Doe'},
    {id: '2', firstName: 'John', lastName: 'Kelly'},
    {id: '3', firstName: 'Richard', lastName: 'Heart'},
    {id: '4', firstName: 'Jerry', lastName: 'Black'},
    {id: '5', firstName: 'Frank', lastName: 'Dean'},
    {id: '6', firstName: 'Harry', lastName: 'Wick'}
];