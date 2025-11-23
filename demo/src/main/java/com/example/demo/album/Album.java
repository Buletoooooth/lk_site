package com.example.demo.album;

import com.example.demo.photo.Photo;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Album {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    private String description;

    private LocalDateTime createdTime;

    @OneToMany(mappedBy = "album", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JsonIgnoreProperties("album") // 防止无限递归，但允许序列化 photos 列表
    private List<Photo> photos = new ArrayList<>();

    public Album() {
        this.createdTime = LocalDateTime.now();
    }

    // 计算属性：封面图 URL
    @JsonProperty("coverUrl")
    public String getCoverUrl() {
        if (photos != null && !photos.isEmpty()) {
            return photos.get(0).getUrl();
        }
        return null;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    // 兼容前端使用的 title 字段
    @JsonProperty("title")
    public String getTitle() {
        return name;
    }

    @JsonProperty("title")
    public void setTitle(String title) {
        this.name = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDateTime getCreatedTime() {
        return createdTime;
    }

    public void setCreatedTime(LocalDateTime createdTime) {
        this.createdTime = createdTime;
    }

    public List<Photo> getPhotos() {
        return photos;
    }

    public void setPhotos(List<Photo> photos) {
        this.photos = photos;
    }
}
