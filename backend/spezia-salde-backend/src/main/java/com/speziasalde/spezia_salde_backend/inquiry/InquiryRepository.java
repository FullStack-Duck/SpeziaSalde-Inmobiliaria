package com.speziasalde.spezia_salde_backend.inquiry;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InquiryRepository extends JpaRepository<Inquiry, Long> {

	List<Inquiry> findAllByOrderByIdDesc();

	void deleteByEmail(String email);

}
