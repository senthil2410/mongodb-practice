
import BankAccount from "../model/bankaccount.js";
import User from "../model/users.js";


export const createBankAccount = async ({ accountNumber, balance, userId}) => 
{
  try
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
  }
  catch(error)
  {
    console.error('Error creating account:', error);
    throw error;
  }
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

export const updateAccountById=async (id,{updatebalance})=>
{
  try
  {
   const account=await BankAccount.findById(id);
   if(!account)
   {
    throw new Error("Account not found");
   }
   const result = await BankAccount.updateOne({ _id: id },{ $set: { balance: updatebalance } })

   return {result}
  }
  catch(error)
  {
    console.error('Error updating account:', error);
    throw error;
  }

}


export const updateAccountByNumber=async({accNumber,withdraw})=>
{
  try{

    const account=await BankAccount.findOne({accountNumber:accNumber});
   if(!account)
   {
    throw new Error("Account not found");
   }
   const balance=account.balance;
   if(withdraw<0)
   {
    throw new Error("Withdrawal amount should be greater than zero");
   }
   if(withdraw>balance)
   {
    throw new Error ("InSufficient balance");
   }
   const newBalance=account.balance-withdraw;

    await BankAccount.updateOne(
    { accountNumber: accNumber },
    { $set: { balance: newBalance } }
  )

    return {balance:newBalance}
  }
  catch(error)
  {
    console.error('Error updating account:', error);
    throw error;
  }

}

export const deleteAccountById=async({id})=>
{
  try{
  const result=await BankAccount.findByIdAndDelete(id);
  return result;
  }
  catch(error)
  {
    console.error('Error deleting account:', error);
    throw error;
  }

}

export const updateAccountBalance=async({bank,serviceCharge})=>
{
  try{  
  const result=await BankAccount.updateMany(
    { bankName:bank  },
    { $inc: { balance: -serviceCharge } }   
  )
  return result;
 }

 catch(error)
 {
    console.error('Error updating account:', error);
    throw error;
 }
   
}
