package com.speziasalde.spezia_salde_backend.auth;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AuthSessionRepository extends JpaRepository<AuthSession, String> {

	Optional<AuthSession> findByToken(String token);

	long deleteByUser(AppUser user);

}
