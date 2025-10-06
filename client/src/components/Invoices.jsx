import { Table, TableBody, TableCell, TableRow, TableHead, Button, styled, Typography } from "@mui/material";

const StyledTable= styled(Table)({

    width: '80%',
    margin: 20,
    marginTop: 40,
    '& > thead > tr > th':{
        background:'#000',
        color:'white',
        fontSize:20


    },
    '& > tbody > tr > td':{
        fontsize:16
    },

    '&> tbody > p':{
        marginTop: 10,
        fontSize: 18
    }
    


    
})


const Invoices =({invoices, removeInvoice}) =>{



    return(
        <StyledTable>
            <TableHead>
                <TableRow>
                    <TableCell>Vendor</TableCell>
                    <TableCell>Product</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Action</TableCell>
            
                </TableRow>
            </TableHead>
            <TableBody>
                {
                    invoices && Array.isArray(invoices) && invoices.length> 0 ?
                    invoices.map((invoice, index) => (
  <TableRow key={index}>
                            <TableCell>{invoice.vendor}</TableCell>
                            <TableCell>{invoice.product}</TableCell>
                            <TableCell>{invoice.amount}</TableCell>
                            <TableCell>{invoice.date}</TableCell> 
                            <TableCell>{invoice.action}</TableCell>
                             
                             <TableCell>
                                     <Button 
                                          variant="contained" 
                                          color="success"
                                          onClick={() => removeInvoice(invoice.id)}>
                                            
                                            Mark Done
                                     </Button>
                            </TableCell>
                        </TableRow>
                    ))
                    :
                    <Typography>No Pending Invoices</Typography>
                    
                }

            
            
            </TableBody>


        </StyledTable>
    )



}

export default Invoices;
