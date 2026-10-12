package com.speziasalde.spezia_salde_backend.inquiry;

import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/consultas")
public class InquiryController {

	private final InquiryService inquiries;

	public InquiryController(InquiryService inquiries) {
		this.inquiries = inquiries;
	}

	@PostMapping
	@ResponseStatus(HttpStatus.CREATED)
	public InquiryResponse create(@RequestBody InquiryWrite write) {
		return InquiryResponse.from(inquiries.create(write));
	}

	@GetMapping
	public List<InquiryResponse> list() {
		return inquiries.list();
	}

	@DeleteMapping("/{id}")
	@ResponseStatus(HttpStatus.NO_CONTENT)
	public void delete(@PathVariable Long id) {
		inquiries.delete(id);
	}

}
