package com.example.demo.album;

import com.example.demo.photo.Photo;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/albums")
@CrossOrigin(originPatterns = "*")
public class AlbumController {

    private final AlbumRepository albumRepository;

    public AlbumController(AlbumRepository albumRepository) {
        this.albumRepository = albumRepository;
    }

    @GetMapping
    public List<Album> list() {
        return albumRepository.findAllWithPhotos();
    }

    @PostMapping
    public Album create(@RequestBody Album album) {
        return albumRepository.save(album);
    }

    @GetMapping("/{id}")
    public Album get(@PathVariable Long id) {
        return albumRepository.findById(id).orElse(null);
    }

    @GetMapping("/{id}/photos")
    public List<Photo> getPhotos(@PathVariable Long id) {
        Album album = albumRepository.findById(id).orElse(null);
        return album != null ? album.getPhotos() : List.of();
    }
}
