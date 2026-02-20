package com.farmgrocery.farmgrocery.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

/**
 * Configures stateless JWT-based security and CORS policy.
 */
@Configuration
public class SecurityConfig {

    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    /**
     * Defines endpoint-level authorization rules and JWT filter chain.
     */
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .httpBasic(basic -> basic.disable())
                .formLogin(form -> form.disable())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        // Public endpoints.
                        .requestMatchers(HttpMethod.POST,
                                "/api/user/login",
                                "/api/user/register",
                                "/api/seller/login",
                                "/api/order/payment-success")
                        .permitAll()
                        .requestMatchers(HttpMethod.GET,
                                "/api/product/list",
                                "/api/product/{id}",
                                "/api/order/payment-success")
                        .permitAll()

                        // Endpoints accessible by authenticated users.
                        .requestMatchers(
                                "/api/user/is-auth",
                                "/api/user/logout",
                                "/api/address/**",
                                "/api/cart/**",
                                "/api/order/cod",
                                "/api/order/stripe",
                                "/api/order/user")
                        .hasRole("USER")

                        // Endpoints accessible by authenticated sellers.
                        .requestMatchers(
                                "/api/seller/is-auth",
                                "/api/seller/logout",
                                "/api/product/add",
                                "/api/product/update",
                                "/api/product/stock",
                                "/api/product/bestseller",
                                "/api/order/seller",
                                "/api/order/status/**")
                        .hasRole("SELLER")

                        // All other routes require authentication.
                        .anyRequest().authenticated())
                .addFilterBefore(jwtFilter,
                        org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }

    /**
     * Allows local frontend origin with credentials for API access.
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(List.of("http://localhost:5173"));
        configuration.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"));
        configuration.setAllowedHeaders(List.of("*"));
        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);

        return source;
    }
}
