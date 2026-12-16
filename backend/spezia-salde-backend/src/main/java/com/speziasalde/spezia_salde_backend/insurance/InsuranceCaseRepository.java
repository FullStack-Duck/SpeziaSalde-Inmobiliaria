package com.speziasalde.spezia_salde_backend.insurance;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface InsuranceCaseRepository extends JpaRepository<InsuranceCase, Long> {

	List<InsuranceCase> findAllByOrderByIdDesc();

	boolean existsByFilesStoredName(String storedName);

}
