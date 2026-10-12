package com.speziasalde.spezia_salde_backend.inquiry;

import java.time.Instant;

public record InquiryResponse(
		Long id,
		InquirySource source,
		String fullName,
		String email,
		String phone,
		String topic,
		String message,
		Instant createdAt) {

	public static InquiryResponse from(Inquiry inquiry) {
		return new InquiryResponse(
				inquiry.getId(),
				inquiry.getSource(),
				inquiry.getFullName(),
				inquiry.getEmail(),
				inquiry.getPhone(),
				inquiry.getTopic(),
				inquiry.getMessage(),
				inquiry.getCreatedAt());
	}

}
