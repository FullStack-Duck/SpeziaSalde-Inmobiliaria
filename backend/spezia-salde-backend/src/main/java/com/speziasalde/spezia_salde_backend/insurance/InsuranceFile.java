package com.speziasalde.spezia_salde_backend.insurance;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "insurance_file")
public class InsuranceFile {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(optional = false, fetch = FetchType.LAZY)
	@JoinColumn(name = "case_id", nullable = false)
	private InsuranceCase insuranceCase;

	@Column(nullable = false, length = 40)
	private String slot;

	@Column(nullable = false, length = 80, unique = true)
	private String storedName;

	@Column(nullable = false)
	private int sortOrder;

	protected InsuranceFile() {
	}

	InsuranceFile(InsuranceCase insuranceCase, String slot, String storedName, int sortOrder) {
		this.insuranceCase = insuranceCase;
		this.slot = slot;
		this.storedName = storedName;
		this.sortOrder = sortOrder;
	}

	public String getSlot() {
		return slot;
	}

	public String getStoredName() {
		return storedName;
	}

}
