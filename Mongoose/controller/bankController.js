
import { accountById, createBankAccount } from "../service/bankService.js";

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
