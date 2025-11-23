package com.example.demo.album;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface AlbumRepository extends JpaRepository<Album, Long> {
    @Query("SELECT DISTINCT a FROM Album a LEFT JOIN FETCH a.photos")
    List<Album> findAllWithPhotos();
}
