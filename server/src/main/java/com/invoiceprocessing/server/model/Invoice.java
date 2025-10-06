package com.invoiceprocessing.server.model;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Invoice {
	
     @Id
     @GeneratedValue(strategy= GenerationType.AUTO)
	
	
	private long id;
	private String vendor;
	private String product;
	private int amount;
	private String date;
	private String action;
	
	public Invoice() {
		
	}
	
	
	public Invoice(String date, int amount, String vendor, String action, String product, long id) {
		super();
		this.date = date;
		this.amount = amount;
		this.vendor = vendor;
		this.action = action;
		this.product = product;
		this.id = id;
		
		
	}


	public long getId() {
		return id;
	}


	public void setId(long id) {
		this.id = id;
	}


	public String getVendor() {
		return vendor;
	}


	public void setVendor(String vendor) {
		this.vendor = vendor;
	}


	public String getProduct() {
		return product;
	}


	public void setProduct(String product) {
		this.product = product;
	}


	public int getAmount() {
		return amount;
	}


	public void setAmount(int amount) {
		this.amount = amount;
	}


	public String getDate() {
		return date;
	}


	public void setDate(String date) {
		this.date = date;
	}


	public String getAction() {
		return action;
	}


	public void setAction(String action) {
		this.action = action;
	}
	
	
	
	
	
                 
}
