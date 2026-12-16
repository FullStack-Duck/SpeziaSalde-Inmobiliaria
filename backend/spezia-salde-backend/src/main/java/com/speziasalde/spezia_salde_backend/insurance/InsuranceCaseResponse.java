package com.speziasalde.spezia_salde_backend.insurance;

import java.time.Instant;
import java.util.List;

public record InsuranceCaseResponse(
		long id,
		String kind,
		String fullName,
		String email,
		String phone,
		String postalCode,
		String locality,
		String paymentMethod,
		String occurredAt,
		String street,
		String narrative,
		String thirdPhone,
		List<InsuranceFileResponse> files,
		Instant createdAt) {

	static InsuranceCaseResponse from(InsuranceCase insuranceCase) {
		return new InsuranceCaseResponse(
				insuranceCase.getId(),
				insuranceCase.getKind().name(),
				insuranceCase.getFullName(),
				insuranceCase.getEmail(),
				insuranceCase.getPhone(),
				insuranceCase.getPostalCode(),
				insuranceCase.getLocality(),
				insuranceCase.getPaymentMethod() == null ? null : insuranceCase.getPaymentMethod().name(),
				insuranceCase.getOccurredAt(),
				insuranceCase.getStreet(),
				insuranceCase.getNarrative(),
				insuranceCase.getThirdPhone(),
				insuranceCase.getFiles().stream().map(InsuranceFileResponse::from).toList(),
				insuranceCase.getCreatedAt());
	}

	public record InsuranceFileResponse(String slot, String name) {

		static InsuranceFileResponse from(InsuranceFile file) {
			return new InsuranceFileResponse(file.getSlot(), file.getStoredName());
		}

	}

}
