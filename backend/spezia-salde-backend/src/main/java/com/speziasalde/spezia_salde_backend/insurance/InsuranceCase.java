package com.speziasalde.spezia_salde_backend.insurance;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "insurance_case")
public class InsuranceCase {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	private InsuranceKind kind;

	@Column(nullable = false, length = 120)
	private String fullName;

	@Column(nullable = false, length = 160)
	private String email;

	@Column(nullable = false, length = 40)
	private String phone;

	@Column(length = 12)
	private String postalCode;

	@Column(length = 80)
	private String locality;

	@Enumerated(EnumType.STRING)
	@Column(length = 20)
	private PaymentMethod paymentMethod;

	@Column(length = 40)
	private String occurredAt;

	@Column(length = 160)
	private String street;

	@Column(length = 4000)
	private String narrative;

	@Column(length = 40)
	private String thirdPhone;

	@Column(nullable = false, updatable = false)
	private Instant createdAt;

	@OneToMany(mappedBy = "insuranceCase", cascade = CascadeType.ALL, orphanRemoval = true)
	@OrderBy("sortOrder ASC")
	private List<InsuranceFile> files = new ArrayList<>();

	protected InsuranceCase() {
	}

	InsuranceCase(
			InsuranceKind kind,
			String fullName,
			String email,
			String phone,
			String postalCode,
			String locality,
			PaymentMethod paymentMethod,
			String occurredAt,
			String street,
			String narrative,
			String thirdPhone) {
		this.kind = kind;
		this.fullName = fullName;
		this.email = email;
		this.phone = phone;
		this.postalCode = postalCode;
		this.locality = locality;
		this.paymentMethod = paymentMethod;
		this.occurredAt = occurredAt;
		this.street = street;
		this.narrative = narrative;
		this.thirdPhone = thirdPhone;
	}

	void addFile(String slot, String storedName, int sortOrder) {
		files.add(new InsuranceFile(this, slot, storedName, sortOrder));
	}

	@PrePersist
	void onCreate() {
		if (createdAt == null) {
			createdAt = Instant.now();
		}
	}

	public Long getId() {
		return id;
	}

	public InsuranceKind getKind() {
		return kind;
	}

	public String getFullName() {
		return fullName;
	}

	public String getEmail() {
		return email;
	}

	public String getPhone() {
		return phone;
	}

	public String getPostalCode() {
		return postalCode;
	}

	public String getLocality() {
		return locality;
	}

	public PaymentMethod getPaymentMethod() {
		return paymentMethod;
	}

	public String getOccurredAt() {
		return occurredAt;
	}

	public String getStreet() {
		return street;
	}

	public String getNarrative() {
		return narrative;
	}

	public String getThirdPhone() {
		return thirdPhone;
	}

	public Instant getCreatedAt() {
		return createdAt;
	}

	public List<InsuranceFile> getFiles() {
		return files;
	}

}
