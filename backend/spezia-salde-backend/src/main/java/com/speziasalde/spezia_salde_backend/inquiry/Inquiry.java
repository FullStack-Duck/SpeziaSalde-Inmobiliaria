package com.speziasalde.spezia_salde_backend.inquiry;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import java.time.Instant;

@Entity
@Table(name = "inquiry")
public class Inquiry {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	private InquirySource source;

	@Column(nullable = false, length = 120)
	private String fullName;

	@Column(nullable = false, length = 160)
	private String email;

	@Column(nullable = false, length = 40)
	private String phone;

	@Column(nullable = false, length = 80)
	private String topic;

	@Column(nullable = false, length = 2000)
	private String message;

	@Column(nullable = false, updatable = false)
	private Instant createdAt;

	protected Inquiry() {
	}

	public Inquiry(InquirySource source, String fullName, String email, String phone, String topic, String message) {
		this.source = source;
		this.fullName = fullName;
		this.email = email;
		this.phone = phone;
		this.topic = topic;
		this.message = message;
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

	public InquirySource getSource() {
		return source;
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

	public String getTopic() {
		return topic;
	}

	public String getMessage() {
		return message;
	}

	public Instant getCreatedAt() {
		return createdAt;
	}

}
