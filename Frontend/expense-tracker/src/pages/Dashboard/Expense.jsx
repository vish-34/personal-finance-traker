import React, { useEffect, useState } from 'react'
import useUserAuth from '../../hooks/useUserAuth'
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { API_PATHS } from '../../Utils/apiPaths';
import axiosInstance from '../../Utils/axiosinstance';
import toast from 'react-hot-toast';
import ExpenseOverview from '../../components/Expense/ExpenseOverview';
import Modal from '../../components/Modal';
import AddExpenseForm from '../../components/Expense/AddExpenseForm';
import ExpenseList from '../../components/Expense/ExpenseList';
import DeleteAlert from '../../components/DeleteAlert';


const Expense = () => {
  useUserAuth();


  const [expenseData, setExpenseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);

    //get all expense detaisl

  const fetchExpenseDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosInstance.get(
        `${API_PATHS.EXPENSE.GET_ALL_EXPENSE}`
      );

      if (response.data) {
        setExpenseData(response.data)
      }
    } catch (error) {
      console.log("Something went wrong.Please try again later", error)
    } finally {
      setLoading(false);
    }
  };

  //handle add expense
  const handleAddExpense = async (expense) => {
    const { category, amount, date, icon} = expense;

    //handle add expense
    if(!category.trim()) {
      toast.error ("Category is required")
      return;
    }

    if(!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Amount should be a valid number")
      return;
    }

    if(!date) {
      toast.error("Date is required")
      return;
    }

    try {
      await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        category,
        amount,
        date,
        icon
      });
      setOpenAddExpenseModal(false);
      toast.success("Expenses added succesfully ")
      fetchExpenseDetails();
    } catch (error) {
      if (error.response) {
    console.error("Backend error:", error.response.data);
  } else {
    console.error("Error:", error.message);
  }
    }
  };

  //delete expense
  const deleteExpense = async (id) => {
  try {
    await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
    setOpenDeleteAlert({ show: false, data: null });
    toast.success("Expense details deleted successfully");
    fetchExpenseDetails(); 
  } catch (error) {
    console.error("Error deleting expense:",
      error.response?.data?.message || error.message
    );
  }
};

  //handel downlaod expense]
  const handleDownloadExpenseDetails = async () => {
    try{
      const response = await axiosInstance.get (
        API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
        {
          responseType: "blob",
        }
      );

      //create a url for the blob
      const url = window.URL.createObjectURL(new Blob ((response.data)));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading expense details", error)
      toast.error("Error")
    }
  };

  useEffect(() => {
    fetchExpenseDetails()
  
    return () => {
      
    }
  }, [])
  

  return (
    <DashboardLayout activeMenu={"Expense"}>
      <div className='my-5 mx-auto'>
        <div className='grid grid-cols-1 gap-6'>
          <div className=''>
            <ExpenseOverview
            transactions={expenseData}
            onAddExpense= {() => setOpenAddExpenseModal(true)}
            />
          </div>
          <ExpenseList
  transactions={expenseData}
  onDelete={(id) => setOpenDeleteAlert({ show: true, data: id })}
  onDownload={handleDownloadExpenseDetails}
/>
        </div>

        <Modal
        isOpen={openAddExpenseModal}
        onClose={() => setOpenAddExpenseModal(false)}
        title = "Add Expense">
          <AddExpenseForm onAddExpense={handleAddExpense} />
        </Modal>

         <Modal
        isOpen={openDeleteAlert.show}
        onClose={() => setOpenDeleteAlert({show:false, data:null})}
        title="Delete Expense"
        >
          <DeleteAlert
           content="Are you sure you want to delete this expense details"
          onDelete = {() => deleteExpense(openDeleteAlert.data)}
          />
        </Modal>
      </div>
    </DashboardLayout>
  );
};

export default Expense