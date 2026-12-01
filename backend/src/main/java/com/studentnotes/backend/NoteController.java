
package com.studentnotes.backend;

import jakarta.servlet.http.HttpSession;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/notes")
@CrossOrigin(
    origins = "http://localhost:5173",
    allowCredentials = "true"
)
public class NoteController {

    private final NoteRepository noteRepository;
    private final AppUserRepository userRepository;

    public NoteController(
            NoteRepository noteRepository,
            AppUserRepository userRepository) {

        this.noteRepository = noteRepository;
        this.userRepository = userRepository;
    }

    private Long getLoggedInUserId(HttpSession session) {
        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please login first"
            );
        }

        return userId;
    }

    @GetMapping
    public List<Note> getUserNotes(HttpSession session) {

        Long userId = getLoggedInUserId(session);

        return noteRepository.findByUserId(userId);
    }

    @PostMapping
    public Note createNote(
            @RequestBody Note request,
            HttpSession session) {

        Long userId = getLoggedInUserId(session);

        AppUser user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "User not found"
                ));

        Note note = new Note(
                request.getTitle(),
                request.getContent(),
                user
        );

        return noteRepository.save(note);
    }

    @PutMapping("/{id}")
    public Note updateNote(
            @PathVariable Long id,
            @RequestBody Note updatedNote,
            HttpSession session) {

        Long userId = getLoggedInUserId(session);

        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Note not found"
                ));

        if (!note.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Unauthorized note access"
            );
        }

        note.setTitle(updatedNote.getTitle());
        note.setContent(updatedNote.getContent());

        return noteRepository.save(note);
    }

    @DeleteMapping("/{id}")
    public void deleteNote(
            @PathVariable Long id,
            HttpSession session) {

        Long userId = getLoggedInUserId(session);

        Note note = noteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Note not found"
                ));

        if (!note.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Unauthorized note access"
            );
        }

        noteRepository.delete(note);
    }
}
