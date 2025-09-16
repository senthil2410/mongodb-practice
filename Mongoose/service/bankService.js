import BankAccount from "../model/bankaccount.js";
import User from "../model/users.js";


export const createBankAccount = async ({ accountNumber, balance, userId}) => 
{
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }

  const account = new BankAccount({
    accountNumber,
    balance,
    userId,
  });

  return await account.save();
};

export const accountById = async (id) => 
{
  try 
  {
    const account = await BankAccount.findById(id).populate("userId");
    return account;
  } 
  catch (error) 
  {
    throw new Error("Failed to fetch account by ID");
  }
};