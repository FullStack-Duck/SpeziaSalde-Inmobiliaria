package com.speziasalde.spezia_salde_backend.property;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PropertyRepository extends JpaRepository<Property, Long> {

	List<Property> findAllByOrderByIdAsc();

	Optional<Property> findBySlug(String slug);

}
