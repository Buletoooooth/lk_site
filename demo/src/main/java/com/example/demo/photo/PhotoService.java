package com.example.demo.photo;

import com.example.demo.album.Album;
import com.example.demo.album.AlbumRepository;
import org.springframework.beans.factory.annotation.Value;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PhotoService {
    private static final Logger log = LoggerFactory.getLogger(PhotoService.class);
    private final PhotoRepository repository;
    private final AlbumRepository albumRepository;

    private final Path uploadDir;

    public PhotoService(PhotoRepository repository,
                        AlbumRepository albumRepository,
                        @Value("${app.upload.dir:uploads}") String uploadDir) throws IOException {
        this.repository = repository;
        this.albumRepository = albumRepository;
    this.uploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
    Files.createDirectories(this.uploadDir);
    log.info("Upload directory: {}", this.uploadDir);
    }

    public Photo store(MultipartFile file, Long albumId) throws IOException {
        if (file.isEmpty()) {
            throw new IOException("Empty file");
        }
        String ext = getExtension(file.getOriginalFilename());
        String newName = UUID.randomUUID().toString().replace("-", "") + (ext.isEmpty() ? "" : "." + ext);
        Path target = uploadDir.resolve(newName);
    Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
    log.info("Stored file at {} ({} bytes)", target, file.getSize());

        Photo photo = new Photo();
        photo.setFilename(newName);
        photo.setOriginalFilename(file.getOriginalFilename());
        photo.setContentType(file.getContentType());
        photo.setSize(file.getSize());
        photo.setUrl("/uploads/" + newName);
        photo.setUploadTime(LocalDateTime.now());

        if (albumId != null) {
            Album album = albumRepository.findById(albumId).orElse(null);
            if (album != null) {
                photo.setAlbum(album);
            }
        }

        return repository.save(photo);
    }

    public List<Photo> list() {
        return repository.findAll();
    }

    private String getExtension(String name) {
        if (name == null) return "";
        int i = name.lastIndexOf('.');
        return i >= 0 ? name.substring(i + 1) : "";
    }
}
