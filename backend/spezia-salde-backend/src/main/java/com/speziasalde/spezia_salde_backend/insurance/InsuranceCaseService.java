package com.speziasalde.spezia_salde_backend.insurance;

import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class InsuranceCaseService {

	private static final int MAX_PHOTOS = 8;

	private static final List<String> VEHICLE_DOCS = List.of("dni-frente", "dni-dorso", "verde-frente", "verde-dorso");

	private static final List<String> CLAIM_DOCS = List.of(
			"documentos-frente",
			"documentos-dorso",
			"tercero-dni-frente",
			"tercero-dni-dorso",
			"tercero-verde-frente",
			"tercero-verde-dorso",
			"tercero-carnet-frente",
			"tercero-carnet-dorso",
			"tercero-seguro");

	private static final Map<String, String> LABELS = Map.ofEntries(
			Map.entry("dni-frente", "el frente del DNI"),
			Map.entry("dni-dorso", "el dorso del DNI"),
			Map.entry("verde-frente", "el frente de la tarjeta verde"),
			Map.entry("verde-dorso", "el dorso de la tarjeta verde"),
			Map.entry("documentos-frente", "la foto con carnet, DNI y tarjeta verde de frente"),
			Map.entry("documentos-dorso", "la foto con carnet, DNI y tarjeta verde del dorso"),
			Map.entry("tercero-dni-frente", "el frente del DNI del tercero"),
			Map.entry("tercero-dni-dorso", "el dorso del DNI del tercero"),
			Map.entry("tercero-verde-frente", "el frente de la tarjeta verde del tercero"),
			Map.entry("tercero-verde-dorso", "el dorso de la tarjeta verde del tercero"),
			Map.entry("tercero-carnet-frente", "el frente del carnet del tercero"),
			Map.entry("tercero-carnet-dorso", "el dorso del carnet del tercero"),
			Map.entry("tercero-seguro", "el seguro del tercero"));

	private final InsuranceCaseRepository cases;
	private final InsuranceFileStorage storage;

	public InsuranceCaseService(InsuranceCaseRepository cases, InsuranceFileStorage storage) {
		this.cases = cases;
		this.storage = storage;
	}

	@Transactional
	public InsuranceCaseResponse create(InsuranceWrite write) {
		InsuranceKind kind = kind(write.kind());
		String fullName = required(write.fullName(), "Completá el nombre.", 120);
		String email = required(write.email(), "Completá el email.", 160);
		if (!email.contains("@")) {
			reject("El email no es válido.");
		}
		String phone = required(write.phone(), "Completá el teléfono.", 40);
		List<InsuranceWrite.File> files = write.files() == null ? List.of() : write.files();
		InsuranceCase insuranceCase = switch (kind) {
			case auto, moto -> vehicle(kind, fullName, email, phone, write, files);
			case siniestro -> claim(fullName, email, phone, write, files);
		};
		return InsuranceCaseResponse.from(cases.save(insuranceCase));
	}

	@Transactional(readOnly = true)
	public List<InsuranceCaseResponse> list() {
		return cases.findAllByOrderByIdDesc().stream().map(InsuranceCaseResponse::from).toList();
	}

	@Transactional
	public void delete(Long id) {
		InsuranceCase insuranceCase = cases.findById(id)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "No encontramos ese pedido"));
		List<String> names = insuranceCase.getFiles().stream().map(InsuranceFile::getStoredName).toList();
		cases.delete(insuranceCase);
		names.forEach(storage::delete);
	}

	private InsuranceCase vehicle(
			InsuranceKind kind,
			String fullName,
			String email,
			String phone,
			InsuranceWrite write,
			List<InsuranceWrite.File> files) {
		String postalCode = required(write.postalCode(), "Completá el código postal.", 12);
		String locality = required(write.locality(), "Completá el barrio o la localidad.", 80);
		PaymentMethod paymentMethod = payment(write.paymentMethod());
		String notes = optional(write.narrative(), 4000);
		InsuranceCase insuranceCase = new InsuranceCase(
				kind, fullName, email, phone, postalCode, locality, paymentMethod, null, null, notes, null);
		attach(insuranceCase, files, VEHICLE_DOCS, "vehiculo", "Cargá al menos una foto del vehículo.");
		return insuranceCase;
	}

	private InsuranceCase claim(String fullName, String email, String phone, InsuranceWrite write, List<InsuranceWrite.File> files) {
		String occurredAt = required(write.occurredAt(), "Completá la fecha y la hora.", 40);
		String street = required(write.street(), "Completá la calle y la altura.", 160);
		String narrative = required(write.narrative(), "Contanos qué sucedió.", 4000);
		String thirdPhone = required(write.thirdPhone(), "Completá el teléfono del tercero.", 40);
		InsuranceCase insuranceCase = new InsuranceCase(
				InsuranceKind.siniestro, fullName, email, phone, null, null, null, occurredAt, street, narrative, thirdPhone);
		Set<String> used = new HashSet<>();
		int order = attachSingles(insuranceCase, files, CLAIM_DOCS, used);
		order = attachMany(insuranceCase, files, "danos", "Cargá al menos una foto de cómo quedó el vehículo.", used, order);
		attachMany(insuranceCase, files, "tercero-danos", "Cargá al menos una foto de los daños del tercero.", used, order);
		rejectUnknown(files, used);
		return insuranceCase;
	}

	private void attach(
			InsuranceCase insuranceCase,
			List<InsuranceWrite.File> files,
			List<String> singles,
			String manySlot,
			String manyMessage) {
		Set<String> used = new HashSet<>();
		int order = attachSingles(insuranceCase, files, singles, used);
		attachMany(insuranceCase, files, manySlot, manyMessage, used, order);
		rejectUnknown(files, used);
	}

	private int attachSingles(InsuranceCase insuranceCase, List<InsuranceWrite.File> files, List<String> slots, Set<String> used) {
		int order = 0;
		for (String slot : slots) {
			List<InsuranceWrite.File> matches = files.stream().filter(file -> slot.equals(file.slot())).toList();
			if (matches.size() != 1) {
				reject("Falta " + LABELS.get(slot) + ".");
			}
			order = add(insuranceCase, matches.get(0), used, order);
		}
		return order;
	}

	private int attachMany(
			InsuranceCase insuranceCase,
			List<InsuranceWrite.File> files,
			String slot,
			String message,
			Set<String> used,
			int order) {
		List<InsuranceWrite.File> matches = files.stream().filter(file -> slot.equals(file.slot())).toList();
		if (matches.isEmpty()) {
			reject(message);
		}
		if (matches.size() > MAX_PHOTOS) {
			reject("Podés cargar hasta 8 fotos.");
		}
		for (InsuranceWrite.File file : matches) {
			order = add(insuranceCase, file, used, order);
		}
		return order;
	}

	private int add(InsuranceCase insuranceCase, InsuranceWrite.File file, Set<String> used, int order) {
		String name = file.name() == null ? "" : file.name().trim();
		if (!used.add(name)) {
			reject("Hay una foto repetida.");
		}
		storage.resolve(name);
		if (cases.existsByFilesStoredName(name)) {
			reject("Esa foto ya fue enviada.");
		}
		insuranceCase.addFile(file.slot(), name, order);
		return order + 1;
	}

	private static void rejectUnknown(List<InsuranceWrite.File> files, Set<String> usedNames) {
		for (InsuranceWrite.File file : files) {
			if (file.name() == null || !usedNames.contains(file.name().trim())) {
				reject("Hay una foto que no corresponde.");
			}
		}
	}

	private static InsuranceKind kind(String value) {
		if (value == null) {
			reject("Elegí auto, moto o denuncia de siniestro.");
		}
		try {
			return InsuranceKind.valueOf(value.trim());
		} catch (IllegalArgumentException exception) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Elegí auto, moto o denuncia de siniestro.");
		}
	}

	private static PaymentMethod payment(String value) {
		if (value == null || value.isBlank()) {
			reject("Elegí el medio de pago.");
		}
		try {
			return PaymentMethod.valueOf(value.trim());
		} catch (IllegalArgumentException exception) {
			throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Elegí tarjeta, CBU o cuponera.");
		}
	}

	private static String optional(String value, int max) {
		if (value == null || value.isBlank()) {
			return null;
		}
		String trimmed = value.trim();
		if (trimmed.length() > max) {
			reject("Hay un texto demasiado largo.");
		}
		return trimmed;
	}

	private static String required(String value, String message, int max) {
		if (value == null || value.isBlank()) {
			reject(message);
		}
		String trimmed = value.trim();
		if (trimmed.length() > max) {
			reject("Hay un texto demasiado largo.");
		}
		return trimmed;
	}

	private static void reject(String message) {
		throw new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
	}

}
