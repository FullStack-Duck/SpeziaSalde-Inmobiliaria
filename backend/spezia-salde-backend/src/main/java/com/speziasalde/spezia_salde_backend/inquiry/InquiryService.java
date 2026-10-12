package com.speziasalde.spezia_salde_backend.inquiry;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class InquiryService {

	private final InquiryRepository inquiries;

	public InquiryService(InquiryRepository inquiries) {
		this.inquiries = inquiries;
	}

	@Transactional
	public Inquiry create(InquiryWrite write) {
		InquirySource source = source(write.source());
		String fullName = required(write.fullName(), "Completá el nombre.", 120);
		String email = required(write.email(), "Completá el email.", 160);
		if (!email.contains("@")) {
			reject("El email no es válido.");
		}
		String phone = required(write.phone(), "Completá el teléfono.", 40);
		String topic = required(write.topic(), "Elegí el motivo.", 80);
		String message = blank(write.message()) ? "Quiere asesoramiento sobre " + topic + "." : write.message().trim();
		if (message.length() > 2000) {
			reject("El mensaje es demasiado largo.");
		}
		return inquiries.save(new Inquiry(source, fullName, email, phone, topic, message));
	}

	@Transactional(readOnly = true)
	public List<InquiryResponse> list() {
		return inquiries.findAllByOrderByIdDesc().stream().map(InquiryResponse::from).toList();
	}

	@Transactional
	public void delete(Long id) {
		if (!inquiries.existsById(id)) {
			throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No encontramos esa consulta");
		}
		inquiries.deleteById(id);
	}

	private static InquirySource source(String value) {
		if (value == null) {
			reject("Elegí el origen de la consulta.");
		}
		try {
			return InquirySource.valueOf(value.trim());
		} catch (IllegalArgumentException exception) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Elegí el origen de la consulta.");
		}
	}

	private static String required(String value, String message, int max) {
		if (blank(value)) {
			reject(message);
		}
		String trimmed = value.trim();
		if (trimmed.length() > max) {
			reject("Hay un texto demasiado largo.");
		}
		return trimmed;
	}

	private static boolean blank(String value) {
		return value == null || value.isBlank();
	}

	private static void reject(String message) {
		throw new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
	}

}
