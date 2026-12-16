package com.speziasalde.spezia_salde_backend.insurance;

import java.util.List;

public record InsuranceWrite(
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
		List<File> files) {

	public record File(String slot, String name) {
	}

}
