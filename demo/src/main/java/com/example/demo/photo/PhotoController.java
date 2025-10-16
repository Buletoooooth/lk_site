package com.example.demo.photo;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/photos")
public class PhotoController {
    private static final Logger log = LoggerFactory.getLogger(PhotoController.class);
    private final PhotoService service;

    public PhotoController(PhotoService service) {
        this.service = service;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public Photo upload(@RequestPart("file") MultipartFile file) throws IOException {
        log.info("Incoming upload: name='{}', contentType='{}', size={}",
                file.getOriginalFilename(), file.getContentType(), file.getSize());
        Photo saved = service.store(file);
        log.info("Saved photo id={}, url={}, storedFilename={}", saved.getId(), saved.getUrl(), saved.getFilename());
        return saved;
    }

    @GetMapping
    public List<Photo> list() {
        log.info("List photos called");
        return service.list();
    }
}
