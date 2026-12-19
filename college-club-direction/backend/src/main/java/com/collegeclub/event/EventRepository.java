package com.collegeclub.event;

import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<ClubEvent, Long> {}
