package com.invoiceprocessing.server.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.invoiceprocessing.server.dao.InvoiceDao;
import com.invoiceprocessing.server.model.Invoice;

@Service
public class InvoiceServiceimpl implements InvoiceService {

    @Autowired
    InvoiceDao invoiceDao;

    @Override
    public Invoice addInvoice(Invoice invoice) {
        return invoiceDao.save(invoice);
    }

    @Override
    public List<Invoice> getInvoices() {
        return invoiceDao.findAll();
    }

	@Override
	public Invoice deleteInvoice(long Id) {
		Invoice invoice= invoiceDao.findById(Id).get();
		invoiceDao.delete(invoice);
		return invoice;
		
	}
}
