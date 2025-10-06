
import Header from "../components/header";
import React,{useState, useEffect} from "react";
import{Box, Typography, Button} from '@mui/material';
import AddInvoice from "../components/AddInvoice";
import Invoices from "../components/Invoices";
import { getAllInvoice, deleteInvoice } from "../services/api";


const Home = () => {
    const[addInvoice, setAddInvoice]= useState(false);
    const[invoices, setInvoices]=useState([]);

  useEffect(() => {
    const getData = async () => {
        const response = await getAllInvoice();
        if (response && Array.isArray(response)) {
            setInvoices(response);
        } else {
            console.error('Invalid response from getAllInvoice:', response);
            setInvoices([]);
        }
    };

    getData(); 
}, []);

    const toggleInvoice=()=>{
        setAddInvoice(true);

    }
    const removeInvoice= async (id) => {
        await deleteInvoice(id);

       const updatedInvoice= invoices.filter(invoice => invoice.id != id);
       setInvoices(updatedInvoice);

    }


    return(
      <React.Fragment>
         <Header />
         <Box style={{margin:20}}>
             <Typography variant="h4">Pending Invoices</Typography>
             { !addInvoice && < Button 
                   variant="contained" 
                   style={{marginTop:10}}
                   onClick={()=> toggleInvoice()}
                >Add Invoice</Button>
             }
                {addInvoice &&
             <AddInvoice setAddInvoice={setAddInvoice}/>}

             <Box>
                   <Invoices
                     invoices={invoices} 
                     removeInvoice={removeInvoice}
                     />

             </Box>
         </Box>
            
         

           

      </React.Fragment>
           

      

    )
}

export default Home;