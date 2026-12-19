package com.collegeclub.club;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/clubs")
public class ClubController {
    private final ClubRepository repository;
    public ClubController(ClubRepository repository) { this.repository = repository; }

    @GetMapping
    public List<Club> getClubs(@RequestParam(required = false) String search) {
        if (search == null || search.isBlank()) return repository.findAll();
        return repository.findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(search, search);
    }

    @GetMapping("/{id}")
    public Club getClub(@PathVariable Long id) { return findClub(id); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Club createClub(@Valid @RequestBody Club club) {
        club.setId(null);
        return repository.save(club);
    }

    @PutMapping("/{id}")
    public Club updateClub(@PathVariable Long id, @Valid @RequestBody Club input) {
        Club club = findClub(id);
        club.setName(input.getName());
        club.setDescription(input.getDescription());
        club.setCategory(input.getCategory());
        club.setCoordinator(input.getCoordinator());
        club.setMeetingDay(input.getMeetingDay());
        return repository.save(club);
    }

    @PostMapping("/{id}/join")
    public Club joinClub(@PathVariable Long id) {
        Club club = findClub(id);
        club.setMembersCount(club.getMembersCount() + 1);
        return repository.save(club);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteClub(@PathVariable Long id) { repository.delete(findClub(id)); }

    private Club findClub(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Club not found"));
    }
}
