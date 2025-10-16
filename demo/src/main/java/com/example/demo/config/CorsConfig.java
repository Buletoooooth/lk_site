package com.example.demo.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Value("${app.cors.allowed-origins:*}")
    private String allowedOrigins;

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        String[] origins = allowedOrigins.replace(" ", "").split(",");
    var mapping = registry.addMapping("/**")
        .allowedMethods("GET","POST","PUT","DELETE","OPTIONS","HEAD","PATCH")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);

        // If configured with wildcard, use patterns; otherwise use explicit origins
        boolean hasWildcard = false;
        for (String o : origins) {
            if (o.contains("*")) { hasWildcard = true; break; }
        }
        if (hasWildcard) {
            mapping.allowedOriginPatterns(origins);
        } else {
            mapping.allowedOrigins(origins);
        }
    }
}
