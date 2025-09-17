
import { accountById, createBankAccount, deleteAccountById, updateAccountBalance, updateAccountById, updateAccountByNumber } from "../service/bankService.js";

export const createAccount=async(req,res)=>
{
    try
    {
        const account=await createBankAccount(req.body);
        res.status(201).json({ message: "Account created", account });
    } 
    catch (err)
    {
        res.status(500).json({ error: err.message });
    }

}

export const getAccountById = async (req, res) => {
  try {
    const { id } = req.params;

    const account = await accountById(id);

    if (!account) {
      return res.status(404).json({ error: "Account not found" });
    }

    res.status(200).json(account);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateById=async(req,res)=>
{
  try{
    const {id}=req.params;
    const result= await updateAccountById(id,req.body);

    if(!result)
    {
      return res.status(404).json({error:"Account not Found"});
    }

    res.status(200).json({message:result});
  }
    catch(err)
    {
       res.status(500).json({ error: err.message });
    }

}

export const  updateByNumber=async(req,res)=>
{
  try
  {
    const result=await updateAccountByNumber(req.body);
    if(!result)
    {
      return res.status(404).json({error:"Account not Found"});
    }

    res.status(200).json({message:result}); 
  }
  catch(err)
  {
     res.status(500).json({ error: err.message });
  }

}

export const deleteById=async(req,res)=>
{
   try{
    const result=await deleteAccountById(req.params);
    if(!result)
    {
      return res.status(404).json({error:"Account not Found"});
    }
     res.status(200).json({message:"Account deleted",result});
   }
  catch(err)
  {
     res.status(500).json({ error: err.message });
  }
}


export const updateBalance=async(req,res)=>
{
  try{
    const updateResult=await updateAccountBalance(req.body);
    if(!updateResult)
    {
      return res.status(404).json({error:"Bank not found"});
    }
    res.status(200).json({message:"Accounts updated",updateResult});
  }
  catch(err)
  {
    res.status(500).json({ error: err.message });
  }
}

export const handleInActive=async(req,res)=>
{
   try{
    const result=await getInActiveAccount(req.body)
    if(!result)
    {
      res.status(404).json({message:"No Inactive account"});
    }
    return res.status(200).send("Inactive accounts",result);
   }
   catch(err)
   {
     res.status(500).json({ error: err.message });
   }
}

