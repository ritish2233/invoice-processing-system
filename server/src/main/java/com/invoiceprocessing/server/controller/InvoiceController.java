package com.invoiceprocessing.server.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.invoiceprocessing.server.services.InvoiceService;

import com.invoiceprocessing.server.model.Invoice;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class InvoiceController {

    @Autowired
    InvoiceService invoiceService;

    @PostMapping("/invoice")
    public Invoice addInvoice(@RequestBody Invoice invoice) {
        return this.invoiceService.addInvoice(invoice);
    }
    
    @GetMapping("/invoice")
    public List<Invoice> getInvoices(){
    	return this.invoiceService.getInvoices();
    }

    
    @DeleteMapping("/invoice/{invoiceId}")
    public Invoice deleteInvoice(@PathVariable String invoiceId) {
    	return this.invoiceService.deleteInvoice(Long.parseLong(invoiceId));
    	}

}

