package com.speziasalde.spezia_salde_backend.insurance;

import java.util.List;
import java.util.Map;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/seguros")
public class InsuranceController {

	private final InsuranceCaseService cases;
	private final InsuranceFileStorage storage;

	public InsuranceController(InsuranceCaseService cases, InsuranceFileStorage storage) {
		this.cases = cases;
		this.storage = storage;
	}

	@PostMapping("/archivos")
	public Map<String, String> upload(@RequestParam("archivo") MultipartFile file) {
		return Map.of("name", storage.save(file));
	}

	@GetMapping("/archivos/{name:.+}")
	public ResponseEntity<Resource> download(@PathVariable String name) {
		return ResponseEntity.ok()
				.contentType(storage.mediaType(name))
				.body(new FileSystemResource(storage.resolve(name)));
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public InsuranceCaseResponse create(@RequestBody InsuranceWrite write) {
		return cases.create(write);
	}

	@GetMapping
	public List<InsuranceCaseResponse> list() {
		return cases.list();
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void delete(@PathVariable Long id) {
		cases.delete(id);
	}

}
