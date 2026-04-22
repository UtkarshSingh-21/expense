import Expense from "../models/Expense.js";

export const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (!title || amount === undefined || amount === null || amount === "" || !category) {
      return res.status(400).json({ message: "Title, amount and category are required" });
    }

    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      category,
      date: date || new Date()
    });

    return res.status(201).json(expense);
  } catch (error) {
    return res.status(500).json({ message: "Server error while adding expense" });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({ date: -1 });
    return res.json(expenses);
  } catch (error) {
    return res.status(500).json({ message: "Server error while fetching expenses" });
  }
};
